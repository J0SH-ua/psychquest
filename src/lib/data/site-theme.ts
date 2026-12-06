import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  DEFAULT_SITE_THEME,
  SITE_THEME_PRESETS,
  siteThemeFromDatabaseRow,
  type SiteThemeRecord,
} from "@/lib/site-theme";
import { IS_SUPABASE_CONFIGURED } from "@/lib/env";

const SITE_THEME_COLUMNS =
  "id, name, description, preset_key, source_preset_key, light_source_theme_id, dark_source_theme_id, light_source_mode, dark_source_mode, is_preset, is_active, light_palette, dark_palette, created_at";

export async function getActiveSiteTheme(): Promise<SiteThemeRecord> {
  "use cache";
  cacheLife("hours");
  cacheTag("site-theme");

  if (!IS_SUPABASE_CONFIGURED) return DEFAULT_SITE_THEME;
  try {
    const { data } = await createAdminClient()
      .from("site_themes")
      .select(SITE_THEME_COLUMNS)
      .eq("is_active", true)
      .maybeSingle();
    return data
      ? siteThemeFromDatabaseRow(data as Record<string, unknown>)
      : DEFAULT_SITE_THEME;
  } catch {
    return DEFAULT_SITE_THEME;
  }
}

/** Built-in presets plus themes persisted by admins for user-level selection. */
export async function getSelectableSiteThemes(): Promise<SiteThemeRecord[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("site-theme");

  if (!IS_SUPABASE_CONFIGURED || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return SITE_THEME_PRESETS;
  }

  try {
    const { data, error } = await createAdminClient()
      .from("site_themes")
      .select(SITE_THEME_COLUMNS)
      .order("is_preset", { ascending: false })
      .order("name", { ascending: true });
    if (error) throw error;

    const themes = (data ?? []).map((row) =>
      siteThemeFromDatabaseRow(row as Record<string, unknown>),
    );
    return themes.length > 0 ? themes : SITE_THEME_PRESETS;
  } catch {
    return SITE_THEME_PRESETS;
  }
}
