import React from "react";
import { ArrowUpRight } from "lucide-react";
import { getTokens } from "./tokens";
import { categoryStyle } from "./data";

export default function CompassCard({ item, lang, theme }) {
  const tokens = getTokens(theme);
  const cat = categoryStyle[item.category];
  const Icon = cat.icon;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block rounded-2xl border border-(--card-line) hover:border-(--card-line-hover) transition-colors duration-150 cursor-pointer"
      style={{ background: tokens.paper, "--card-line": tokens.paperLine, "--card-line-hover": tokens.brass, padding: "1.1rem 1.25rem" }}
    >
      {/* bearing ticks — signature detail along the top edge */}
      <div className="absolute top-0 left-6 right-6 flex justify-between" style={{ transform: "translateY(-1px)" }}>
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} style={{ width: 1, height: i % 3 === 0 ? 5 : 3, background: tokens.brass, opacity: 0.6 }} />
        ))}
      </div>

      <div className="flex items-start justify-between gap-3 mt-2">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: cat.rampBg }}>
          <Icon size={20} style={{ color: cat.ramp }} strokeWidth={1.75} />
        </div>
        <ArrowUpRight size={16} className="opacity-60 group-hover:opacity-100 transition-opacity mt-1" style={{ color: tokens.brass }} />
      </div>

      <p className="mt-3 text-xs font-medium tracking-wide uppercase" style={{ color: tokens.navySoft, letterSpacing: "0.06em" }}>
        {cat.label[lang]}
      </p>

      <h3 className="mt-1 text-lg leading-snug font-semibold" style={{ color: tokens.navy }}>
        {item.name[lang]}
      </h3>

      <p
        className="mt-1 text-sm leading-relaxed"
        style={{ color: tokens.navySoft }}
      >
        {item.desc[lang]}
      </p>
    </a>
  );
}
