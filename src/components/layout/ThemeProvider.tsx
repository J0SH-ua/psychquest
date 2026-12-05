"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

type ThemeContextValue = {
  dark: boolean;
  toggleDark: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  dark: false,
  toggleDark: () => {},
});

const STORAGE_KEY = "psychquest-theme-dark";
const THEME_EVENT = "psychquest-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): boolean {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved !== null ? JSON.parse(saved) === true : false;
  } catch {
    return false;
  }
}

function getServerThemeSnapshot(): boolean {
  return false;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    finished: Promise<void>;
  };
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const dark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);

  const toggleDark = useCallback(() => {
    const next = !getThemeSnapshot();
    const root = document.documentElement;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const commitTheme = () => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      root.classList.toggle("dark", next);
      root.style.colorScheme = next ? "dark" : "light";
      window.dispatchEvent(new Event(THEME_EVENT));
    };

    const docWithVt = document as DocumentWithViewTransition;
    if (!reduceMotion && typeof docWithVt.startViewTransition === "function") {
      try {
        const transition = docWithVt.startViewTransition(commitTheme);
        void transition.finished.catch(() => {});
        return;
      } catch {
        // If view-transition capture is unavailable, apply the theme immediately.
      }
    }

    // Avoid per-element CSS color transitions on large pages and unsupported browsers.
    commitTheme();
  }, []);

  return (
    <ThemeContext.Provider value={{ dark, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
