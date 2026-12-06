import { describe, expect, it } from "vitest";
import {
  DEFAULT_SITE_THEME,
  SITE_THEME_PRESETS,
  isSafeThemeImageUrl,
  normalizeThemePalette,
  siteThemeCssVariables,
  siteThemeFromDatabaseRow,
} from "@/lib/site-theme";
import { saveSiteThemeSchema } from "@/lib/validation/site-theme";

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
    expect(variables["--pq-site-image-light"]).toContain("https://images.example.test/light.jpg");
    expect(variables["--pq-site-image-dark"]).toBe("none");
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
});
