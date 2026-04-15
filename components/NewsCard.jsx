"use client";

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("pt-BR", {
      day: "2-digit", month: "short", year: "numeric",
    });
  } catch { return ""; }
}

// Card hero — ocupa a coluna principal (esquerda) da seção
export function HeroCard({ item }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="news-card group block h-full"
    >
      <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-800 aspect-[16/10] w-full">
        {item.image ? (
          <img
            src={item.image}
            alt=""
            loading="eager"
            className="h-full w-full object-cover"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-200 dark:bg-slate-800">
            <span className="text-5xl opacity-20">📰</span>
          </div>
        )}
        {/* Gradiente na base */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {/* Conteúdo sobre a imagem */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-[#c8102e] bg-white dark:bg-[#0f0f0f] px-2 py-0.5 mb-3">
            {item.categoryLabel}
          </span>
          <h3 className="serif text-white text-xl sm:text-2xl font-bold leading-snug line-clamp-3 group-hover:underline decoration-[#c8102e] underline-offset-3">
            {item.title}
          </h3>
          <div className="mt-3 flex items-center gap-2 text-white/70 text-xs">
            <span className="font-medium">{item.source}</span>
            <span>·</span>
            <time>{formatDate(item.publishedAt)}</time>
          </div>
        </div>
      </div>
      {/* Resumo abaixo da imagem */}
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">
        {item.summary}
      </p>
    </a>
  );
}

// Card secundário — coluna lateral direita, layout horizontal
export function SideCard({ item }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="news-card group flex gap-3 items-start"
    >
      <div className="relative shrink-0 w-24 h-20 overflow-hidden bg-slate-100 dark:bg-slate-800 rounded-sm">
        {item.image ? (
          <img
            src={item.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-2xl opacity-20">📰</span>
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#c8102e]">
          {item.source}
        </span>
        <h4 className="serif text-sm font-bold leading-snug line-clamp-3 mt-0.5 group-hover:text-[#c8102e] transition-colors">
          {item.title}
        </h4>
        <time className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 block">
          {formatDate(item.publishedAt)}
        </time>
      </div>
    </a>
  );
}

// Card de grid (usado na visão filtrada — grade uniforme)
export default function GridCard({ item }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="news-card group flex flex-col"
    >
      <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-800 aspect-[16/9] w-full">
        {item.image ? (
          <img
            src={item.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-4xl opacity-20">📰</span>
          </div>
        )}
      </div>
      <div className="pt-3 flex flex-col gap-1.5 flex-1">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#c8102e]">
          {item.categoryLabel}
        </span>
        <h3 className="serif font-bold text-base leading-snug line-clamp-3 group-hover:text-[#c8102e] transition-colors">
          {item.title}
        </h3>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3 mt-1">
          {item.summary}
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 mt-auto pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="font-medium truncate">{item.source}</span>
          <span>·</span>
          <time>{formatDate(item.publishedAt)}</time>
        </div>
      </div>
    </a>
  );
}
