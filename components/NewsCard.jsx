"use client";

function formatDate(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleString("pt-BR", {
      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit",
    });
  } catch { return ""; }
}

export default function NewsCard({ item }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl transition-all">
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="block">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-4xl opacity-30">📰</div>
          )}
          <span className="absolute left-3 top-3 rounded-full bg-black/70 text-white text-[11px] font-medium px-2 py-1 backdrop-blur">
            {item.categoryLabel}
          </span>
          {item.badge && (
            <span className="absolute bottom-3 left-3 right-3 rounded-lg bg-gradient-to-r from-indigo-700/90 to-violet-700/90 text-white text-[10px] font-semibold px-2 py-1 backdrop-blur text-center tracking-wide truncate">
              🎓 {item.badge}
            </span>
          )}
        </div>
      </a>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="truncate font-medium">{item.source}</span>
          <time>{formatDate(item.publishedAt)}</time>
        </div>

        <h3 className="text-base sm:text-lg font-semibold leading-snug">
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 dark:hover:text-brand-500">
            {item.title}
          </a>
        </h3>

        <p className="clamp-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {item.summary}
        </p>

        <div className="mt-auto pt-2">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-500 hover:underline"
          >
            Ler matéria completa <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
