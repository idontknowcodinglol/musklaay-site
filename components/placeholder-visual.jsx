const accentMap = {
  sun: {
    panel: "from-[#F9E7A7] via-[#F7F0D4] to-[#ffffff]",
    blob: "bg-[#F4B31D]",
    sticker: "bg-[#357ACE]",
  },
  sky: {
    panel: "from-[#D7E8F8] via-[#F3F7FB] to-[#ffffff]",
    blob: "bg-[#84B5E1]",
    sticker: "bg-[#F4B31D]",
  },
  blush: {
    panel: "from-[#F6E6D9] via-[#fff6ef] to-[#ffffff]",
    blob: "bg-[#EFA07A]",
    sticker: "bg-[#357ACE]",
  },
  mint: {
    panel: "from-[#DCE9E0] via-[#F5F4EC] to-[#ffffff]",
    blob: "bg-[#A8C9B2]",
    sticker: "bg-[#F4B31D]",
  },
};

export function PlaceholderVisual({
  title,
  subtitle,
  accent = "sun",
  size = "default",
  className = "",
}) {
  const theme = accentMap[accent] ?? accentMap.sun;
  const height = size === "hero" ? "min-h-[26rem] sm:min-h-[32rem]" : "min-h-[16rem]";

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br ${theme.panel} ${height} ${className}`.trim()}
    >
      <div className={`absolute -left-8 top-8 h-28 w-28 rounded-[42%_58%_59%_41%/46%_39%_61%_54%] opacity-90 blur-[1px] ${theme.blob}`} />
      <div
        className={`absolute right-10 top-10 h-14 w-14 rounded-[58%_42%_41%_59%/58%_58%_42%_42%] rotate-12 opacity-90 ${theme.sticker}`}
      />
      <div className="absolute inset-x-8 bottom-8 top-20 rounded-[1.8rem] border border-white/70 bg-white/60 p-5 shadow-[0_24px_70px_rgba(17,24,39,0.08)] backdrop-blur">
        <div className="flex h-full flex-col justify-between rounded-[1.5rem] border border-dashed border-slate-300/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.6),rgba(236,234,220,0.9))] p-5">
          <div className="flex items-start justify-between gap-4">
            <span className="font-serif text-lg italic text-slate-500">Musklaay</span>
            <span className="rounded-full bg-slate-900 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-white">
              Placeholder
            </span>
          </div>
          <div className="space-y-3">
            <div className="grid grid-cols-[1.1fr_0.9fr] gap-3">
              <div className="h-20 rounded-[1.35rem] bg-white/70 shadow-inner" />
              <div className="h-20 rounded-[1.35rem] bg-slate-900/8" />
            </div>
            <div className="h-14 rounded-[1.1rem] bg-white/70" />
          </div>
          <div>
            <h3 className="font-display text-2xl leading-none tracking-[-0.04em] text-slate-900">
              {title}
            </h3>
            {subtitle ? <p className="mt-2 max-w-xs text-sm text-slate-600">{subtitle}</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
