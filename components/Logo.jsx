// Monograma RC·Briefing — identidade de Rodrigo Coelho
// O "RC" em serif bold + "·Briefing" em weight leve criam contraste editorial premium.

export default function Logo({ size = "md" }) {
  const sizes = {
    sm: { mark: "text-sm", name: "text-lg", tag: "text-[9px]" },
    md: { mark: "text-base", name: "text-2xl sm:text-3xl", tag: "text-[10px] sm:text-[11px]" },
    lg: { mark: "text-lg", name: "text-4xl", tag: "text-xs" },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Monograma geométrico */}
      <div className="relative flex items-center justify-center shrink-0">
        <div
          className="w-9 h-9 sm:w-10 sm:h-10 bg-[#c8102e] flex items-center justify-center"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 75%, 75% 100%, 0 100%)" }}
        >
          <span
            className="text-white font-extrabold tracking-tight leading-none"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(13px,2.5vw,16px)" }}
          >
            RC
          </span>
        </div>
        {/* Ponto decorativo */}
        <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-[#c8102e] rounded-full border-2 border-white dark:border-[#0f0f0f]" />
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none gap-0.5">
        <div className={`${s.name} font-black tracking-tight leading-none`}
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          <span className="text-slate-900 dark:text-white">RC</span>
          <span className="text-[#c8102e] font-light">·</span>
          <span className="text-slate-900 dark:text-white">Briefing</span>
        </div>
        <span
          className={`${s.tag} uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 font-medium`}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          by Rodrigo Coelho
        </span>
      </div>
    </div>
  );
}
