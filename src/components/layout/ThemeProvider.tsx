"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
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
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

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

    if (reduceMotion) {
      commitTheme();
      return;
    }

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    root.classList.add("pq-theme-transitioning");

    const docWithVt = document as DocumentWithViewTransition;
    if (typeof docWithVt.startViewTransition === "function") {
      try {
        const vt = docWithVt.startViewTransition(() => {
          commitTheme();
        });
        void vt.finished.finally(() => {
          transitionTimerRef.current = window.setTimeout(() => {
            root.classList.remove("pq-theme-transitioning");
            transitionTimerRef.current = null;
          }, 80);
        });
        return;
      } catch {
        // Fall through to CSS transition below
      }
    }

    commitTheme();
    transitionTimerRef.current = window.setTimeout(() => {
      root.classList.remove("pq-theme-transitioning");
      transitionTimerRef.current = null;
    }, 420);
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
