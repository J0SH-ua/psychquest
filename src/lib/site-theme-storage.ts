import { DEFAULT_SITE_THEME, type SiteThemeRecord } from "@/lib/site-theme";

const PREVIEW_THEMES_KEY = "pq:preview:site-themes:v1";
const PREVIEW_PRESET_OVERRIDES_KEY = "pq:preview:site-theme-preset-overrides:v1";
const PREVIEW_ACTIVE_THEME_KEY = "pq:preview:active-site-theme:v1";
export const SITE_THEME_CHANGE_EVENT = "pq-site-theme-change";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Keep the editor usable if browser storage is disabled or full.
  }
}

export function getPreviewSiteThemes(): SiteThemeRecord[] {
  const value = readJson<unknown>(PREVIEW_THEMES_KEY, []);
  if (!Array.isArray(value)) return [];
  return value.filter(
    (theme): theme is SiteThemeRecord =>
      Boolean(theme) &&
      typeof theme === "object" &&
      typeof (theme as SiteThemeRecord).id === "string" &&
      typeof (theme as SiteThemeRecord).name === "string" &&
      (theme as SiteThemeRecord).isPreset === false,
  );
}

export function getPreviewPresetOverrides(): SiteThemeRecord[] {
  const value = readJson<unknown>(PREVIEW_PRESET_OVERRIDES_KEY, []);
  if (!Array.isArray(value)) return [];
  return value.filter(
    (theme): theme is SiteThemeRecord =>
      Boolean(theme) &&
      typeof theme === "object" &&
      typeof (theme as SiteThemeRecord).id === "string" &&
      typeof (theme as SiteThemeRecord).name === "string" &&
      (theme as SiteThemeRecord).isPreset === true,
  );
}

export function getPreviewPresetOverridesSnapshot(): string {
  if (typeof window === "undefined") return "[]";
  try {
    return window.localStorage.getItem(PREVIEW_PRESET_OVERRIDES_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

export function setPreviewPresetOverrides(themes: SiteThemeRecord[]) {
  writeJson(PREVIEW_PRESET_OVERRIDES_KEY, themes.filter((theme) => theme.isPreset));
  window.dispatchEvent(new Event(SITE_THEME_CHANGE_EVENT));
}

export function getPreviewSiteThemesSnapshot(): string {
  if (typeof window === "undefined") return "[]";
  try {
    return window.localStorage.getItem(PREVIEW_THEMES_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

export function subscribePreviewThemeStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SITE_THEME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SITE_THEME_CHANGE_EVENT, callback);
  };
}

export function setPreviewSiteThemes(themes: SiteThemeRecord[]) {
  writeJson(PREVIEW_THEMES_KEY, themes.filter((theme) => !theme.isPreset));
  window.dispatchEvent(new Event(SITE_THEME_CHANGE_EVENT));
}

export function getPreviewActiveSiteThemeJson(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(PREVIEW_ACTIVE_THEME_KEY);
  } catch {
    return null;
  }
}

export function getPreviewActiveSiteThemeSnapshot(): string {
  return getPreviewActiveSiteThemeJson() ?? "";
}

export function setPreviewActiveSiteTheme(theme: SiteThemeRecord) {
  const activeTheme = { ...theme, isActive: true };
  writeJson(PREVIEW_ACTIVE_THEME_KEY, activeTheme);
  window.dispatchEvent(new Event(SITE_THEME_CHANGE_EVENT));
}

export function clearPreviewActiveSiteTheme() {
  try {
    window.localStorage.removeItem(PREVIEW_ACTIVE_THEME_KEY);
  } catch {
    // Ignore browser storage errors.
  }
  window.dispatchEvent(new Event(SITE_THEME_CHANGE_EVENT));
}

export function getPreviewFallbackTheme(): SiteThemeRecord {
  return DEFAULT_SITE_THEME;
}
