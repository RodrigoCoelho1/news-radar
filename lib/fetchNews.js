import { getCategory } from "./categories.js";
import { translateArticle } from "./translate.js";

// Plano free GNews: 100 req/dia, delay de 12h nas notícias.
// Orçamento: 8 categorias × 1 chamada = 8 req por ciclo ISR.
// Com revalidate de 3h: 24/3 × 8 = 64 req/dia → seguro dentro das 100.

const REVALIDATE = 10800; // 3 horas em segundos

function buildSummary(item) {
  const raw = [item.description, item.content]
    .filter(Boolean)
    .join(" ")
    .replace(/\[\+\d+\s*chars?\]/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!raw) return item.title || "";

  const sentences = raw.match(/[^.!?]+[.!?]+/g) || [raw];
  const picked = [];
  let total = 0;
  for (const s of sentences) {
    const clean = s.trim();
    if (!clean) continue;
    picked.push(clean);
    total += clean.length;
    if (picked.length >= 5 || total > 520) break;
  }
  let out = picked.join(" ");
  if (out.length > 560) out = out.slice(0, 557).trimEnd() + "…";
  return out;
}

function normalize(items, category) {
  return (items || [])
    .filter((it) => it && it.url && it.title)
    .map((it) => {
      // Conteúdo completo disponível no plano free (truncado ~1500 chars pelo GNews)
      const fullContent = (it.content || "")
        .replace(/\[\+\d+\s*chars?\]/gi, "")
        .replace(/\s+/g, " ")
        .trim();

      return {
        id: it.url,
        title: it.title,
        url: it.url,
        image: it.image || null,
        source: it.source?.name || new URL(it.url).hostname.replace(/^www\./, ""),
        sourceUrl: it.source?.url || null,
        publishedAt: it.publishedAt || null,
        summary: buildSummary(it),
        content: fullContent || null, // conteúdo completo para modal
        category: category.id,
        categoryLabel: category.label,
        badge: category.badge || null,
      };
    });
}

export async function fetchCategoryNews(categoryId, { max = 5 } = {}) {
  const category = getCategory(categoryId);
  const key = process.env.GNEWS_API_KEY;

  if (!key) {
    return { category, items: mockItems(category, max), demo: true };
  }

  const params = new URLSearchParams({
    q: category.query,
    lang: category.lang,
    country: category.country,
    max: String(max),
    sortby: "publishedAt",
    expand: "content",
    apikey: key,
  });

  // Uma única chamada por categoria — preserva o orçamento de 100 req/dia.
  // Não filtramos por domínio aqui pois a query já direciona para os temas
  // certos; o filtro de domínio no GNews free reduzia muito o retorno.
  try {
    const res = await fetch(
      `https://gnews.io/api/v4/search?${params.toString()}`,
      { next: { revalidate: REVALIDATE } }
    );

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error(`GNews error ${res.status} for ${categoryId}:`, body);
      return { category, items: mockItems(category, max), error: `HTTP ${res.status}` };
    }

    const data = await res.json();
    const raw = normalize(data.articles, category).slice(0, max);

    // Se a API não retornou nada, cai no mock para não deixar a seção vazia
    if (raw.length === 0) {
      return { category, items: mockItems(category, max), empty: true };
    }

    // Traduz artigos em idioma estrangeiro para PT-BR
    const items = await Promise.all(
      raw.map((item) => translateArticle(item, category.lang))
    );

    return { category, items };
  } catch (err) {
    console.error(`fetchCategoryNews error for ${categoryId}:`, err);
    return { category, items: mockItems(category, max), error: String(err?.message || err) };
  }
}

// Sequencial com pausa de 400ms entre chamadas — evita rate limit do GNews free.
export async function fetchAllCategories(ids, opts) {
  const results = [];
  for (const id of ids) {
    results.push(await fetchCategoryNews(id, opts));
    await new Promise((r) => setTimeout(r, 1500)); // GNews free: ~1 req/s
  }
  return results;
}

function mockItems(category, max) {
  const now = Date.now();
  return Array.from({ length: max }, (_, i) => ({
    id: `${category.id}-demo-${i}`,
    title: `[Demo] ${category.label} — manchete ${i + 1}`,
    url: "https://example.com",
    image: `https://picsum.photos/seed/${category.id}${i}/800/450`,
    source: "Demo",
    sourceUrl: null,
    publishedAt: new Date(now - i * 3_600_000).toISOString(),
    summary:
      "Este é um resumo de demonstração. Configure GNEWS_API_KEY na Vercel para ver notícias reais. " +
      "O resumo cobre contexto, protagonistas e próximas etapas em cerca de cinco linhas corridas. " +
      "Cada card exibe imagem da notícia, fonte, data de publicação e link para a matéria completa.",
    category: category.id,
    categoryLabel: category.label,
    badge: category.badge || null,
  }));
}
