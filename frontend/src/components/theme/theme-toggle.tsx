"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
}

function readTheme(): Theme | null {
  const stored = localStorage.getItem("theme");
  return stored === "light" || stored === "dark" ? stored : null;
}

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  const mql = useMemo(() => {
    if (typeof window === "undefined") return null;
    return window.matchMedia("(prefers-color-scheme: dark)");
  }, []);

  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = readTheme();
    const next = stored ?? systemTheme();
    setTheme(next);
    applyTheme(next);

    // Follow OS theme only if the user hasn't explicitly chosen a theme.
    function onChange() {
      if (readTheme()) return;
      const sys = systemTheme();
      setTheme(sys);
      applyTheme(sys);
    }

    mql?.addEventListener("change", onChange);
    return () => mql?.removeEventListener("change", onChange);
  }, [mql]);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    applyTheme(next);
  }

  return (
    <Button
      variant="icon"
      aria-label="Toggle theme"
      onClick={toggle}
      title="Toggle theme"
    >
      <span className="sr-only">Toggle theme</span>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`transition-transform duration-200 ${theme === "dark" ? "rotate-180" : "rotate-0"}`}
        aria-hidden="true"
      >
        <path
          d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M12 2v2M12 20v2M4 12H2M22 12h-2M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4M19.1 19.1l-1.4-1.4M6.3 6.3 4.9 4.9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </Button>
  );
}

