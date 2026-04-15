import { getCategory } from "./categories.js";

// Gera um resumo de ~5 linhas a partir do título + descrição + content.
function buildSummary(item) {
  const raw = [item.description, item.content]
    .filter(Boolean)
    .join(" ")
    .replace(/\[\+\d+\s*chars?\]/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!raw) return item.title || "";

  // Divide em sentenças e pega até 5, limitando tamanho total.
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
    .map((it) => ({
      id: it.url,
      title: it.title,
      url: it.url,
      image: it.image || null,
      source: it.source?.name || new URL(it.url).hostname.replace(/^www\./, ""),
      sourceUrl: it.source?.url || null,
      publishedAt: it.publishedAt || null,
      summary: buildSummary(it),
      category: category.id,
      categoryLabel: category.label,
      badge: category.badge || null,
    }));
}

// Busca na GNews. Faz 2 tentativas: restrita a domínios confiáveis e, se
// retornar pouco, amplia sem filtro de domínio.
export async function fetchCategoryNews(categoryId, { max = 5 } = {}) {
  const category = getCategory(categoryId);
  const key = process.env.GNEWS_API_KEY;

  if (!key) {
    return {
      category,
      items: mockItems(category, max),
      warning: "GNEWS_API_KEY não configurada — exibindo dados de demonstração.",
    };
  }

  const base = "https://gnews.io/api/v4/search";
  const common = new URLSearchParams({
    q: category.query,
    lang: category.lang,
    country: category.country,
    max: String(max),
    sortby: "publishedAt",
    expand: "content",
    apikey: key,
  });

  try {
    // 1ª tentativa: restrita a fontes reputadas
    const restricted = new URLSearchParams(common);
    if (category.trustedDomains?.length) {
      restricted.set("in", "title,description");
      restricted.set("domains", category.trustedDomains.join(","));
    }
    let res = await fetch(`${base}?${restricted.toString()}`, { next: { revalidate: 900 } });
    let data = res.ok ? await res.json() : { articles: [] };
    let items = normalize(data.articles, category);

    // 2ª tentativa: amplia caso não encontre 5
    if (items.length < max) {
      const wide = new URLSearchParams(common);
      const r2 = await fetch(`${base}?${wide.toString()}`, { next: { revalidate: 900 } });
      if (r2.ok) {
        const d2 = await r2.json();
        const extra = normalize(d2.articles, category);
        const seen = new Set(items.map((x) => x.url));
        for (const e of extra) {
          if (!seen.has(e.url)) {
            items.push(e);
            if (items.length >= max) break;
          }
        }
      }
    }

    return { category, items: items.slice(0, max) };
  } catch (err) {
    return {
      category,
      items: mockItems(category, max),
      error: String(err?.message || err),
    };
  }
}

export async function fetchAllCategories(ids, opts) {
  return Promise.all(ids.map((id) => fetchCategoryNews(id, opts)));
}

function mockItems(category, max) {
  const now = Date.now();
  return Array.from({ length: max }, (_, i) => ({
    id: `${category.id}-${i}`,
    title: `[Demo] ${category.label} — manchete ${i + 1}`,
    url: "https://example.com",
    image: `https://picsum.photos/seed/${category.id}-${i}/800/450`,
    source: "Exemplo",
    sourceUrl: null,
    publishedAt: new Date(now - i * 3600_000).toISOString(),
    summary:
      "Este é um resumo de demonstração com cerca de cinco linhas para ilustrar o layout do aplicativo. " +
      "Configure a variável GNEWS_API_KEY no ambiente da Vercel para ver notícias reais. " +
      "O resumo cobre o contexto, os protagonistas, os números principais e as próximas etapas. " +
      "Cada cartão exibe a imagem, a fonte, a data e um link para a matéria completa. " +
      "Use os filtros acima para refinar categoria, fonte ou busca textual.",
    category: category.id,
    categoryLabel: category.label,
  }));
}
