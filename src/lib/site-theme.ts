import type { CSSProperties } from "react";

export type ThemeModeKey = "light" | "dark";

export type SiteThemePalette = {
  page: string;
  surface: string;
  softSurface: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  border: string;
  header: string;
  headerText: string;
  imageUrl: string | null;
};

export type SiteThemeRecord = {
  id: string;
  name: string;
  description: string;
  presetKey: string | null;
  sourcePresetKey: string | null;
  lightSourceThemeId: string | null;
  darkSourceThemeId: string | null;
  isPreset: boolean;
  isActive: boolean;
  light: SiteThemePalette;
  dark: SiteThemePalette;
  createdAt: string | null;
};

export type SiteThemeDraft = Pick<
  SiteThemeRecord,
  | "name"
  | "description"
  | "sourcePresetKey"
  | "lightSourceThemeId"
  | "darkSourceThemeId"
  | "light"
  | "dark"
>;

export const DEFAULT_LIGHT_PALETTE: SiteThemePalette = {
  page: "#F3F6F0",
  surface: "#FFFFFF",
  softSurface: "#FCFDFB",
  text: "#0F2E12",
  muted: "#606F49",
  accent: "#245A1F",
  accentText: "#FFFFFF",
  border: "#DDEAD1",
  header: "#0F2E12",
  headerText: "#FFFFFF",
  imageUrl: null,
};

export const DEFAULT_DARK_PALETTE: SiteThemePalette = {
  page: "#0B170D",
  surface: "#132516",
  softSurface: "#102013",
  text: "#EAF4E2",
  muted: "#9EB98D",
  accent: "#3F7A2E",
  accentText: "#FFFFFF",
  border: "#28462D",
  header: "#0D1A0F",
  headerText: "#ECF6E5",
  imageUrl: null,
};

export const SITE_THEME_PRESETS: SiteThemeRecord[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    presetKey: "default",
    sourcePresetKey: null,
    lightSourceThemeId: "00000000-0000-4000-8000-000000000001",
    darkSourceThemeId: "00000000-0000-4000-8000-000000000001",
    name: "Default Botanical",
    description: "The current PSY E4 green palette and its connected dark mode.",
    isPreset: true,
    isActive: true,
    light: DEFAULT_LIGHT_PALETTE,
    dark: DEFAULT_DARK_PALETTE,
    createdAt: null,
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    presetKey: "grayscale",
    sourcePresetKey: null,
    lightSourceThemeId: "00000000-0000-4000-8000-000000000002",
    darkSourceThemeId: "00000000-0000-4000-8000-000000000002",
    name: "Soft Gray",
    description: "A calm grayscale and white palette with a balanced dark pairing.",
    isPreset: true,
    isActive: false,
    light: {
      page: "#F1F2F4",
      surface: "#FFFFFF",
      softSurface: "#F8F9FA",
      text: "#22252B",
      muted: "#636A75",
      accent: "#4B5563",
      accentText: "#FFFFFF",
      border: "#D8DCE2",
      header: "#272B33",
      headerText: "#FFFFFF",
      imageUrl: null,
    },
    dark: {
      page: "#111318",
      surface: "#1B1E25",
      softSurface: "#171A20",
      text: "#F1F3F6",
      muted: "#B0B6C1",
      accent: "#8295B3",
      accentText: "#111318",
      border: "#373C47",
      header: "#191C23",
      headerText: "#F1F3F6",
      imageUrl: null,
    },
    createdAt: null,
  },
  {
    id: "00000000-0000-4000-8000-000000000003",
    presetKey: "blue",
    sourcePresetKey: null,
    lightSourceThemeId: "00000000-0000-4000-8000-000000000003",
    darkSourceThemeId: "00000000-0000-4000-8000-000000000003",
    name: "Clear Blue",
    description: "A bright blue study palette paired with a deep navy dark mode.",
    isPreset: true,
    isActive: false,
    light: {
      page: "#EFF6FF",
      surface: "#FFFFFF",
      softSurface: "#F7FAFF",
      text: "#142B4A",
      muted: "#5D718F",
      accent: "#2463A9",
      accentText: "#FFFFFF",
      border: "#C6D8EF",
      header: "#163B67",
      headerText: "#FFFFFF",
      imageUrl: null,
    },
    dark: {
      page: "#0D1726",
      surface: "#14243A",
      softSurface: "#101F33",
      text: "#EAF2FF",
      muted: "#AFC2DD",
      accent: "#68A7F5",
      accentText: "#0D1726",
      border: "#2A4260",
      header: "#10233D",
      headerText: "#EAF2FF",
      imageUrl: null,
    },
    createdAt: null,
  },
];

export const DEFAULT_SITE_THEME = SITE_THEME_PRESETS[0];

export function isThemeHexColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
}

export type SiteThemeContrastIssue = {
  foreground: "text" | "muted" | "accentText" | "headerText";
  background: "page" | "surface" | "softSurface" | "accent" | "header";
  foregroundLabel: string;
  backgroundLabel: string;
  ratio: number;
};

type SiteThemePaletteColors = Pick<
  SiteThemePalette,
  | "page"
  | "surface"
  | "softSurface"
  | "text"
  | "muted"
  | "accent"
  | "accentText"
  | "header"
  | "headerText"
>;

const SITE_THEME_CONTRAST_PAIRS = [
  { foreground: "text", background: "page", foregroundLabel: "Primary text", backgroundLabel: "Page background" },
  { foreground: "text", background: "surface", foregroundLabel: "Primary text", backgroundLabel: "Card surface" },
  { foreground: "text", background: "softSurface", foregroundLabel: "Primary text", backgroundLabel: "Soft surface" },
  { foreground: "muted", background: "page", foregroundLabel: "Muted text", backgroundLabel: "Page background" },
  { foreground: "muted", background: "surface", foregroundLabel: "Muted text", backgroundLabel: "Card surface" },
  { foreground: "muted", background: "softSurface", foregroundLabel: "Muted text", backgroundLabel: "Soft surface" },
  { foreground: "accentText", background: "accent", foregroundLabel: "Accent button text", backgroundLabel: "Accent buttons" },
  { foreground: "headerText", background: "header", foregroundLabel: "Header text", backgroundLabel: "Header background" },
] as const;

function linearizeColorChannel(channel: number): number {
  const normalized = channel / 255;
  return normalized <= 0.04045
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hexColor: string): number {
  const red = linearizeColorChannel(Number.parseInt(hexColor.slice(1, 3), 16));
  const green = linearizeColorChannel(Number.parseInt(hexColor.slice(3, 5), 16));
  const blue = linearizeColorChannel(Number.parseInt(hexColor.slice(5, 7), 16));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function siteThemeContrastRatio(foreground: string, background: string): number {
  if (!isThemeHexColor(foreground) || !isThemeHexColor(background)) return 0;
  const [lighter, darker] = [
    relativeLuminance(foreground),
    relativeLuminance(background),
  ].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

function mixHexColors(color: string, target: string, amount: number): string {
  const channels = [1, 3, 5].map((offset) => {
    const start = Number.parseInt(color.slice(offset, offset + 2), 16);
    const end = Number.parseInt(target.slice(offset, offset + 2), 16);
    return Math.round(start + (end - start) * amount)
      .toString(16)
      .padStart(2, "0");
  });
  return `#${channels.join("")}`.toUpperCase();
}

export function siteThemeAccentForeground(palette: SiteThemePaletteColors): string {
  const backgrounds = [palette.page, palette.surface, palette.softSurface];
  const passesEverySurface = (color: string) =>
    backgrounds.every((background) => siteThemeContrastRatio(color, background) >= 4.5);

  if (passesEverySurface(palette.accent)) return palette.accent;

  let best: { amount: number; color: string } | null = null;
  for (const target of ["#000000", "#FFFFFF"]) {
    for (let step = 1; step <= 100; step += 1) {
      const amount = step / 100;
      const color = mixHexColors(palette.accent, target, amount);
      if (passesEverySurface(color)) {
        if (!best || amount < best.amount) best = { amount, color };
        break;
      }
    }
  }

  // The primary palette text is validated against the same three surfaces,
  // providing a safe fallback even for a custom palette with no usable accent tint.
  return best?.color ?? palette.text;
}

export function siteThemePaletteContrastIssues(
  palette: SiteThemePaletteColors,
): SiteThemeContrastIssue[] {
  return SITE_THEME_CONTRAST_PAIRS.flatMap((pair) => {
    const ratio = siteThemeContrastRatio(palette[pair.foreground], palette[pair.background]);
    return ratio >= 4.5
      ? []
      : [{ ...pair, ratio: Number(ratio.toFixed(2)) }];
  });
}

export function normalizeThemePalette(
  value: unknown,
  fallback: SiteThemePalette,
): SiteThemePalette {
  if (!value || typeof value !== "object") return fallback;
  const raw = value as Partial<Record<keyof SiteThemePalette, unknown>>;
  const imageUrl = typeof raw.imageUrl === "string" ? raw.imageUrl.trim() : "";
  return {
    page: isThemeHexColor(raw.page) ? raw.page : fallback.page,
    surface: isThemeHexColor(raw.surface) ? raw.surface : fallback.surface,
    softSurface: isThemeHexColor(raw.softSurface) ? raw.softSurface : fallback.softSurface,
    text: isThemeHexColor(raw.text) ? raw.text : fallback.text,
    muted: isThemeHexColor(raw.muted) ? raw.muted : fallback.muted,
    accent: isThemeHexColor(raw.accent) ? raw.accent : fallback.accent,
    accentText: isThemeHexColor(raw.accentText) ? raw.accentText : fallback.accentText,
    border: isThemeHexColor(raw.border) ? raw.border : fallback.border,
    header: isThemeHexColor(raw.header) ? raw.header : fallback.header,
    headerText: isThemeHexColor(raw.headerText) ? raw.headerText : fallback.headerText,
    imageUrl: isSafeThemeImageUrl(imageUrl) ? imageUrl : null,
  };
}

export function isSafeThemeImageUrl(value: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function themeImageCssValue(value: string | null): string {
  if (!value || !isSafeThemeImageUrl(value)) return "none";
  return `url(${JSON.stringify(new URL(value).href)})`;
}

export function siteThemeCssVariables(theme: SiteThemeRecord): CSSProperties {
  const variables: Record<string, string> = {};
  for (const mode of ["light", "dark"] as const) {
    const palette = theme[mode];
    for (const key of [
      "page",
      "surface",
      "softSurface",
      "text",
      "muted",
      "accent",
      "accentText",
      "border",
      "header",
      "headerText",
    ] as const) {
      const cssKey = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
      variables[`--pq-site-${cssKey}-${mode}`] = palette[key];
    }
    variables[`--pq-site-accent-foreground-${mode}`] = siteThemeAccentForeground(palette);
    variables[`--pq-site-image-${mode}`] = themeImageCssValue(palette.imageUrl);
  }
  return variables as CSSProperties;
}

export function siteThemeFromDatabaseRow(row: Record<string, unknown>): SiteThemeRecord {
  const presetKey = typeof row.preset_key === "string" ? row.preset_key : null;
  const fallbackPreset = SITE_THEME_PRESETS.find((preset) => preset.presetKey === presetKey);
  const fallback = fallbackPreset ?? DEFAULT_SITE_THEME;
  return {
    id: typeof row.id === "string" ? row.id : fallback.id,
    name: typeof row.name === "string" ? row.name : fallback.name,
    description: typeof row.description === "string" ? row.description : "",
    presetKey,
    sourcePresetKey:
      typeof row.source_preset_key === "string" ? row.source_preset_key : null,
    lightSourceThemeId:
      typeof row.light_source_theme_id === "string" ? row.light_source_theme_id : null,
    darkSourceThemeId:
      typeof row.dark_source_theme_id === "string" ? row.dark_source_theme_id : null,
    isPreset: row.is_preset === true,
    isActive: row.is_active === true,
    light: normalizeThemePalette(row.light_palette, fallback.light),
    dark: normalizeThemePalette(row.dark_palette, fallback.dark),
    createdAt: typeof row.created_at === "string" ? row.created_at : null,
  };
}

export function siteThemeDraftFromRecord(theme: SiteThemeRecord): SiteThemeDraft {
  return {
    name: theme.name,
    description: theme.description,
    sourcePresetKey: theme.sourcePresetKey,
    lightSourceThemeId: theme.lightSourceThemeId,
    darkSourceThemeId: theme.darkSourceThemeId,
    light: { ...theme.light },
    dark: { ...theme.dark },
  };
}
