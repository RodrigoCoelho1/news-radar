"use client";

import { useEffect } from "react";

function formatDateLong(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("pt-BR", {
      weekday: "long", day: "2-digit", month: "long", year: "numeric",
    });
  } catch { return ""; }
}

export default function ArticleModal({ item, onClose }) {
  // Fecha com ESC
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!item) return null;

  const paragraphs = (item.content || item.summary || "")
    .split(/\n+/)
    .flatMap((p) => p.length > 120 ? [p] : [p])
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Painel */}
      <div className="relative z-10 w-full sm:max-w-2xl max-h-[92dvh] sm:max-h-[88vh] flex flex-col bg-white dark:bg-[#141414] sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden">

        {/* Handle mobile */}
        <div className="sm:hidden flex justify-center pt-3 pb-1 shrink-0">
          <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>

        {/* Header do modal */}
        <div className="flex items-center justify-between px-5 pt-2 pb-3 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#c8102e]">
            {item.categoryLabel}
            {item.translated && (
              <span className="ml-2 text-slate-400 dark:text-slate-600 normal-case tracking-normal font-normal">
                · traduzido automaticamente
              </span>
            )}
          </span>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-lg"
          >
            ×
          </button>
        </div>

        {/* Conteúdo scrollável */}
        <div className="overflow-y-auto flex-1 px-5 py-5 space-y-5">

          {/* Imagem */}
          {item.image && (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
              <img
                src={item.image}
                alt=""
                className="h-full w-full object-cover"
                onError={(e) => { e.currentTarget.parentElement.style.display = "none"; }}
              />
            </div>
          )}

          {/* Título */}
          <h2 className="serif text-xl sm:text-2xl font-bold leading-snug">
            {item.title}
          </h2>

          {/* Meta */}
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pb-1 border-b border-slate-100 dark:border-slate-800">
            <span className="font-semibold text-slate-700 dark:text-slate-300">{item.source}</span>
            <span>·</span>
            <time>{formatDateLong(item.publishedAt)}</time>
          </div>

          {/* Corpo do artigo */}
          <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
            {paragraphs.length > 0
              ? paragraphs.map((p, i) => <p key={i}>{p}</p>)
              : <p className="text-slate-400 italic">Conteúdo não disponível.</p>
            }
          </div>

          {/* Nota de conteúdo parcial */}
          <p className="text-[11px] text-slate-400 dark:text-slate-600 italic border-t border-slate-100 dark:border-slate-800 pt-4">
            Conteúdo parcial fornecido pela GNews. Leia a matéria completa na fonte original.
          </p>
        </div>

        {/* Footer com botão "Ler original" */}
        <div className="px-5 py-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-[#141414] shrink-0 flex gap-3">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#c8102e] hover:bg-[#a00d24] text-white text-sm font-semibold py-3 transition-colors"
          >
            Ler matéria completa
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
          <button
            onClick={onClose}
            className="px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
