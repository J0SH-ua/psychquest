"use client";

import React, { useMemo, useState, useSyncExternalStore, useTransition } from "react";
import {
  Check,
  Copy,
  Eye,
  Link2,
  Loader2,
  Palette,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  activateSiteTheme,
  copySiteTheme,
  deleteSiteThemes,
  saveSiteTheme,
  updateSiteThemeConnection,
} from "@/actions/site-themes";
import { dialog } from "@/components/ui/Dialog";
import { AnimatedSelect, type SelectOption } from "@/components/ui/AnimatedSelect";
import { AnimatedContentSwap } from "@/components/ui/MotionPrimitives";
import { invalidateRenderedRoutes } from "@/components/ui/NavigationFeedback";
import {
  DEFAULT_SITE_THEME,
  normalizeThemePalette,
  siteThemeDraftFromRecord,
  siteThemePaletteContrastIssues,
  applySiteThemeModeSource,
  type SiteThemeDraft,
  type SiteThemePalette,
  type SiteThemeRecord,
} from "@/lib/site-theme";
import {
  getPreviewActiveSiteThemeSnapshot,
  getPreviewPresetOverridesSnapshot,
  getPreviewSiteThemesSnapshot,
  setPreviewActiveSiteTheme,
  setPreviewPresetOverrides,
  setPreviewSiteThemes,
  subscribePreviewThemeStore,
} from "@/lib/site-theme-storage";
import { saveSiteThemeSchema } from "@/lib/validation/site-theme";

type PaletteKey = keyof SiteThemePalette;
type Mode = "light" | "dark";

function modeSourceOptions(
  sources: SiteThemeRecord[],
  targetMode: Mode,
): SelectOption[] {
  return [
    {
      value: "__current__",
      label: "Custom palette (unlink)",
      sublabel: `Keep this ${targetMode} palette without a linked source.`,
    },
    ...sources.flatMap((source) =>
      (["light", "dark"] as const).map((sourceMode) => ({
        value: `${source.id}::${sourceMode}`,
        label: `${source.name} · ${sourceMode}`,
        sublabel: `${source.isPreset ? "Built-in preset" : "Saved theme"} · ${sourceMode} palette${sourceMode === targetMode ? "" : ` → ${targetMode} mode`}`,
      })),
    ),
  ];
}

type ThemeModeDragState = {
  startX: number;
  startY: number;
  pointerX: number;
  pointerY: number;
  viewportWidth: number;
  viewportHeight: number;
  sourceColor: string;
  targetThemeId?: string;
  targetMode?: Mode;
};
type ThemeModeDragPayload = { sourceThemeId: string; sourceMode: Mode };

const PALETTE_FIELDS: { key: PaletteKey; label: string }[] = [
  { key: "page", label: "Page background" },
  { key: "surface", label: "Card / surface" },
  { key: "softSurface", label: "Soft surface" },
  { key: "text", label: "Primary text" },
  { key: "muted", label: "Muted text" },
  { key: "accent", label: "Accent / buttons" },
  { key: "accentText", label: "Accent text" },
  { key: "border", label: "Borders" },
  { key: "header", label: "Header / hero background" },
  { key: "headerText", label: "Header / hero text" },
];

function blankDraft(): SiteThemeDraft {
  return {
    name: "Untitled theme",
    description: "",
    sourcePresetKey: "default",
    lightSourceThemeId: DEFAULT_SITE_THEME.id,
    darkSourceThemeId: DEFAULT_SITE_THEME.id,
    lightSourceMode: "light",
    darkSourceMode: "dark",
    light: { ...DEFAULT_SITE_THEME.light },
    dark: { ...DEFAULT_SITE_THEME.dark },
  };
}

function ThemeSwatches({ theme }: { theme: SiteThemeRecord }) {
  return (
    <div className="flex gap-2" aria-label={`Light and dark color samples for ${theme.name}`}>
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className="flex items-center gap-1.5" title={`${mode} mode`}>
          <span className="text-[10px] font-semibold uppercase text-[#606F49]">{mode === "light" ? "L" : "D"}</span>
          {(["page", "surface", "accent", "text"] as const).map((key) => (
            <span
              key={key}
              className="h-4 w-4 rounded-full border border-black/10 shadow-sm"
              style={{ backgroundColor: theme[mode][key] }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

const THEME_MODE_DRAG_TYPE = "application/x-psy-e4-theme-mode";

function ThemeModePreview({ source, mode, sourceMode }: { source: SiteThemeRecord; mode: Mode; sourceMode: Mode }) {
  const palette = source[sourceMode];
  return (
    <div
      className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5"
      style={{ backgroundColor: palette.softSurface, color: palette.text }}
    >
      <div className="min-w-0">
        <p className="truncate text-xs font-bold" style={{ color: palette.text }}>
          {source.name}
        </p>
        <p className="mt-0.5 text-[10px]" style={{ color: palette.muted }}>
          {sourceMode === mode ? `${mode === "light" ? "Light" : "Dark"} palette` : `${sourceMode === "light" ? "Light" : "Dark"} palette → ${mode} mode`}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
        {(["page", "surface", "accent"] as const).map((key) => (
          <span
            key={key}
            className="h-5 w-5 rounded-full"
            style={{ backgroundColor: palette[key] }}
          />
        ))}
      </div>
    </div>
  );
}

function ThemePreview({ theme, mode }: { theme: SiteThemeRecord; mode: Mode }) {
  const palette = theme[mode];
  return (
    <div
      className="overflow-hidden rounded-2xl border shadow-sm"
      style={{
        backgroundColor: palette.page,
        color: palette.text,
        borderColor: palette.border,
      }}
    >
      <div
        className="relative flex min-h-20 items-end justify-between gap-3 overflow-hidden px-4 py-3"
        style={{
          backgroundColor: palette.header,
          color: palette.headerText,
        }}
      >
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75">PSY E4 · STUDY SPACE</p>
          <p className="mt-1 text-lg font-bold">A calmer way to learn</p>
        </div>
        <span className="rounded-full px-2.5 py-1 text-[10px] font-bold" style={{ backgroundColor: palette.accent, color: palette.accentText }}>
          {mode === "light" ? "Light mode" : "Dark mode"}
        </span>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-[1fr_auto]">
        <div className="rounded-xl border p-3" style={{ borderColor: palette.border, backgroundColor: palette.surface }}>
          <p className="text-sm font-bold">Psychology of learning</p>
          <p className="mt-1 text-xs leading-relaxed" style={{ color: palette.muted }}>
            Clear notes, thoughtful practice, and a focused study routine.
          </p>
        </div>
        <button type="button" className="min-h-10 rounded-xl px-4 text-xs font-bold" style={{ backgroundColor: palette.accent, color: palette.accentText }}>
          Continue studying
        </button>
      </div>
    </div>
  );
}

function recordFromDraft(
  id: string,
  draft: SiteThemeDraft,
  isActive: boolean,
): SiteThemeRecord {
  return {
    id,
    name: draft.name,
    description: draft.description,
    presetKey: null,
    sourcePresetKey: draft.sourcePresetKey,
    lightSourceThemeId: draft.lightSourceThemeId,
    darkSourceThemeId: draft.darkSourceThemeId,
    lightSourceMode: draft.lightSourceMode,
    darkSourceMode: draft.darkSourceMode,
    isPreset: false,
    isActive,
    light: { ...draft.light },
    dark: { ...draft.dark },
    createdAt: new Date().toISOString(),
  };
}

function normalizePreviewTheme(value: unknown): SiteThemeRecord | null {
  if (!value || typeof value !== "object") return null;
  const theme = value as Partial<SiteThemeRecord>;
  if (typeof theme.id !== "string" || typeof theme.name !== "string") return null;
  return {
    ...DEFAULT_SITE_THEME,
    ...theme,
    id: theme.id,
    name: theme.name,
    description: typeof theme.description === "string" ? theme.description : "",
    presetKey: typeof theme.presetKey === "string" ? theme.presetKey : null,
    sourcePresetKey: typeof theme.sourcePresetKey === "string" ? theme.sourcePresetKey : null,
    lightSourceThemeId: typeof theme.lightSourceThemeId === "string" ? theme.lightSourceThemeId : null,
    darkSourceThemeId: typeof theme.darkSourceThemeId === "string" ? theme.darkSourceThemeId : null,
    lightSourceMode: theme.lightSourceMode === "dark" ? "dark" : "light",
    darkSourceMode: theme.darkSourceMode === "light" ? "light" : "dark",
    isPreset: theme.isPreset === true,
    isActive: theme.isActive === true,
    light: normalizeThemePalette(theme.light, DEFAULT_SITE_THEME.light),
    dark: normalizeThemePalette(theme.dark, DEFAULT_SITE_THEME.dark),
    createdAt: typeof theme.createdAt === "string" ? theme.createdAt : null,
  };
}

function parsePreviewThemesSnapshot(snapshot: string): SiteThemeRecord[] {
  try {
    const value: unknown = JSON.parse(snapshot);
    if (!Array.isArray(value)) return [];
    return value
      .map(normalizePreviewTheme)
      .filter((theme): theme is SiteThemeRecord => Boolean(theme && !theme.isPreset));
  } catch {
    return [];
  }
}

function parsePreviewPresetOverridesSnapshot(snapshot: string): SiteThemeRecord[] {
  try {
    const value: unknown = JSON.parse(snapshot);
    if (!Array.isArray(value)) return [];
    return value
      .map(normalizePreviewTheme)
      .filter((theme): theme is SiteThemeRecord => Boolean(theme?.isPreset));
  } catch {
    return [];
  }
}

function parsePreviewActiveThemeSnapshot(snapshot: string): SiteThemeRecord | null {
  if (!snapshot) return null;
  try {
    return normalizePreviewTheme(JSON.parse(snapshot));
  } catch {
    return null;
  }
}

export function AdminSiteThemesClient({
  isPreviewMode,
  siteThemeConnectionsReady = true,
  activeTheme: serverActiveTheme,
  savedThemes: serverSavedThemes,
  presets: serverPresets,
}: {
  isPreviewMode: boolean;
  siteThemeConnectionsReady?: boolean;
  activeTheme: SiteThemeRecord;
  savedThemes: SiteThemeRecord[];
  presets: SiteThemeRecord[];
}) {
  const previewThemesSnapshot = useSyncExternalStore(
    subscribePreviewThemeStore,
    getPreviewSiteThemesSnapshot,
    () => "[]",
  );
  const previewActiveThemeSnapshot = useSyncExternalStore(
    subscribePreviewThemeStore,
    getPreviewActiveSiteThemeSnapshot,
    () => "",
  );
  const previewPresetOverridesSnapshot = useSyncExternalStore(
    subscribePreviewThemeStore,
    getPreviewPresetOverridesSnapshot,
    () => "[]",
  );
  const localPresetOverrides = useMemo(
    () => parsePreviewPresetOverridesSnapshot(previewPresetOverridesSnapshot),
    [previewPresetOverridesSnapshot],
  );
  const localSavedThemes = useMemo(
    () => parsePreviewThemesSnapshot(previewThemesSnapshot),
    [previewThemesSnapshot],
  );
  const localActiveTheme = useMemo(
    () => parsePreviewActiveThemeSnapshot(previewActiveThemeSnapshot),
    [previewActiveThemeSnapshot],
  );
  const [databaseSavedThemes, setDatabaseSavedThemes] = useState(serverSavedThemes);
  const [previousServerSavedThemes, setPreviousServerSavedThemes] = useState(serverSavedThemes);
  if (previousServerSavedThemes !== serverSavedThemes) {
    setPreviousServerSavedThemes(serverSavedThemes);
    setDatabaseSavedThemes(serverSavedThemes);
  }
  const [databasePresets, setDatabasePresets] = useState(serverPresets);
  const [previousServerPresets, setPreviousServerPresets] = useState(serverPresets);
  if (previousServerPresets !== serverPresets) {
    setPreviousServerPresets(serverPresets);
    setDatabasePresets(serverPresets);
  }
  const [databaseActiveTheme, setDatabaseActiveTheme] = useState(serverActiveTheme);
  const [previousServerActiveTheme, setPreviousServerActiveTheme] = useState(serverActiveTheme);
  if (previousServerActiveTheme !== serverActiveTheme) {
    setPreviousServerActiveTheme(serverActiveTheme);
    setDatabaseActiveTheme(serverActiveTheme);
  }
  const savedThemes = isPreviewMode ? localSavedThemes : databaseSavedThemes;
  const activeTheme = isPreviewMode ? localActiveTheme ?? serverActiveTheme : databaseActiveTheme;
  const presets = useMemo(() => {
    if (!isPreviewMode) return databasePresets;
    const overridesById = new Map(localPresetOverrides.map((theme) => [theme.id, theme]));
    return serverPresets.map((theme) => overridesById.get(theme.id) ?? theme);
  }, [databasePresets, isPreviewMode, localPresetOverrides, serverPresets]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [previewTheme, setPreviewTheme] = useState(serverActiveTheme);
  const [previewMode, setPreviewMode] = useState<Mode>("light");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<SiteThemeDraft>(blankDraft);
  const [status, setStatus] = useState<{ kind: "success" | "error" | "loading"; message: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const [activeConnectionDrag, setActiveConnectionDrag] = useState<ThemeModeDragState | null>(null);

  const sources = useMemo(() => [...presets, ...savedThemes], [presets, savedThemes]);
  const editingTheme = savedThemes.find((theme) => theme.id === editingId) ?? null;
  const selectedCount = selectedIds.filter((id) => savedThemes.some((theme) => theme.id === id)).length;

  function setField<K extends keyof SiteThemeDraft>(key: K, value: SiteThemeDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function setPaletteField(mode: Mode, key: keyof SiteThemePalette, value: string | null) {
    setDraft((current) => ({
      ...current,
      [mode]: { ...current[mode], [key]: value },
    }));
  }

  function updateThemeConnection(
    theme: SiteThemeRecord,
    mode: Mode,
    sourceThemeId: string | null,
    sourceMode: Mode = mode,
  ) {
    const sourceIdField = mode === "light" ? "lightSourceThemeId" : "darkSourceThemeId";
    const sourceModeField = mode === "light" ? "lightSourceMode" : "darkSourceMode";
    const source = sources.find((item) => item.id === sourceThemeId) ?? null;
    const draftBeforeChange = editingId === theme.id ? draft : null;
    const optimisticTheme = applySiteThemeModeSource(theme, mode, source, sourceMode);
    if (theme.isPreset) optimisticTheme.sourcePresetKey = theme.sourcePresetKey;

    if (editingId === theme.id) {
      setDraft((current) => ({
        ...current,
        [sourceIdField]: optimisticTheme[sourceIdField],
        [sourceModeField]: optimisticTheme[sourceModeField],
        sourcePresetKey: optimisticTheme.sourcePresetKey,
        [mode]: { ...optimisticTheme[mode] },
      }));
    }
    setStatus(null);

    if (isPreviewMode) {
      if (theme.isPreset) {
        setPreviewPresetOverrides(presets.map((item) =>
          item.id === optimisticTheme.id ? optimisticTheme : item,
        ));
      } else {
        setPreviewSiteThemes(savedThemes.map((item) =>
          item.id === optimisticTheme.id ? optimisticTheme : item,
        ));
      }
      if (activeTheme.id === optimisticTheme.id) {
        setPreviewActiveSiteTheme(optimisticTheme);
      }
      setPreviewTheme((current) => current.id === optimisticTheme.id ? optimisticTheme : current);
      setStatus({
        kind: "success",
        message: `${mode === "light" ? "Light" : "Dark"} mode now uses the ${source ? `${sourceMode} palette from ${source.name}` : "current custom palette"}. Saved in this preview.`,
      });
      return;
    }

    const replaceDatabaseTheme = (nextTheme: SiteThemeRecord) => {
      if (nextTheme.isPreset) {
        setDatabasePresets((current) =>
          current.map((item) => item.id === nextTheme.id ? nextTheme : item),
        );
      } else {
        setDatabaseSavedThemes((current) =>
          current.map((item) => item.id === nextTheme.id ? nextTheme : item),
        );
      }
      setDatabaseActiveTheme((current) => current.id === nextTheme.id ? nextTheme : current);
      setPreviewTheme((current) => current.id === nextTheme.id ? nextTheme : current);
    };

    replaceDatabaseTheme(optimisticTheme);
    setStatus({ kind: "loading", message: `Saving ${mode} mode connection for “${theme.name}”…` });
    startTransition(async () => {
      const result = await updateSiteThemeConnection({
        themeId: theme.id,
        mode,
        sourceThemeId,
        sourceMode,
      });
      if (!result.ok) {
        replaceDatabaseTheme(theme);
        if (draftBeforeChange) {
          setDraft((current) => ({
            ...current,
            [sourceIdField]: draftBeforeChange[sourceIdField],
            [sourceModeField]: draftBeforeChange[sourceModeField],
            sourcePresetKey: draftBeforeChange.sourcePresetKey,
            [mode]: { ...draftBeforeChange[mode] },
          }));
        }
        setStatus({ kind: "error", message: result.message });
        return;
      }
      replaceDatabaseTheme(result.data);
      setStatus({
        kind: "success",
        message: `${mode === "light" ? "Light" : "Dark"} mode connection saved for “${theme.name}”.`,
      });
      invalidateRenderedRoutes();
    });
  }

  function parseModeSourceSelection(sourceSelection: string, targetMode: Mode) {
    const [sourceId = "", requestedSourceMode] = sourceSelection.split("::");
    const sourceMode: Mode = requestedSourceMode === "dark" ? "dark" : requestedSourceMode === "light" ? "light" : targetMode;
    return {
      source: sources.find((theme) => theme.id === sourceId) ?? null,
      sourceMode,
    };
  }

  function selectedSourceFromSelection(mode: Mode, sourceSelection: string) {
    if (sourceSelection === "__current__") {
      return { source: null, sourceMode: mode };
    }
    return parseModeSourceSelection(sourceSelection, mode);
  }

  function selectModeSource(mode: Mode, sourceSelection: string) {
    const { source, sourceMode } = selectedSourceFromSelection(mode, sourceSelection);
    if (editingTheme) {
      updateThemeConnection(editingTheme, mode, source?.id ?? null, sourceMode);
      return;
    }

    setDraft((current) => {
      const draftTheme = recordFromDraft("draft-palette-pair", current, false);
      return siteThemeDraftFromRecord(
        applySiteThemeModeSource(draftTheme, mode, source, sourceMode),
      );
    });
  }

  function selectThemeModeSource(theme: SiteThemeRecord, mode: Mode, sourceSelection: string) {
    const { source, sourceMode } = selectedSourceFromSelection(mode, sourceSelection);
    updateThemeConnection(theme, mode, source?.id ?? null, sourceMode);
  }

  function startThemeModeDrag(
    event: React.DragEvent<HTMLSpanElement>,
    sourceMode: Mode,
    source: SiteThemeRecord,
  ) {
    const payload: ThemeModeDragPayload = { sourceThemeId: source.id, sourceMode };
    const serializedPayload = JSON.stringify(payload);
    event.dataTransfer.effectAllowed = "copy";
    event.dataTransfer.setData(THEME_MODE_DRAG_TYPE, serializedPayload);
    event.dataTransfer.setData("text/plain", serializedPayload);

    event.stopPropagation();
    const bounds = event.currentTarget.getBoundingClientRect();
    const startX = bounds.left + bounds.width / 2;
    const startY = bounds.top + bounds.height / 2;
    setActiveConnectionDrag({
      startX,
      startY,
      pointerX: event.clientX || startX,
      pointerY: event.clientY || startY,
      viewportWidth: document.documentElement.clientWidth,
      viewportHeight: document.documentElement.clientHeight,
      sourceColor: source[sourceMode].accent,
    });
  }

  function moveThemeModeDrag(event: React.DragEvent<HTMLSpanElement>) {
    if (event.clientX === 0 && event.clientY === 0) return;
    setActiveConnectionDrag((current) => current
      ? { ...current, pointerX: event.clientX, pointerY: event.clientY }
      : null);
  }

  function handleThemeModeDragOver(
    event: React.DragEvent<HTMLDivElement>,
    targetTheme: SiteThemeRecord,
    targetMode: Mode,
  ) {
    if (pending) {
      event.dataTransfer.dropEffect = "none";
      return;
    }
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    setActiveConnectionDrag((current) => {
      if (!current || (current.targetThemeId === targetTheme.id && current.targetMode === targetMode)) {
        return current;
      }
      return { ...current, targetThemeId: targetTheme.id, targetMode };
    });
  }

  function handleThemeModeDragLeave(event: React.DragEvent<HTMLDivElement>) {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    setActiveConnectionDrag((current) => current
      ? { ...current, targetThemeId: undefined, targetMode: undefined }
      : null);
  }

  function handleThemeModeDrop(
    event: React.DragEvent<HTMLDivElement>,
    owner: SiteThemeRecord,
    targetMode: Mode,
  ) {
    event.preventDefault();
    setActiveConnectionDrag(null);
    if (pending) return;

    const raw =
      event.dataTransfer.getData(THEME_MODE_DRAG_TYPE) ||
      event.dataTransfer.getData("text/plain");
    if (!raw) return;

    try {
      const payload: unknown = JSON.parse(raw);
      if (!payload || typeof payload !== "object") return;
      const { sourceMode, sourceThemeId } = payload as {
        sourceMode?: unknown;
        sourceThemeId?: unknown;
      };
      if ((sourceMode !== "light" && sourceMode !== "dark") || typeof sourceThemeId !== "string") return;
      if (!sources.some((source) => source.id === sourceThemeId)) return;
      updateThemeConnection(owner, targetMode, sourceThemeId, sourceMode);
    } catch {
      return;
    }
  }

  function startNewTheme() {
    setEditingId(null);
    setDraft(blankDraft());
    setStatus(null);
    document.getElementById("site-theme-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startEdit(theme: SiteThemeRecord) {
    if (theme.isPreset) return;
    setEditingId(theme.id);
    setDraft(siteThemeDraftFromRecord(theme));
    setStatus(null);
    document.getElementById("site-theme-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSave() {
    setStatus(null);
    if (!isPreviewMode && !siteThemeConnectionsReady) {
      setStatus({
        kind: "error",
        message: "Apply the pending site-theme migration before saving palette edits.",
      });
      return;
    }
    const pairedSource =
      draft.lightSourceThemeId &&
      draft.lightSourceThemeId === draft.darkSourceThemeId
        ? sources.find((theme) => theme.id === draft.lightSourceThemeId)
        : null;
    const sourcePresetKey = pairedSource?.presetKey ?? pairedSource?.sourcePresetKey ?? null;
    const input = saveSiteThemeSchema.safeParse({
      ...(editingId ? { id: editingId } : {}),
      ...draft,
      sourcePresetKey,
    });
    if (!input.success) {
      setStatus({ kind: "error", message: input.error.issues[0]?.message ?? "Check the theme fields and try again." });
      return;
    }

    startTransition(async () => {
      if (isPreviewMode) {
        const id = editingId ?? crypto.randomUUID();
        const exists = savedThemes.some((theme) => theme.id === id);
        const next = recordFromDraft(id, input.data, exists ? editingTheme?.isActive ?? false : false);
        const updated = exists
          ? savedThemes.map((theme) => (theme.id === id ? next : theme))
          : [next, ...savedThemes];
        setPreviewSiteThemes(updated);
        setPreviewTheme(next);
        if (next.isActive) setPreviewActiveSiteTheme(next);
        setStatus({ kind: "success", message: exists ? "Theme changes saved in this preview." : "Theme saved in this preview." });
        setEditingId(id);
        return;
      }

      const result = await saveSiteTheme(input.data);
      if (!result.ok) {
        setStatus({ kind: "error", message: result.message });
        return;
      }
      setDatabaseSavedThemes((current) => [result.data, ...current.filter((theme) => theme.id !== result.data.id)]);
      setPreviewTheme(result.data);
      if (result.data.isActive) setDatabaseActiveTheme(result.data);
      setEditingId(result.data.id);
      setStatus({ kind: "success", message: "Theme saved." });
      invalidateRenderedRoutes();
    });
  }

  async function handleCopy(preset: SiteThemeRecord) {
    setStatus(null);
    if (!isPreviewMode && !siteThemeConnectionsReady) {
      setStatus({
        kind: "error",
        message: "Apply the pending site-theme migration before copying a preset.",
      });
      return;
    }
    if (isPreviewMode) {
      const copied = recordFromDraft(crypto.randomUUID(), {
        name: `${preset.name} Copy`.slice(0, 60),
        description: preset.description,
        sourcePresetKey: preset.sourcePresetKey ?? preset.presetKey,
        lightSourceThemeId: preset.lightSourceThemeId,
        darkSourceThemeId: preset.darkSourceThemeId,
        lightSourceMode: preset.lightSourceMode,
        darkSourceMode: preset.darkSourceMode,
        light: { ...preset.light },
        dark: { ...preset.dark },
      }, false);
      const next = [copied, ...savedThemes];
      setPreviewSiteThemes(next);
      startEdit(copied);
      setStatus({ kind: "success", message: `${preset.name} copied. Customize the editable copy below.` });
      return;
    }

    startTransition(async () => {
      const result = await copySiteTheme({ presetId: preset.id });
      if (!result.ok) {
        setStatus({ kind: "error", message: result.message });
        return;
      }
      setDatabaseSavedThemes((current) => [result.data, ...current]);
      startEdit(result.data);
      setStatus({ kind: "success", message: `${preset.name} copied. Customize the editable copy below.` });
      invalidateRenderedRoutes();
    });
  }

  async function handleActivate(theme: SiteThemeRecord) {
    setStatus(null);
    startTransition(async () => {
      if (isPreviewMode) {
        setPreviewActiveSiteTheme(theme);
        const next = savedThemes.map((item) => ({ ...item, isActive: item.id === theme.id }));
        setPreviewSiteThemes(next);
        setPreviewTheme({ ...theme, isActive: true });
        setStatus({ kind: "success", message: `“${theme.name}” is now active in this preview.` });
        return;
      }
      const result = await activateSiteTheme({ themeId: theme.id });
      if (!result.ok) {
        setStatus({ kind: "error", message: result.message });
        return;
      }
      const next = savedThemes.map((item) => ({ ...item, isActive: item.id === theme.id }));
      const updated = { ...theme, isActive: true };
      setDatabaseSavedThemes(next);
      setDatabaseActiveTheme(updated);
      setPreviewTheme(updated);
      setStatus({ kind: "success", message: `“${theme.name}” is now active across the site.` });
      invalidateRenderedRoutes();
    });
  }

  async function handleDelete(ids: string[]) {
    const targets = savedThemes.filter((theme) => ids.includes(theme.id));
    if (targets.length === 0) return;
    const targetIds = targets.map((theme) => theme.id);
    const names = targets.slice(0, 3).map((theme) => `“${theme.name}”`).join(", ");
    const more = targets.length > 3 ? ` and ${targets.length - 3} more` : "";
    const ok = await dialog.confirm({
      title: targets.length === 1 ? "Delete Saved Theme?" : `Delete ${targets.length} Saved Themes?`,
      message: `${names}${more} will be permanently removed. This cannot be undone. Presets cannot be deleted.`,
      confirmLabel: targets.length === 1 ? "Delete Theme" : `Delete ${targets.length} Themes`,
      tone: "danger",
    });
    if (!ok) return;

    startTransition(async () => {
      if (isPreviewMode) {
        const next = savedThemes.filter((theme) => !targetIds.includes(theme.id));
        const activeRemoved = targets.some((theme) => theme.id === activeTheme.id);
        setPreviewSiteThemes(next);
        setSelectedIds((selected) => selected.filter((id) => !targetIds.includes(id)));
        if (activeRemoved) {
          setPreviewTheme(DEFAULT_SITE_THEME);
          setPreviewActiveSiteTheme(DEFAULT_SITE_THEME);
        }
        setStatus({ kind: "success", message: `${targets.length} saved theme${targets.length === 1 ? "" : "s"} deleted.` });
        return;
      }

      const result = await deleteSiteThemes({ themeIds: targetIds });
      if (!result.ok) {
        setStatus({ kind: "error", message: result.message });
        return;
      }
      const activeRemoved = targets.some((theme) => theme.id === activeTheme.id);
      const next = savedThemes.filter((theme) => !targetIds.includes(theme.id));
      setDatabaseSavedThemes(next);
      setSelectedIds((selected) => selected.filter((id) => !targetIds.includes(id)));
      if (activeRemoved) {
        setDatabaseActiveTheme(DEFAULT_SITE_THEME);
        setPreviewTheme(DEFAULT_SITE_THEME);
      }
      setStatus({ kind: "success", message: `${result.data.deleted} saved theme${result.data.deleted === 1 ? "" : "s"} deleted.` });
      invalidateRenderedRoutes();
    });
  }

  function toggleSelected(id: string) {
    setSelectedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleAllSaved() {
    setSelectedIds((current) => current.length === savedThemes.length ? [] : savedThemes.map((theme) => theme.id));
  }

  function renderPaletteEditor(mode: Mode) {
    const palette = draft[mode];
    const contrastIssues = siteThemePaletteContrastIssues(palette);
    const sourceId = mode === "light" ? draft.lightSourceThemeId : draft.darkSourceThemeId;
    const sourceMode = mode === "light" ? draft.lightSourceMode : draft.darkSourceMode;
    const sourceSelectId = `site-theme-palette-source-${mode}`;
    return (
      <section className="rounded-2xl border border-[#ddead1] bg-[#FAFDF8] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h4 className="text-sm font-bold text-[#0F2E12]">{mode === "light" ? "Light mode" : "Dark mode"}</h4>
            <p className="mt-1 text-xs text-[#606F49]">Choose a source theme and mode, then fine-tune every color.</p>
          </div>
          <div className="flex min-w-52 flex-col gap-1 text-[11px] font-semibold text-[#4b6043]">
            <label htmlFor={sourceSelectId}>Palette source</label>
            <AnimatedSelect
              id={sourceSelectId}
              ariaLabel={`Palette source for ${mode} mode`}
              value={sourceId ? `${sourceId}::${sourceMode}` : "__current__"}
              onChange={(sourceSelection) => selectModeSource(mode, sourceSelection)}
              options={modeSourceOptions(sources, mode)}
              placeholder={`Select a ${mode} palette source`}
              disabled={pending || !siteThemeConnectionsReady}
              size="sm"
              variant="subtle"
              searchableThreshold={8}
              className="w-full"
            />
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {PALETTE_FIELDS.map(({ key, label }) => (
            <label key={key} className="flex items-center justify-between gap-2 rounded-xl border border-[#e5ede0] bg-white px-3 py-2 text-xs">
              <span className="font-medium text-[#4b6043]">{label}</span>
              <span className="flex items-center gap-2">
                <input
                  type="color"
                  aria-label={`${mode} ${label}`}
                  value={/^#[0-9a-fA-F]{6}$/.test(palette[key]) ? palette[key] : "#ffffff"}
                  onChange={(event) => setPaletteField(mode, key, event.target.value.toUpperCase())}
                  className="h-8 w-9 cursor-pointer rounded-md border border-[#ddead1] bg-white p-0.5"
                />
                <code className="w-[4.5rem] text-right text-[10px] font-semibold text-[#606F49]">{palette[key]}</code>
              </span>
            </label>
          ))}
        </div>

        <div
          aria-live="polite"
          className={`mt-3 rounded-xl border px-3 py-2 text-xs leading-relaxed ${
            contrastIssues.length > 0
              ? "border-amber-200 bg-amber-50 text-amber-900"
              : "border-emerald-200 bg-emerald-50 text-emerald-900"
          }`}
        >
          {contrastIssues.length > 0 ? (
            <>
              <p className="font-semibold">Improve text contrast before saving this {mode} palette (WCAG AA: 4.5:1 minimum).</p>
              <ul className="mt-1 list-inside list-disc">
                {contrastIssues.map((issue) => (
                  <li key={`${issue.foreground}-${issue.background}`}>
                    {issue.foregroundLabel} on {issue.backgroundLabel}: {issue.ratio}:1
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>Text color combinations meet WCAG AA for this {mode} palette.</p>
          )}
        </div>

      </section>
    );
  }

  const pairedSource =
    draft.lightSourceThemeId &&
    draft.lightSourceThemeId === draft.darkSourceThemeId
      ? sources.find((theme) => theme.id === draft.lightSourceThemeId)
      : null;
  const pairedSources = pairedSource
    ? `${pairedSource.name} (light mode ← ${draft.lightSourceMode}, dark mode ← ${draft.darkSourceMode})`
    : null;
  const connectionDragPath = activeConnectionDrag
    ? (() => {
        const { startX, startY, pointerX, pointerY } = activeConnectionDrag;
        const direction = Math.sign(pointerX - startX) || 1;
        const bend = Math.max(36, Math.abs(pointerX - startX) * 0.4);
        return `M ${startX} ${startY} C ${startX + bend * direction} ${startY}, ${pointerX - bend * direction} ${pointerY}, ${pointerX} ${pointerY}`;
      })()
    : null;

  return (
    <div className="space-y-5">
      {activeConnectionDrag && connectionDragPath && (
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] h-full w-full"
          viewBox={`0 0 ${activeConnectionDrag.viewportWidth} ${activeConnectionDrag.viewportHeight}`}
          preserveAspectRatio="none"
        >
          <defs>
            <marker id="pq-theme-connection-arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" fill={activeConnectionDrag.sourceColor} />
            </marker>
          </defs>
          <path
            d={connectionDragPath}
            fill="none"
            stroke={activeConnectionDrag.sourceColor}
            strokeDasharray="8 5"
            strokeLinecap="round"
            strokeWidth="3"
            markerEnd="url(#pq-theme-connection-arrowhead)"
          />
          <circle cx={activeConnectionDrag.startX} cy={activeConnectionDrag.startY} r="5" fill={activeConnectionDrag.sourceColor} />
        </svg>
      )}
      <header data-sr="up" className="overflow-hidden rounded-3xl border border-[#ddead1] bg-white shadow-card">
        <div data-pq-page-header="" className="relative overflow-hidden bg-[#0F2E12] px-5 py-6 text-white sm:px-7">
          <div aria-hidden="true" className="pq-page-header-glow pointer-events-none absolute inset-0 opacity-70" style={{ backgroundImage: "radial-gradient(circle at 85% 10%, rgba(255,255,255,.16), transparent 38%)" }} />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white opacity-80">Appearance studio</p>
              <h2 className="mt-1 flex items-center gap-2 text-xl font-bold sm:text-2xl"><Palette className="h-5 w-5 text-white opacity-80" aria-hidden="true" /> Site themes</h2>
              <p className="mt-2 text-xs leading-relaxed text-white opacity-90 sm:text-sm">Build paired light and dark palettes, preview the result, then activate a saved theme for the whole site.</p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#A9C78B] shadow-[0_0_0_4px_rgba(169,199,139,.16)]" />
              Active: {activeTheme.name}
            </div>
          </div>
        </div>
        <div className="grid gap-4 p-4 sm:grid-cols-[1fr_auto] sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#606F49]">Active site appearance</p>
                <p className="mt-1 text-lg font-bold text-[#0F2E12]">{activeTheme.name}</p>
              </div>
              <button type="button" onClick={() => setPreviewTheme(activeTheme)} className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#c7ddb5] bg-[#F8FAF6] px-3 text-xs font-semibold text-[#0F2E12] hover:bg-[#EEF3E9]">
                <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Preview
              </button>
            </div>
            <p className="mt-1 text-xs text-[#606F49]">{activeTheme.description || "No description yet."}</p>
          </div>
          <div className="flex items-center gap-2 self-start rounded-xl border border-[#ddead1] bg-[#F8FAF6] p-1">
            {(["light", "dark"] as const).map((mode) => (
              <button key={mode} type="button" onClick={() => { setPreviewMode(mode); setPreviewTheme(activeTheme); }} aria-pressed={previewMode === mode} className={`min-h-8 rounded-lg px-3 text-xs font-semibold capitalize ${previewMode === mode ? "bg-[#245A1F] text-white shadow-sm" : "text-[#4b6043] hover:bg-white"}`}>{mode} sample</button>
            ))}
          </div>
          <div className="sm:col-span-2"><ThemePreview theme={previewTheme} mode={previewMode} /></div>
        </div>
      </header>

      {status && (
        <div
          role={status.kind === "error" ? "alert" : "status"}
          aria-live={status.kind === "error" ? "assertive" : "polite"}
          className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold ${
            status.kind === "error"
              ? "border-red-200 bg-red-50 text-red-800"
              : status.kind === "loading"
                ? "border-[#c7ddb5] bg-white text-[#245A1F]"
                : "border-[#b3cf99] bg-[#EEF3E9] text-[#0F2E12]"
          }`}
        >
          {status.kind === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : status.kind === "success" ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <X className="h-4 w-4" aria-hidden="true" />
          )}
          {status.message}
        </div>
      )}

      {isPreviewMode && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
          Preview mode: theme copies, palette edits, mode connections, and activation are saved in this browser only. Apply the included SQL migrations to store them in Supabase.
        </div>
      )}
      {!isPreviewMode && !siteThemeConnectionsReady && (
        <div role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
          Palette mode connections are unavailable because the database is missing the latest site-theme migration. Apply all pending SQL migrations to restore the pairing editor.
        </div>
      )}

      <section data-sr="up" className="rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#606F49]">Built-in starting points</p>
            <h3 className="mt-1 text-lg font-bold text-[#0F2E12]">Built-in presets</h3>
            <p className="mt-1 text-xs text-[#606F49]">Preset names and base colors stay protected. Adjust their light/dark source connections in the pairing map below, or copy a preset to edit its colors.</p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 xl:grid-cols-3">
          {presets.map((preset) => (
            <article key={preset.id} className="rounded-2xl border border-[#ddead1] bg-[#FCFDFB] p-4 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-news">
              <div className="flex items-start justify-between gap-3">
                <div><p className="font-bold text-[#0F2E12]">{preset.name}</p><p className="mt-1 min-h-8 text-[11px] leading-relaxed text-[#606F49]">{preset.description}</p></div>
                <span className="shrink-0 rounded-full border border-[#ddead1] bg-white px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-[#606F49]">{preset.id === activeTheme.id ? "Active preset" : "Preset · links editable"}</span>
              </div>
              <div className="mt-3"><ThemeSwatches theme={preset} /></div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => { setPreviewTheme(preset); setPreviewMode("light"); }} className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-xl border border-[#c7ddb5] bg-white px-3 text-xs font-semibold text-[#0F2E12] hover:bg-[#EEF3E9]"><Eye className="h-3.5 w-3.5" aria-hidden="true" /> Preview</button>
                {preset.id !== activeTheme.id && <button type="button" disabled={pending} onClick={() => void handleActivate(preset)} className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-xl border border-[#c7ddb5] bg-white px-3 text-xs font-semibold text-[#0F2E12] hover:bg-[#EEF3E9] disabled:opacity-50"><Check className="h-3.5 w-3.5" aria-hidden="true" /> Make active</button>}
                <button type="button" disabled={pending || (!isPreviewMode && !siteThemeConnectionsReady)} onClick={() => void handleCopy(preset)} className="inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-xl bg-[#245A1F] px-3 text-xs font-semibold text-white hover:bg-[#3F7A2E] disabled:opacity-60"><Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy &amp; customize</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section data-sr="up" className="rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#606F49]">Your designs</p><h3 className="mt-1 text-lg font-bold text-[#0F2E12]">Saved themes <span className="text-sm font-semibold text-[#606F49]">({savedThemes.length})</span></h3></div>
          <div className="flex flex-wrap items-center gap-2">
            {savedThemes.length > 0 && <button type="button" onClick={toggleAllSaved} className="min-h-9 rounded-xl border border-[#c7ddb5] bg-[#F8FAF6] px-3 text-xs font-semibold text-[#0F2E12] hover:bg-[#EEF3E9]">{selectedCount === savedThemes.length ? "Clear selection" : "Select all"}</button>}
            {selectedCount > 0 && <button type="button" disabled={pending} onClick={() => void handleDelete(selectedIds)} className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-red-700 px-3 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-50"><Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete selected ({selectedCount})</button>}
            <button type="button" onClick={startNewTheme} className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-[#245A1F] px-3.5 text-xs font-semibold text-white hover:bg-[#3F7A2E]"><Plus className="h-4 w-4" aria-hidden="true" /> New theme</button>
          </div>
        </div>
        {savedThemes.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-[#c7ddb5] bg-[#FAFDF8] px-4 py-9 text-center"><Sparkles className="mx-auto h-6 w-6 text-[#3F7A2E]" aria-hidden="true" /><p className="mt-2 text-sm font-bold text-[#0F2E12]">No saved themes yet</p><p className="mt-1 text-xs text-[#606F49]">Start from a preset or create a new paired palette.</p></div>
        ) : (
          <div className="mt-4 grid gap-3 xl:grid-cols-2">
            {savedThemes.map((theme) => (
              <article key={theme.id} className={`rounded-2xl border p-4 transition-all duration-200 hover:shadow-news ${theme.id === activeTheme.id ? "border-[#78a95e] bg-[#F8FBF5]" : "border-[#ddead1] bg-white"}`}>
                <div className="flex items-start gap-3">
                  <input type="checkbox" checked={selectedIds.includes(theme.id)} onChange={() => toggleSelected(theme.id)} aria-label={`Select ${theme.name} for bulk deletion`} className="mt-1 h-4 w-4 rounded accent-[#245A1F]" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2"><h4 className="font-bold text-[#0F2E12]">{theme.name}</h4>{theme.id === activeTheme.id && <span className="rounded-full bg-[#E6F0DF] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#245A1F]">Active</span>}</div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#606F49]">{theme.description || "Custom paired palette"}</p>
                    <div className="mt-3"><ThemeSwatches theme={theme} /></div>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 pl-7">
                  <button type="button" onClick={() => { setPreviewTheme(theme); setPreviewMode("light"); }} className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#c7ddb5] bg-white px-2.5 text-[11px] font-semibold text-[#0F2E12] hover:bg-[#EEF3E9]"><Eye className="h-3.5 w-3.5" aria-hidden="true" /> Preview</button>
                  <button type="button" onClick={() => startEdit(theme)} className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#c7ddb5] bg-white px-2.5 text-[11px] font-semibold text-[#0F2E12] hover:bg-[#EEF3E9]"><Palette className="h-3.5 w-3.5" aria-hidden="true" /> Edit</button>
                  {theme.id !== activeTheme.id && <button type="button" disabled={pending} onClick={() => void handleActivate(theme)} className="inline-flex min-h-8 items-center gap-1 rounded-lg bg-[#245A1F] px-2.5 text-[11px] font-semibold text-white hover:bg-[#3F7A2E] disabled:opacity-50"><Check className="h-3.5 w-3.5" aria-hidden="true" /> Make active</button>}
                  <button type="button" disabled={pending} onClick={() => void handleDelete([theme.id])} aria-label={`Delete ${theme.name}`} className="ml-auto inline-flex min-h-8 items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 text-[11px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"><Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="site-theme-editor" data-sr="up" className="scroll-mt-24 rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#606F49]">Theme builder</p><h3 className="mt-1 text-lg font-bold text-[#0F2E12]">{editingId ? `Edit ${editingTheme?.name ?? "saved theme"}` : "Create a paired theme"}</h3><p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#606F49]">Presets are never edited in place. This editor saves a separate copy and keeps the selected light/dark palette connection with it. {editingId ? "Source links auto-save; palette colors still require Save." : "For a new theme, both source links and color choices save when you create it."}</p></div>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setDraft(blankDraft()); setStatus(null); }} className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#c7ddb5] bg-white px-2.5 text-xs font-semibold text-[#4b6043] hover:bg-[#EEF3E9]"><X className="h-3.5 w-3.5" aria-hidden="true" /> Close editor</button>}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold text-[#4b6043]">Theme name
            <input maxLength={60} value={draft.name} onChange={(event) => setField("name", event.target.value)} className="mt-1.5 min-h-10 w-full rounded-xl border border-[#c7ddb5] bg-white px-3 text-sm text-[#0F2E12]" />
          </label>
          <label className="text-xs font-semibold text-[#4b6043]">Description
            <input maxLength={180} value={draft.description} onChange={(event) => setField("description", event.target.value)} className="mt-1.5 min-h-10 w-full rounded-xl border border-[#c7ddb5] bg-white px-3 text-sm text-[#0F2E12]" />
          </label>
        </div>

        <div className="mt-5 rounded-2xl border border-[#c7ddb5] bg-[#F8FAF6] p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: draft.light.page,
                borderColor: draft.light.border,
                color: draft.light.text,
              }}
            >
              <span
                className="h-3 w-3 rounded-full border"
                style={{ backgroundColor: draft.light.accent, borderColor: draft.light.border }}
              />
              Light mode
              <span className="text-[10px] font-normal" style={{ color: draft.light.muted }}>
                {sources.find((source) => source.id === draft.lightSourceThemeId)?.name ?? "Custom"}
              </span>
            </div>
            <div aria-hidden="true" className="flex min-w-20 flex-1 items-center">
              <span className="h-px flex-1" style={{ backgroundColor: draft.light.accent }} />
              <Link2 className="mx-1 h-4 w-4 shrink-0" style={{ color: draft.dark.accent }} />
              <span className="h-px flex-1" style={{ backgroundColor: draft.dark.accent }} />
            </div>
            <div
              className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: draft.dark.page,
                borderColor: draft.dark.border,
                color: draft.dark.text,
              }}
            >
              <span
                className="h-3 w-3 rounded-full border"
                style={{ backgroundColor: draft.dark.accent, borderColor: draft.dark.border }}
              />
              Dark mode
              <span className="text-[10px] font-normal" style={{ color: draft.dark.muted }}>
                {sources.find((source) => source.id === draft.darkSourceThemeId)?.name ?? "Custom"}
              </span>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#606F49]">{pairedSources ? <><Link2 className="h-3.5 w-3.5 text-[#3F7A2E]" aria-hidden="true" /> Both modes use <strong className="text-[#245A1F]">{pairedSources}</strong>. Change either source or source mode below.</> : <><Link2 className="h-3.5 w-3.5 text-[#3F7A2E]" aria-hidden="true" /> Mixed pairing: the light and dark modes use separate sources. Select “This theme’s current palette” to unlink a mode, or choose one source for both.</>}</p>
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          {renderPaletteEditor("light")}
          {renderPaletteEditor("dark")}
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)]">
          <div className="rounded-2xl border border-[#ddead1] bg-[#FCFDFB] p-4">
            <div className="flex items-center justify-between gap-3"><div><h4 className="text-sm font-bold text-[#0F2E12]">Live preview</h4><p className="mt-0.5 text-[11px] text-[#606F49]">Sample content updates as you change the paired palettes.</p></div><div className="flex rounded-xl border border-[#ddead1] bg-white p-1">{(["light", "dark"] as const).map((mode) => <button key={mode} type="button" onClick={() => setPreviewMode(mode)} aria-pressed={previewMode === mode} className={`rounded-lg px-2.5 py-1.5 text-[10px] font-semibold capitalize ${previewMode === mode ? "bg-[#245A1F] text-white" : "text-[#4b6043]"}`}>{mode}</button>)}</div></div>
            <div className="mt-3"><ThemePreview theme={recordFromDraft(editingId ?? "draft-preview", draft, false)} mode={previewMode} /></div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-4">
            <div><h4 className="text-sm font-bold text-[#0F2E12]">Ready to save your theme?</h4><p className="mt-1 text-xs leading-relaxed text-[#606F49]">Save changes here, then use “Make active” on the saved theme card when you want to apply it site-wide.</p></div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" disabled={pending || (!isPreviewMode && !siteThemeConnectionsReady)} onClick={() => void handleSave()} className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#245A1F] px-3 text-xs font-bold text-white hover:bg-[#3F7A2E] disabled:cursor-wait disabled:opacity-60">{pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}{editingId ? "Save changes" : "Save theme"}</button>
            </div>
          </div>
        </div>
      </section>

      <section
        hidden={!siteThemeConnectionsReady}
        aria-labelledby="theme-mode-connections-title"
        className="space-y-5 py-5"
      >
        <header className="space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#606F49]">Pairing map</p>
          <h3 id="theme-mode-connections-title" className="text-lg font-bold text-[#0F2E12]">
            Light and Dark mode connections
          </h3>
          <p className="max-w-3xl text-xs leading-relaxed text-[#606F49]">
            Light modes are on the left and dark modes on the right. Drag any connector dot onto any mode card to connect that side to the selected source theme and mode. Presets and saved themes are both editable here; connections save automatically and the colored line updates immediately. The dropdowns are the keyboard/touch alternative.
          </p>
        </header>

        <div className="hidden grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] items-center gap-4 border-b border-[#ddead1] pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#606F49] md:grid">
          <span>Light modes</span>
          <span aria-hidden="true" />
          <span>Dark modes</span>
        </div>

        <div className="divide-y divide-[#e5ede0]">
          {sources.map((theme) => {
            const lightSource = sources.find((source) => source.id === theme.lightSourceThemeId) ?? theme;
            const darkSource = sources.find((source) => source.id === theme.darkSourceThemeId) ?? theme;
            const lightSourceMode = theme.lightSourceMode;
            const darkSourceMode = theme.darkSourceMode;
            const lightSourcePalette = lightSource[lightSourceMode];
            const darkSourcePalette = darkSource[darkSourceMode];
            const lightConnectionColor = lightSourcePalette.accent;
            const darkConnectionColor = darkSourcePalette.accent;
            const connectionGradient = `linear-gradient(90deg, ${lightConnectionColor}, ${darkConnectionColor})`;
            const lightSourceSelectId = `site-theme-${theme.id}-light-connection`;
            const darkSourceSelectId = `site-theme-${theme.id}-dark-connection`;
            const lightSourceOptions = modeSourceOptions(sources, "light");
            const darkSourceOptions = modeSourceOptions(sources, "dark");
            const dragTargetClass = (targetMode: Mode) => {
              const isDropTarget =
                activeConnectionDrag?.targetThemeId === theme.id &&
                activeConnectionDrag.targetMode === targetMode;
              return `relative rounded-xl outline-none transition-colors focus-within:ring-2 focus-within:ring-[#3F7A2E] ${
                isDropTarget ? "bg-[#E6F0DF] ring-2 ring-[#3F7A2E]" : "hover:bg-[#EEF3E9]"
              }`;
            };

            return (
              <article key={theme.id} className="py-5">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-bold text-[#0F2E12]">{theme.name}</h4>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-[#606F49]">
                    {theme.isPreset ? "Preset · connections auto-save" : "Saved · connections auto-save"}
                  </span>
                </div>
                <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] md:items-center md:gap-4">
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#606F49]">
                      Light mode
                    </div>
                    <div
                      data-theme-mode-target="true"
                      data-theme-theme-id={theme.id}
                      data-theme-mode="light"
                      onDragOver={(event) => handleThemeModeDragOver(event, theme, "light")}
                      onDragLeave={handleThemeModeDragLeave}
                      onDrop={(event) => handleThemeModeDrop(event, theme, "light")}
                      className={dragTargetClass("light")}
                    >
                      <ThemeModePreview source={lightSource} mode="light" sourceMode={lightSourceMode} />
                      <span
                        aria-hidden="true"
                        draggable
                        title="Drag this connector to another mode card"
                        onDragStart={(event) => startThemeModeDrag(event, lightSourceMode, lightSource)}
                        onDrag={(event) => moveThemeModeDrag(event)}
                        onDragEnd={() => setActiveConnectionDrag(null)}
                        style={{ backgroundColor: lightSourcePalette.accent }}
                        className="absolute right-0 top-1/2 z-10 grid h-5 w-5 translate-x-1/2 -translate-y-1/2 cursor-grab touch-none place-items-center rounded-full border-2 border-white shadow-sm active:cursor-grabbing"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </span>
                    </div>
                    <div className="block">
                      <label htmlFor={lightSourceSelectId} className="sr-only">
                        Light mode source for {theme.name}
                      </label>
                      <AnimatedSelect
                        id={lightSourceSelectId}
                        ariaLabel={`Light mode source for ${theme.name}`}
                        value={theme.lightSourceThemeId ? `${theme.lightSourceThemeId}::${theme.lightSourceMode}` : "__current__"}
                        disabled={pending}
                        onChange={(sourceSelection) => selectThemeModeSource(theme, "light", sourceSelection)}
                        options={lightSourceOptions}
                        placeholder="Select a light-mode palette source"
                        size="sm"
                        variant="subtle"
                        searchableThreshold={8}
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div
                    role="img"
                    aria-label={`${lightSource.name} ${lightSourceMode} palette connected to ${darkSource.name} ${darkSourceMode} palette`}
                    className="flex flex-col items-center justify-center gap-1 py-1 md:flex-row md:gap-0"
                  >
                    <span
                      aria-hidden="true"
                      className="h-3 w-[3px] rounded-full md:hidden"
                      style={{ backgroundColor: lightConnectionColor }}
                    />
                    <span
                      aria-hidden="true"
                      className="hidden h-[3px] flex-1 rounded-full md:block"
                      style={{ backgroundImage: connectionGradient }}
                    />
                    <span
                      aria-hidden="true"
                      className="mx-1 flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white shadow-sm"
                      style={{
                        borderColor: lightConnectionColor,
                        color: darkConnectionColor,
                        boxShadow: `0 0 0 3px color-mix(in srgb, ${lightConnectionColor} 16%, transparent)`,
                      }}
                    >
                      <Link2 className="h-3.5 w-3.5 rotate-90 md:rotate-0" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-[3px] rounded-full md:hidden"
                      style={{ backgroundColor: darkConnectionColor }}
                    />
                    <span
                      aria-hidden="true"
                      className="hidden h-[3px] flex-1 rounded-full md:block"
                      style={{ backgroundImage: connectionGradient }}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#606F49]">
                      Dark mode
                    </div>
                    <div
                      data-theme-mode-target="true"
                      data-theme-theme-id={theme.id}
                      data-theme-mode="dark"
                      onDragOver={(event) => handleThemeModeDragOver(event, theme, "dark")}
                      onDragLeave={handleThemeModeDragLeave}
                      onDrop={(event) => handleThemeModeDrop(event, theme, "dark")}
                      className={dragTargetClass("dark")}
                    >
                      <ThemeModePreview source={darkSource} mode="dark" sourceMode={darkSourceMode} />
                      <span
                        aria-hidden="true"
                        draggable
                        title="Drag this connector to another mode card"
                        onDragStart={(event) => startThemeModeDrag(event, darkSourceMode, darkSource)}
                        onDrag={(event) => moveThemeModeDrag(event)}
                        onDragEnd={() => setActiveConnectionDrag(null)}
                        style={{ backgroundColor: darkSourcePalette.accent }}
                        className="absolute left-0 top-1/2 z-10 grid h-5 w-5 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none place-items-center rounded-full border-2 border-white shadow-sm active:cursor-grabbing"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </span>
                    </div>
                    <div className="block">
                      <label htmlFor={darkSourceSelectId} className="sr-only">
                        Dark mode source for {theme.name}
                      </label>
                      <AnimatedSelect
                        id={darkSourceSelectId}
                        ariaLabel={`Dark mode source for ${theme.name}`}
                        value={theme.darkSourceThemeId ? `${theme.darkSourceThemeId}::${theme.darkSourceMode}` : "__current__"}
                        disabled={pending}
                        onChange={(sourceSelection) => selectThemeModeSource(theme, "dark", sourceSelection)}
                        options={darkSourceOptions}
                        placeholder="Select a dark-mode palette source"
                        size="sm"
                        variant="subtle"
                        searchableThreshold={8}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <AnimatedContentSwap swapKey={`${previewTheme.id}:${previewMode}`} direction="fade">
        <div className="sr-only" aria-live="polite">Previewing {previewTheme.name} in {previewMode} mode.</div>
      </AnimatedContentSwap>
    </div>
  );
}
