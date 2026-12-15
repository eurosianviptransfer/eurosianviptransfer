"use client";

import { useEffect, useState } from "react";
import { initTheme, setTheme, type Theme } from "@/lib/theme";

export function ThemeToggle() {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    // Tema tercihi tarayıcı depolamasından okunuyor; SSR ile hydration uyuşmazlığı
    // yaşamamak için ilk render "dark" ile yapılıp gerçek değer burada senkronize ediliyor.
    const nextTheme = initTheme();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setThemeState(nextTheme);
  }, []);

  const changeTheme = (nextTheme: Theme) => {
    setTheme(nextTheme);
    setThemeState(nextTheme);
  };

  return (
    <div className="ev-theme-toggle" aria-label="Admin tema seçici">
      <span className="ev-label" style={{ marginBottom: 8, display: "block" }}>Tema</span>
      <div className="ev-theme-switcher">
        <button
          type="button"
          className={`ev-btn ev-theme-switcher__button ${theme === "dark" ? "ev-btn--active" : "ev-btn--ghost"}`}
          onClick={() => changeTheme("dark")}
          aria-pressed={theme === "dark"}
          style={{ fontWeight: theme === "dark" ? 700 : 400, boxShadow: theme === "dark" ? "0 0 0 3px #222 inset" : undefined }}
        >
          🌙 Koyu
        </button>
        <button
          type="button"
          className={`ev-btn ev-theme-switcher__button ${theme === "light" ? "ev-btn--active" : "ev-btn--ghost"}`}
          onClick={() => changeTheme("light")}
          aria-pressed={theme === "light"}
          style={{ fontWeight: theme === "light" ? 700 : 400, boxShadow: theme === "light" ? "0 0 0 3px #ffe inset" : undefined }}
        >
          ☀️ Açık
        </button>
      </div>
    </div>
  );
}
