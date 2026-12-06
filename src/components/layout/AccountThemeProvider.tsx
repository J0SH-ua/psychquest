"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
} from "react";
import { setUserSiteTheme } from "@/actions/account";
import {
  DEFAULT_SITE_THEME,
  SITE_THEME_PRESETS,
  normalizeThemePalette,
  siteThemeCssVariables,
  type SiteThemeRecord,
} from "@/lib/site-theme";
import {
  getPreviewActiveSiteThemeJson,
  getPreviewPresetOverrides,
  getPreviewSiteThemes,
  SITE_THEME_CHANGE_EVENT,
} from "@/lib/site-theme-storage";

type ThemeSelectionResult = {
  ok: boolean;
  message?: string;
};

type AccountThemeContextValue = {
  themes: SiteThemeRecord[];
  siteDefaultTheme: SiteThemeRecord;
  activeTheme: SiteThemeRecord;
  themeStyle: CSSProperties;
  selectedThemeId: string | null;
  isSaving: boolean;
  selectTheme: (themeId: string | null) => Promise<ThemeSelectionResult>;
};

const FALLBACK_CONTEXT: AccountThemeContextValue = {
  themes: SITE_THEME_PRESETS,
  siteDefaultTheme: DEFAULT_SITE_THEME,
  activeTheme: DEFAULT_SITE_THEME,
  themeStyle: siteThemeCssVariables(DEFAULT_SITE_THEME),
  selectedThemeId: null,
  isSaving: false,
  selectTheme: async () => ({
    ok: false,
    message: "Theme selection is unavailable on this page.",
  }),
};

const AccountThemeContext = createContext<AccountThemeContextValue>(FALLBACK_CONTEXT);

function preferenceStorageKey(userId: string) {
  return `pq:preview:user-site-theme:${userId}`;
}

function readPreviewPreference(userId: string): string | null {
  try {
    return window.localStorage.getItem(preferenceStorageKey(userId));
  } catch {
    return null;
  }
}

function writePreviewPreference(userId: string, themeId: string | null) {
  try {
    const key = preferenceStorageKey(userId);
    if (themeId === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, themeId);
    }
  } catch {
    // Keep preview theme selection usable if browser storage is unavailable.
  }
}

function parsePreviewSiteTheme(
  json: string | null,
  fallback: SiteThemeRecord,
): SiteThemeRecord {
  if (!json) return fallback;
  try {
    const value = JSON.parse(json) as Partial<SiteThemeRecord>;
    if (!value || typeof value !== "object") return fallback;
    return {
      ...fallback,
      ...value,
      id: typeof value.id === "string" ? value.id : fallback.id,
      name: typeof value.name === "string" ? value.name : fallback.name,
      light: normalizeThemePalette(value.light, fallback.light),
      dark: normalizeThemePalette(value.dark, fallback.dark),
    };
  } catch {
    return fallback;
  }
}

export function AccountThemeProvider({
  children,
  userId,
  initialThemes,
  siteDefaultTheme,
  initialThemeId,
  isPreviewMode = false,
}: {
  children: React.ReactNode;
  userId: string;
  initialThemes: SiteThemeRecord[];
  siteDefaultTheme: SiteThemeRecord;
  initialThemeId: string | null;
  isPreviewMode?: boolean;
}) {
  const [previewSavedThemes, setPreviewSavedThemes] = useState<SiteThemeRecord[]>([]);
  const [previewPresetOverrides, setPreviewPresetOverrides] = useState<SiteThemeRecord[]>([]);
  const [previewSiteDefaultTheme, setPreviewSiteDefaultTheme] =
    useState<SiteThemeRecord | null>(null);
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(initialThemeId);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isPreviewMode) return;

    const syncPreviewSettings = () => {
      const savedThemes = getPreviewSiteThemes();
      setPreviewSavedThemes(savedThemes);
      setPreviewPresetOverrides(getPreviewPresetOverrides());
      const previewThemeJson = getPreviewActiveSiteThemeJson();
      setPreviewSiteDefaultTheme(
        previewThemeJson
          ? parsePreviewSiteTheme(previewThemeJson, siteDefaultTheme)
          : null,
      );

      const storedThemeId = readPreviewPreference(userId);
      const availableIds = new Set([
        ...initialThemes.map((theme) => theme.id),
        ...savedThemes.map((theme) => theme.id),
      ]);
      setSelectedThemeId(
        storedThemeId && availableIds.has(storedThemeId) ? storedThemeId : null,
      );
    };

    syncPreviewSettings();
    window.addEventListener(SITE_THEME_CHANGE_EVENT, syncPreviewSettings);
    window.addEventListener("storage", syncPreviewSettings);
    return () => {
      window.removeEventListener(SITE_THEME_CHANGE_EVENT, syncPreviewSettings);
      window.removeEventListener("storage", syncPreviewSettings);
    };
  }, [initialThemes, isPreviewMode, siteDefaultTheme, userId]);

  const themes = useMemo(() => {
    if (!isPreviewMode) return initialThemes;

    const themesById = new Map(initialThemes.map((theme) => [theme.id, theme]));
    for (const theme of previewPresetOverrides) {
      if (theme.isPreset) themesById.set(theme.id, theme);
    }
    for (const theme of previewSavedThemes) {
      if (!theme.isPreset) themesById.set(theme.id, theme);
    }
    return Array.from(themesById.values());
  }, [initialThemes, isPreviewMode, previewPresetOverrides, previewSavedThemes]);

  const effectiveSiteDefaultTheme = isPreviewMode
    ? previewSiteDefaultTheme ?? siteDefaultTheme
    : siteDefaultTheme;
  const activeTheme = useMemo(
    () => themes.find((theme) => theme.id === selectedThemeId) ?? effectiveSiteDefaultTheme,
    [effectiveSiteDefaultTheme, selectedThemeId, themes],
  );
  const themeStyle = useMemo(() => siteThemeCssVariables(activeTheme), [activeTheme]);

  const selectTheme = useCallback(
    async (themeId: string | null): Promise<ThemeSelectionResult> => {
      if (themeId !== null && !themes.some((theme) => theme.id === themeId)) {
        return { ok: false, message: "That theme is no longer available." };
      }
      if (themeId === selectedThemeId) return { ok: true };

      const previousThemeId = selectedThemeId;
      setSelectedThemeId(themeId);

      if (isPreviewMode) {
        writePreviewPreference(userId, themeId);
        return { ok: true };
      }

      setIsSaving(true);
      try {
        const result = await setUserSiteTheme({ themeId });
        if (!result.ok) {
          setSelectedThemeId(previousThemeId);
          return { ok: false, message: result.message };
        }
        return { ok: true };
      } catch {
        setSelectedThemeId(previousThemeId);
        return {
          ok: false,
          message: "We couldn't save your theme. Please try again.",
        };
      } finally {
        setIsSaving(false);
      }
    },
    [isPreviewMode, selectedThemeId, themes, userId],
  );

  const value = useMemo<AccountThemeContextValue>(
    () => ({
      themes,
      siteDefaultTheme: effectiveSiteDefaultTheme,
      activeTheme,
      themeStyle,
      selectedThemeId,
      isSaving,
      selectTheme,
    }),
    [
      activeTheme,
      isSaving,
      selectTheme,
      selectedThemeId,
      effectiveSiteDefaultTheme,
      themeStyle,
      themes,
    ],
  );

  return (
    <AccountThemeContext.Provider value={value}>
      <div
        data-pq-account-theme-scope="true"
        className="min-h-dvh w-full max-w-full"
        style={themeStyle}
      >
        {children}
      </div>
    </AccountThemeContext.Provider>
  );
}

export function useAccountTheme() {
  return useContext(AccountThemeContext);
}
