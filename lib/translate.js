// Tradução automática via Google Translate (endpoint público, sem API key).
// O resultado é cacheado pelo ISR do Next.js — cada texto só é traduzido
// uma vez por ciclo de 3 horas.

const TRANSLATE_ENDPOINT = "https://translate.googleapis.com/translate_a/single";

/**
 * Traduz um texto de qualquer idioma para PT-BR.
 * Retorna o texto original em caso de falha (never throws).
 */
export async function translateToPtBR(text) {
  if (!text || !text.trim()) return text;

  // Heurística rápida: se já parece PT-BR, não traduz.
  if (looksPortuguese(text)) return text;

  try {
    const url =
      `${TRANSLATE_ENDPOINT}?client=gtx&sl=auto&tl=pt-BR&dt=t` +
      `&q=${encodeURIComponent(text)}`;

    const res = await fetch(url, {
      next: { revalidate: 86400 }, // 24h — textos traduzidos mudam pouco
      headers: { "User-Agent": "Mozilla/5.0" },
    });

    if (!res.ok) return text;

    const data = await res.json();

    // Formato de resposta: [ [ ["traduzido","original"], ... ], ... ]
    if (!Array.isArray(data?.[0])) return text;

    const translated = data[0]
      .map((chunk) => (Array.isArray(chunk) ? chunk[0] : ""))
      .join("")
      .trim();

    return translated || text;
  } catch {
    return text; // nunca quebra o fluxo principal
  }
}

/**
 * Verifica se o texto parece já estar em português.
 * Reduz chamadas desnecessárias à API.
 */
function looksPortuguese(text) {
  const ptWords = /\b(de|da|do|das|dos|em|no|na|nos|nas|um|uma|os|as|por|para|com|que|não|uma|seu|sua|é|ao|à|foi|são|mais|mas|como|também|ou|se|nos|já|quando|isso|este|esta|esse|essa)\b/i;
  const sample = text.slice(0, 200);
  const matches = (sample.match(ptWords) || []).length;
  const words = sample.split(/\s+/).length;
  return words > 3 && matches / words > 0.12; // >12% de palavras PT = provavelmente já em PT
}

/**
 * Traduz título e resumo de um artigo se necessário.
 * Preserva a URL e demais metadados intactos.
 */
export async function translateArticle(item, categoryLang) {
  // Categorias PT-BR: não precisam de tradução
  if (categoryLang === "pt") return item;

  const [title, summary, content] = await Promise.all([
    translateToPtBR(item.title),
    translateToPtBR(item.summary),
    item.content ? translateToPtBR(item.content) : Promise.resolve(item.content),
  ]);

  return {
    ...item,
    title,
    summary,
    content,
    titleOriginal: title !== item.title ? item.title : null,
    translated: title !== item.title || summary !== item.summary,
  };
}
