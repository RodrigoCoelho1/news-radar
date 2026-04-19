"use client";

import { useMemo, useState, useCallback } from "react";
import GridCard, { HeroCard, SideCard } from "./NewsCard";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";
import ArticleModal from "./ArticleModal";

const NAV_LABELS = {
  "all": "Tudo",
  "financas-mundo": "Finanças · Mundo",
  "financas-brasil": "Finanças · Brasil",
  "fundos-mundo": "Fundos · Mundo",
  "fundos-brasil": "Fundos · Brasil",
  "ia-mundo": "IA · Mundo",
  "ia-brasil": "IA · Brasil",
  "neurociencia": "Neurociência",
  "universidades-ponta": "Pesquisa de Ponta",
};

export default function Dashboard({ initialData }) {
  const groups = initialData?.groups || [];

  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const openArticle = useCallback((item) => setSelectedArticle(item), []);
  const closeArticle = useCallback(() => setSelectedArticle(null), []);

  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  const sources = useMemo(() => {
    const s = new Set(flat.map((i) => i.source).filter(Boolean));
    return Array.from(s).sort((a, b) => a.localeCompare(b));
  }, [flat]);

  const isFiltered = activeCat !== "all" || query.trim() || source !== "all";

  const filtered = useMemo(() => {
    if (!isFiltered) return flat;
    let items = activeCat === "all" ? flat : flat.filter((i) => i.category === activeCat);
    if (source !== "all") items = items.filter((i) => i.source === source);
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.summary.toLowerCase().includes(q) ||
          i.source.toLowerCase().includes(q),
      );
    }
    return [...items].sort(
      (a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0),
    );
  }, [flat, activeCat, source, query, isFiltered]);

  const updatedAt = initialData?.updatedAt
    ? new Date(initialData.updatedAt).toLocaleString("pt-BR", {
        day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit",
      })
    : "";

  const cats = [
    { id: "all" },
    ...groups.map((g) => ({ id: g.category.id })),
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f0f0f]">
      {selectedArticle && <ArticleModal item={selectedArticle} onClose={closeArticle} />}

      {/* ── Top bar ── */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f0f0f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-9 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-medium">
            Finanças · Fundos · IA · Ciência
          </span>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-400 dark:text-slate-500 hidden sm:block">
              Atualizado {updatedAt}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* ── Masthead ── */}
      <header className="bg-white dark:bg-[#0f0f0f] pt-5 pb-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-end justify-between gap-6">
          <Logo size="md" />
          {/* Search desktop */}
          <div className="hidden sm:flex items-center gap-2 pb-0.5">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar notícia, fonte…"
              className="w-52 border-b border-slate-300 dark:border-slate-700 bg-transparent px-1 py-1.5 text-sm outline-none focus:border-[#c8102e] transition-colors placeholder:text-slate-400"
            />
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="border-b border-slate-300 dark:border-slate-700 bg-transparent px-1 py-1.5 text-xs outline-none focus:border-[#c8102e] transition-colors text-slate-600 dark:text-slate-400"
            >
              <option value="all">Todas as fontes</option>
              {sources.map((s) => (<option key={s} value={s}>{s}</option>))}
            </select>
          </div>
        </div>
      </header>
      {/* Linha vermelha separadora */}
      <div className="h-[3px] bg-[#c8102e] mx-0" />

      {/* ── Nav categorias ── */}
      <nav className="sticky top-0 z-30 bg-white dark:bg-[#0f0f0f] border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center overflow-x-auto gap-0 -mb-px">
            {cats.map((c) => {
              const label = NAV_LABELS[c.id] || c.id;
              const active = activeCat === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveCat(c.id)}
                  className={`shrink-0 px-4 py-3.5 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap
                    ${active
                      ? "border-[#c8102e] text-[#c8102e]"
                      : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-300"
                    }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ── Search mobile ── */}
      <div className="sm:hidden border-b border-slate-200 dark:border-slate-800 px-4 py-2 flex gap-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar…"
          className="flex-1 border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-1.5 text-sm outline-none focus:border-[#c8102e] transition-colors"
        />
        <select
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0f0f0f] px-2 py-1.5 text-xs outline-none"
        >
          <option value="all">Fontes</option>
          {sources.map((s) => (<option key={s} value={s}>{s}</option>))}
        </select>
      </div>

      {/* ── Main content ── */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">

        {/* Vista filtrada */}
        {isFiltered ? (
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 uppercase tracking-wider font-medium">
              {filtered.length} resultado{filtered.length === 1 ? "" : "s"}
            </p>
            {filtered.length === 0 ? (
              <div className="text-center py-24 text-slate-400">
                Nenhuma notícia encontrada.
              </div>
            ) : (
              <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((it) => (<GridCard key={it.id} item={it} onOpen={openArticle} />))}
              </div>
            )}
          </div>
        ) : (
          /* Vista editorial — seção por seção */
          <div className="space-y-14">
            {groups.map((g, gi) => (
              <section key={g.category.id}>
                {/* Header da seção */}
                <div className="section-divider pt-3 mb-6 flex items-baseline justify-between">
                  <h2 className="serif text-xl sm:text-2xl font-bold">
                    {g.category.label}
                    {g.category.badge && (
                      <span className="ml-3 text-[11px] font-normal font-sans text-slate-400 dark:text-slate-500 tracking-wide">
                        {g.category.badge}
                      </span>
                    )}
                  </h2>
                  <button
                    onClick={() => setActiveCat(g.category.id)}
                    className="text-xs text-[#c8102e] hover:underline font-medium uppercase tracking-wider shrink-0 ml-4"
                  >
                    Ver tudo →
                  </button>
                </div>

                {/* Grid editorial: hero + laterais */}
                {g.items.length > 0 && (
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
                    {/* Hero — primeira notícia */}
                    <HeroCard item={g.items[0]} onOpen={openArticle} />

                    {/* Laterais — demais notícias */}
                    {g.items.length > 1 && (
                      <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
                        {g.items.slice(1).map((it) => (
                          <div key={it.id} className="py-4 first:pt-0 last:pb-0">
                            <SideCard item={it} onOpen={openArticle} />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Separador extra entre seções pares/ímpares */}
                {gi < groups.length - 1 && (
                  <div className="mt-14 border-b border-slate-100 dark:border-slate-800" />
                )}
              </section>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t-4 border-[#c8102e] mt-16 bg-slate-50 dark:bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <Logo size="sm" />
            <p className="text-xs text-slate-400 dark:text-slate-600 pt-2 max-w-xs leading-relaxed">
              Curadoria de inteligência de mercado e pesquisa científica de ponta,
              atualizada automaticamente a cada 3 horas.
            </p>
          </div>
          <div className="text-right space-y-1">
            <p className="text-[11px] uppercase tracking-widest text-slate-400 dark:text-slate-600 font-medium">Fontes</p>
            <p className="text-xs text-slate-500 dark:text-slate-500">
              Reuters · Bloomberg · Financial Times · WSJ
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500">
              Valor Econômico · InfoMoney · Exame
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500">
              MIT Tech Review · Nature · Science · The Lancet
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-600 pt-2">
              via GNews · {updatedAt}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
