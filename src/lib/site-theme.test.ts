import { describe, expect, it } from "vitest";
import {
  DEFAULT_SITE_THEME,
  SITE_THEME_PRESETS,
  isSafeThemeImageUrl,
  normalizeThemePalette,
  siteThemeAccentForeground,
  siteThemeContrastRatio,
  siteThemeCssVariables,
  siteThemeFromDatabaseRow,
  siteThemePaletteContrastIssues,
} from "@/lib/site-theme";
import {
  saveSiteThemeSchema,
  updateSiteThemeConnectionSchema,
} from "@/lib/validation/site-theme";

describe("site theme utilities", () => {
  it("ships the immutable default, grayscale, and blue paired presets", () => {
    expect(SITE_THEME_PRESETS.map((theme) => theme.presetKey)).toEqual([
      "default",
      "grayscale",
      "blue",
    ]);
    expect(DEFAULT_SITE_THEME.light.accent).toBe("#245A1F");
    expect(DEFAULT_SITE_THEME.dark.page).toBe("#0B170D");
    expect(SITE_THEME_PRESETS.every((theme) => theme.isPreset)).toBe(true);
  });

  it("creates CSS variables for both modes and sanitizes background images", () => {
    const variables = siteThemeCssVariables({
      ...DEFAULT_SITE_THEME,
      light: { ...DEFAULT_SITE_THEME.light, imageUrl: "https://images.example.test/light.jpg" },
    }) as unknown as Record<string, string>;
    expect(variables["--pq-site-page-light"]).toBe("#F3F6F0");
    expect(variables["--pq-site-soft-surface-dark"]).toBe("#102013");
    expect(variables["--pq-site-accent-foreground-dark"]).toBe(
      siteThemeAccentForeground(DEFAULT_SITE_THEME.dark),
    );
    expect(variables["--pq-site-image-light"]).toContain("https://images.example.test/light.jpg");
    expect(variables["--pq-site-image-dark"]).toBe("none");
  });

  it("checks WCAG AA contrast across all built-in light and dark palette surfaces", () => {
    expect(siteThemeContrastRatio("#FFFFFF", "#000000")).toBeCloseTo(21, 5);
    for (const theme of SITE_THEME_PRESETS) {
      expect(siteThemePaletteContrastIssues(theme.light)).toEqual([]);
      expect(siteThemePaletteContrastIssues(theme.dark)).toEqual([]);
    }

    for (const theme of SITE_THEME_PRESETS) {
      for (const mode of ["light", "dark"] as const) {
        const palette = theme[mode];
        const accentForeground = siteThemeAccentForeground(palette);
        for (const surface of [palette.page, palette.surface, palette.softSurface]) {
          expect(siteThemeContrastRatio(accentForeground, surface)).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  it("normalizes malformed palettes and rejects unsafe image URLs", () => {
    expect(isSafeThemeImageUrl("https://images.example.test/study.jpg")).toBe(true);
    expect(isSafeThemeImageUrl("http://images.example.test/study.jpg")).toBe(false);
    expect(isSafeThemeImageUrl("https://name:secret@images.example.test/study.jpg")).toBe(false);
    const normalized = normalizeThemePalette(
      { page: "red", text: "#000000", imageUrl: "javascript:alert(1)" },
      DEFAULT_SITE_THEME.light,
    );
    expect(normalized.page).toBe(DEFAULT_SITE_THEME.light.page);
    expect(normalized.text).toBe("#000000");
    expect(normalized.imageUrl).toBeNull();
  });

  it("maps paired-mode source IDs from persisted rows", () => {
    const theme = siteThemeFromDatabaseRow({
      id: "theme-1",
      name: "Paired",
      light_source_theme_id: "source-light",
      dark_source_theme_id: "source-dark",
      light_palette: DEFAULT_SITE_THEME.light,
      dark_palette: DEFAULT_SITE_THEME.dark,
      is_preset: false,
      is_active: true,
    });
    expect(theme.lightSourceThemeId).toBe("source-light");
    expect(theme.darkSourceThemeId).toBe("source-dark");
    expect(theme.isActive).toBe(true);
  });
});

describe("site theme validation", () => {
  const baseTheme = {
    name: "Custom theme",
    description: "A saved theme",
    sourcePresetKey: null,
    lightSourceThemeId: null,
    darkSourceThemeId: null,
    light: DEFAULT_SITE_THEME.light,
    dark: DEFAULT_SITE_THEME.dark,
  };

  it("accepts paired valid palettes and secure image URLs", () => {
    const result = saveSiteThemeSchema.safeParse({
      ...baseTheme,
      light: { ...baseTheme.light, imageUrl: "https://images.example.test/study.jpg" },
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid colors, insecure image URLs, and non-UUID source links", () => {
    expect(saveSiteThemeSchema.safeParse({
      ...baseTheme,
      light: { ...baseTheme.light, accent: "green" },
    }).success).toBe(false);
    expect(saveSiteThemeSchema.safeParse({
      ...baseTheme,
      dark: { ...baseTheme.dark, imageUrl: "http://images.example.test/study.jpg" },
    }).success).toBe(false);
    expect(saveSiteThemeSchema.safeParse({
      ...baseTheme,
      lightSourceThemeId: "not-a-uuid",
    }).success).toBe(false);
  });

  it("rejects a palette foreground that misses the WCAG AA contrast threshold", () => {
    const result = saveSiteThemeSchema.safeParse({
      ...baseTheme,
      light: { ...baseTheme.light, muted: "#9EB98D" },
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) =>
        issue.path[0] === "light" &&
        issue.path[1] === "muted" &&
        issue.message.includes("at least 4.5:1"),
      )).toBe(true);
    }
  });

  it("validates independently saved light/dark source connections", () => {
    expect(updateSiteThemeConnectionSchema.safeParse({
      themeId: "00000000-0000-4000-8000-000000000010",
      mode: "light",
      sourceThemeId: SITE_THEME_PRESETS[1].id,
    }).success).toBe(true);
    expect(updateSiteThemeConnectionSchema.safeParse({
      themeId: "00000000-0000-4000-8000-000000000010",
      mode: "both",
      sourceThemeId: null,
    }).success).toBe(false);
  });
});
