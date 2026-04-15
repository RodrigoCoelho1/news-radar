"use client";

import { useMemo, useState } from "react";
import NewsCard from "./NewsCard";
import ThemeToggle from "./ThemeToggle";

const SORTS = [
  { id: "recent", label: "Mais recentes" },
  { id: "source", label: "Fonte (A-Z)" },
];

export default function Dashboard({ initialData }) {
  const groups = initialData?.groups || [];
  const allCategories = groups.map((g) => g.category);

  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const [sort, setSort] = useState("recent");

  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  const sources = useMemo(() => {
    const s = new Set(flat.map((i) => i.source).filter(Boolean));
    return Array.from(s).sort((a, b) => a.localeCompare(b));
  }, [flat]);

  const filtered = useMemo(() => {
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
    if (sort === "recent") {
      items = [...items].sort(
        (a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0),
      );
    } else if (sort === "source") {
      items = [...items].sort((a, b) => a.source.localeCompare(b.source));
    }
    return items;
  }, [flat, activeCat, source, query, sort]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/70 dark:border-slate-800/70 bg-white/80 dark:bg-slate-950/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white grid place-items-center font-bold">N</div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-semibold leading-tight truncate">News Radar</h1>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                Panorama diário · {new Date(initialData?.updatedAt || Date.now()).toLocaleString("pt-BR")}
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        {/* Filtros */}
        <div className="mx-auto max-w-7xl px-4 pb-3 flex flex-col gap-3">
          <div className="flex gap-2 overflow-x-auto -mx-1 px-1 snap-x">
            <CatPill active={activeCat === "all"} onClick={() => setActiveCat("all")}>
              ✨ Tudo
            </CatPill>
            {allCategories.map((c) => (
              <CatPill key={c.id} active={activeCat === c.id} onClick={() => setActiveCat(c.id)}>
                <span className="mr-1">{c.emoji}</span>{c.label}
              </CatPill>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por título, fonte ou palavra-chave…"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500/50"
            />
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            >
              <option value="all">Todas as fontes</option>
              {sources.map((s) => (<option key={s} value={s}>{s}</option>))}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            >
              {SORTS.map((s) => (<option key={s.id} value={s.id}>{s.label}</option>))}
            </select>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        {activeCat === "all" && !query && source === "all" ? (
          <div className="space-y-10">
            {groups.map((g) => (
              <section key={g.category.id}>
                <div className="mb-3 flex items-end justify-between">
                  <h2 className="text-lg sm:text-xl font-semibold">
                    <span className="mr-2">{g.category.emoji}</span>{g.category.label}
                  </h2>
                  <button
                    onClick={() => setActiveCat(g.category.id)}
                    className="text-xs text-brand-600 dark:text-brand-500 hover:underline"
                  >
                    ver só esta categoria →
                  </button>
                </div>
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                  {g.items.map((it) => (<NewsCard key={it.id} item={it} />))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div>
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
              {filtered.length} resultado{filtered.length === 1 ? "" : "s"}
            </p>
            <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((it) => (<NewsCard key={it.id} item={it} />))}
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-16 text-slate-500 dark:text-slate-400">
                Nenhuma notícia corresponde aos filtros.
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200/70 dark:border-slate-800/70 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Fontes: Reuters, Bloomberg, FT, WSJ, Valor, InfoMoney, MIT Tech Review, Nature e outras · via GNews · cache 15 min
      </footer>
    </div>
  );
}

function CatPill({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`snap-start whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm border transition ${
        active
          ? "bg-brand-600 text-white border-brand-600 shadow"
          : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-brand-500"
      }`}
    >
      {children}
    </button>
  );
}
