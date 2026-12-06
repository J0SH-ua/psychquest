import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { DEFAULT_SITE_THEME, siteThemeFromDatabaseRow, type SiteThemeRecord } from "@/lib/site-theme";
import { IS_SUPABASE_CONFIGURED } from "@/lib/env";

export async function getActiveSiteTheme(): Promise<SiteThemeRecord> {
  "use cache";
  cacheLife("hours");
  cacheTag("site-theme");

  if (!IS_SUPABASE_CONFIGURED) return DEFAULT_SITE_THEME;
  try {
    const { data } = await createAdminClient()
      .from("site_themes")
      .select("id, name, description, preset_key, source_preset_key, light_source_theme_id, dark_source_theme_id, is_preset, is_active, light_palette, dark_palette, created_at")
      .eq("is_active", true)
      .maybeSingle();
    return data
      ? siteThemeFromDatabaseRow(data as Record<string, unknown>)
      : DEFAULT_SITE_THEME;
  } catch {
    return DEFAULT_SITE_THEME;
  }
}
