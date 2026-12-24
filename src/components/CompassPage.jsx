'use client'
import React, { useState } from "react";
import { savePreference } from "@/lib/preferences";
import { getTokens } from "./tokens";
import { links, copy } from "./data";
import Header from "./Header";
import CategorySection from "./CategorySection";
import CroissantPattern from "./CroissantPattern";
import Snow from "./Snow";

const CATEGORY_ORDER = ["Academic", "Career", "StudentLife"];

export default function CompassPage({ initialLang, initialTheme }) {
  const [lang, setLang] = useState(initialLang);
  const [theme, setTheme] = useState(initialTheme);
  const tokens = getTokens(theme);

  const toggleLang = () => {
    const next = lang === "en" ? "th" : "en";
    setLang(next);
    savePreference("lang", next);
    document.documentElement.lang = next;
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    savePreference("theme", next);
  };

  const grouped = CATEGORY_ORDER.map((key) => ({
    key,
    items: links.filter((l) => l.category === key),
  }));

  return (
    <div className="isolate" style={{ background: tokens.page, minHeight: "100vh", transition: "background 0.2s ease" }}>
      <CroissantPattern theme={theme} />
      <Snow theme={theme} />
      <Header
        lang={lang}
        onToggleLang={toggleLang}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="px-4 sm:px-8 pt-6 sm:pt-8 pb-10 max-w-5xl mx-auto">
        <p className="mb-8 text-base sm:text-lg leading-relaxed text-pretty" style={{ color: tokens.navySoft }}>
          {copy[lang].intro}
        </p>

        {grouped.map((g) => (
          <CategorySection key={g.key} catKey={g.key} lang={lang} items={g.items} theme={theme} />
        ))}
      </main>
    </div>
  );
}