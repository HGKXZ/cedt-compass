import React from "react";
import Image from "next/image";
import { Languages, Sun, Moon } from "lucide-react";
import { getTokens } from "./tokens";
import { copy } from "./data";

export default function Header({ lang, onToggleLang, theme, onToggleTheme }) {
  const tokens = getTokens(theme);

  return (
    <header
      className="flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-8"
      style={{ background: tokens.paper, borderBottom: `1px solid ${tokens.paperLine}`, paddingTop: "1.25rem", paddingBottom: "1.25rem" }}
    >
      <div data-nosnippet className="flex min-w-0 flex-1 items-center gap-2">
        {/* Logo */}
        <div className="relative h-10 w-10 sm:h-14 sm:w-14 shrink-0">
          <Image src="/logo.svg" alt="CEDT Compass logo" fill className="object-cover" />
        </div>
        <div className="min-w-0">
          <h1
            className="text-base min-[360px]:text-lg sm:text-2xl leading-tight font-bold truncate"
            style={{ color: tokens.navy }}
          >
            {copy[lang].title}
          </h1>
          <p className="text-xs sm:text-sm leading-normal line-clamp-2" style={{ color: tokens.navySoft }}>
            {copy[lang].subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          onClick={onToggleTheme}
          aria-label="Toggle dark/light mode"
          className="flex items-center justify-center rounded-full border h-9 w-9 sm:h-10 sm:w-10 transition-colors cursor-pointer"
          style={{ borderColor: tokens.paperLine, color: tokens.navySoft, background: tokens.page }}
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <button
          onClick={onToggleLang}
          className="flex items-center gap-1.5 rounded-full border h-9 sm:h-10 px-2.5 sm:px-4 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          style={{ borderColor: tokens.paperLine, color: tokens.navySoft, background: tokens.page }}
        >
          <Languages size={14} />
          {lang === "en" ? "ไทย" : "EN"}
        </button>
      </div>
    </header>
  );
}
