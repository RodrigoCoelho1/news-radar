// Catálogo de categorias e fontes reputadas por tema.
// As queries combinam palavras-chave + restrição opcional de domínios confiáveis.

export const CATEGORIES = [
  {
    id: "financas-mundo",
    label: "Finanças — Mundo",
    emoji: "🌎",
    lang: "en",
    country: "us",
    query: '("global markets" OR "stock market" OR "federal reserve" OR "world economy" OR finance)',
    trustedDomains: [
      "reuters.com", "bloomberg.com", "ft.com", "wsj.com", "cnbc.com",
      "economist.com", "marketwatch.com", "barrons.com",
    ],
  },
  {
    id: "financas-brasil",
    label: "Finanças — Brasil",
    emoji: "🇧🇷",
    lang: "pt",
    country: "br",
    query: '(economia OR mercado OR Ibovespa OR "Banco Central" OR juros OR bolsa OR "taxa Selic")',
    trustedDomains: [
      "valor.globo.com", "valoreconomico.com.br", "infomoney.com.br",
      "estadao.com.br", "folha.uol.com.br", "exame.com", "moneytimes.com.br",
      "oglobo.globo.com", "cnnbrasil.com.br",
    ],
  },
  {
    id: "fundos-mundo",
    label: "Indústria de Fundos — Mundo",
    emoji: "💼",
    lang: "en",
    country: "us",
    query: '("asset management" OR "hedge fund" OR "mutual fund" OR "ETF" OR "private equity" OR BlackRock OR Vanguard)',
    trustedDomains: [
      "reuters.com", "bloomberg.com", "ft.com", "wsj.com",
      "institutionalinvestor.com", "pionline.com", "hedgeweek.com",
      "etf.com", "morningstar.com",
    ],
  },
  {
    id: "fundos-brasil",
    label: "Indústria de Fundos — Brasil",
    emoji: "🏦",
    lang: "pt",
    country: "br",
    query: '("fundos de investimento" OR "indústria de fundos" OR ANBIMA OR FIDC OR FII OR "gestora de recursos")',
    trustedDomains: [
      "valor.globo.com", "infomoney.com.br", "anbima.com.br",
      "moneytimes.com.br", "exame.com", "suno.com.br", "estadao.com.br",
    ],
  },
  {
    id: "ia-mundo",
    label: "Inteligência Artificial — Mundo",
    emoji: "🤖",
    lang: "en",
    country: "us",
    query: '("artificial intelligence" OR "generative AI" OR OpenAI OR Anthropic OR "large language model" OR DeepMind)',
    trustedDomains: [
      "reuters.com", "bloomberg.com", "ft.com", "wsj.com",
      "technologyreview.com", "wired.com", "theverge.com",
      "arstechnica.com", "nature.com",
    ],
  },
  {
    id: "ia-brasil",
    label: "Inteligência Artificial — Brasil",
    emoji: "🧠",
    lang: "pt",
    country: "br",
    query: '("inteligência artificial" OR "IA generativa" OR ChatGPT OR "modelo de linguagem")',
    trustedDomains: [
      "valor.globo.com", "folha.uol.com.br", "estadao.com.br",
      "exame.com", "tecmundo.com.br", "olhardigital.com.br",
      "canaltech.com.br", "cnnbrasil.com.br",
    ],
  },
  {
    id: "neurociencia",
    label: "Neurociência",
    emoji: "🧬",
    lang: "en",
    country: "us",
    query: '(neuroscience OR "brain research" OR "cognitive science" OR neurons OR "neural circuit")',
    trustedDomains: [
      "nature.com", "sciencemag.org", "science.org", "cell.com",
      "technologyreview.com", "scientificamerican.com",
      "quantamagazine.org", "nih.gov", "bbc.com",
    ],
  },
  {
    id: "universidades-ponta",
    label: "Pesquisa de Ponta",
    emoji: "🎓",
    lang: "en",
    country: "us",
    // Âncoras: Harvard, Stanford, MIT, Oxford, Johns Hopkins.
    // Temas: dinheiro/finanças, neurociência, memorização, tecnologia, cura de doenças graves.
    // GNews free tem cobertura limitada de publicações acadêmicas; ampliamos para
    // pesquisa científica de ponta (disease, brain, memory, tech breakthrough).
    query: 'research breakthrough OR "new study" OR "clinical trial" OR "scientific discovery" cancer OR Alzheimer OR neuroscience OR memory',
    trustedDomains: [
      // Publicações científicas de alto impacto
      "nature.com", "science.org", "cell.com", "nejm.org",
      "thelancet.com", "jamanetwork.com",
      // Divulgação científica de qualidade
      "scientificamerican.com", "quantamagazine.org",
      "technologyreview.com", "statnews.com",
      // Cobertura de ciência de veículos premium
      "bbc.com", "reuters.com", "ft.com",
      // Canais oficiais das universidades
      "news.harvard.edu", "news.mit.edu", "med.stanford.edu",
      "hub.jhu.edu", "ox.ac.uk",
    ],
    // Badge exibido nos cards para deixar claro a origem
    badge: "Harvard · Stanford · MIT · Oxford · Johns Hopkins",
  },
];

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
}
