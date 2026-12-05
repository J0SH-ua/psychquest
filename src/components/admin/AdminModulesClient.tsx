"use client";

import React, {
  useMemo,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  Copy,
  Eye,
  Info,
  Loader2,
  Pencil,
  Search,
  Trash2,
  Upload,
  Wand2,
} from "lucide-react";
import { duplicateModule, setStatus, trashModule } from "@/actions/modules";
import { AdminWorkspaceTabs } from "@/components/admin/AdminWorkspaceTabs";
import { ModuleUploadWizard } from "@/components/admin/ModuleUploadWizard";
import {
  AnimatedContentSwap,
  CountUp,
  GlidingTabs,
} from "@/components/ui/MotionPrimitives";
import { clearWorking, notifyWorking } from "@/components/ui/NavigationFeedback";
import { convertExistingOriginalToWebFormat } from "@/lib/content/convert-to-web";
import { normalizeTerm } from "@/lib/content/normalize";
import { loadUploadedOriginalFormatRecordAsync } from "@/lib/content/original-format";
import type {
  AdminModuleCardItem,
  AdminWorkspacePayload,
} from "@/lib/data/admin-loader";
import {
  deletePreviewUploadedModule,
  getPreviewUploadedModules,
  updatePreviewUploadedModuleContent,
  updatePreviewUploadedModuleStatus,
} from "@/lib/preview-store";

const noopSub = () => () => {};
function useHydrated() {
  return useSyncExternalStore(
    noopSub,
    () => true,
    () => false,
  );
}

export function AdminModulesClient({
  data,
  showOverviewStats = false,
}: {
  data: AdminWorkspacePayload;
  showOverviewStats?: boolean;
}) {
  const hydrated = useHydrated();
  const router = useRouter();
  const [modules, setModules] = useState<AdminModuleCardItem[]>(data.modules);
  const [uploadedTick, setUploadedTick] = useState(0);
  const [showUploader, setShowUploader] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">(
    "all",
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [convertingId, setConvertingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const uploadedIdSet = useMemo(() => {
    void uploadedTick;
    if (!data.isPreviewMode || !hydrated) return new Set<string>();
    return new Set(getPreviewUploadedModules().map((u) => u.id));
  }, [data.isPreviewMode, hydrated, uploadedTick]);

  async function handleConvertModuleToWeb(mod: AdminModuleCardItem) {
    setErrorMsg(null);
    setNoticeMsg(null);
    setConvertingId(mod.id);
    notifyWorking(`Converting "${mod.title}" to Website Format…`);
    try {
      const orig =
        (await loadUploadedOriginalFormatRecordAsync(mod.id)) ??
        (await loadUploadedOriginalFormatRecordAsync(mod.slug)) ??
        getPreviewUploadedModules().find((u) => u.id === mod.id)?.originalFormat ??
        null;
      if (!orig) {
        setErrorMsg("No original uploaded file found for this module.");
        return;
      }
      const res = await convertExistingOriginalToWebFormat({
        moduleId: mod.id,
        currentTitle: mod.title,
        originalFormat: orig,
      });
      const mappedSections = res.sections.map((s, idx) => ({
        id: s.id ?? crypto.randomUUID(),
        position: idx,
        title: s.title,
        content: s.content,
        content_text: s.content_text,
      }));
      const mappedTerms = res.terms.map((t, idx) => ({
        id: `${mod.id}-term-${idx}`,
        section_id: mappedSections[0]?.id ?? "",
        term: t.term,
        normalized: normalizeTerm(t.term),
        definition: null,
        sentence: t.sentence,
      }));
      updatePreviewUploadedModuleContent(mod.id, {
        doc: res.doc,
        sections: mappedSections,
        terms: mappedTerms,
      });
      setUploadedTick((t) => t + 1);
      setNoticeMsg(
        `Converted "${mod.title}" into ${mappedSections.length} Website Format section${mappedSections.length === 1 ? "" : "s"} & ${mappedTerms.length} key term${mappedTerms.length === 1 ? "" : "s"}.`,
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not convert module to Website Format.",
      );
    } finally {
      setConvertingId(null);
      clearWorking();
    }
  }

  const previewUploadedCards = useMemo<AdminModuleCardItem[]>(() => {
    void uploadedTick;
    if (!data.isPreviewMode || !hydrated) return [];
    return getPreviewUploadedModules().map((u) => ({
      id: u.id,
      slug: u.slug,
      title: u.title,
      subject: u.subjectName,
      status: u.status,
      sectionCount: u.sections.length,
      autoQuizItemCount: u.terms.length * 3,
      updated_at: u.created_at,
      editingBy: null,
    }));
  }, [data.isPreviewMode, hydrated, uploadedTick]);

  const allModules = useMemo(() => {
    const uploadedIds = new Set(previewUploadedCards.map((u) => u.id));
    return [
      ...previewUploadedCards,
      ...modules.filter((m) => !uploadedIds.has(m.id)),
    ];
  }, [modules, previewUploadedCards]);

  const filteredModules = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allModules.filter((m) => {
      if (statusFilter !== "all" && m.status !== statusFilter) return false;
      if (q) {
        const hay = `${m.title} ${m.subject ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allModules, search, statusFilter]);

  function handleToggleStatus(mod: AdminModuleCardItem) {
    const nextStatus = mod.status === "published" ? "draft" : "published";
    setErrorMsg(null);
    setBusyId(mod.id);

    startTransition(async () => {
      if (data.isPreviewMode) {
        updatePreviewUploadedModuleStatus(mod.id, nextStatus);
        setUploadedTick((t) => t + 1);
        setModules((prev) =>
          prev.map((m) => (m.id === mod.id ? { ...m, status: nextStatus } : m)),
        );
        setBusyId(null);
        return;
      }

      const res = await setStatus({ moduleId: mod.id, status: nextStatus });
      setBusyId(null);
      if (!res.ok) {
        setErrorMsg(res.message);
        return;
      }
      setModules((prev) =>
        prev.map((m) => (m.id === mod.id ? { ...m, status: nextStatus } : m)),
      );
      router.refresh();
    });
  }

  function handleTrash(mod: AdminModuleCardItem) {
    setErrorMsg(null);
    setBusyId(mod.id);

    startTransition(async () => {
      if (data.isPreviewMode) {
        deletePreviewUploadedModule(mod.id);
        setUploadedTick((t) => t + 1);
        setModules((prev) => prev.filter((m) => m.id !== mod.id));
        setBusyId(null);
        return;
      }

      const res = await trashModule(mod.id);
      setBusyId(null);
      if (!res.ok) {
        setErrorMsg(res.message);
        return;
      }
      setModules((prev) => prev.filter((m) => m.id !== mod.id));
      router.refresh();
    });
  }

  function handleDuplicate(mod: AdminModuleCardItem) {
    if (data.isPreviewMode) {
      const cloneId = crypto.randomUUID();
      setModules((prev) => [
        {
          ...mod,
          id: cloneId,
          slug: `${mod.slug}-copy`,
          title: `${mod.title} (copy)`,
          status: "draft",
        },
        ...prev,
      ]);
      return;
    }

    setErrorMsg(null);
    setBusyId(mod.id);
    startTransition(async () => {
      const res = await duplicateModule(mod.id);
      setBusyId(null);
      if (!res.ok) {
        setErrorMsg(res.message);
        return;
      }
      router.push(`/admin/modules/${res.data.id}/edit`);
    });
  }

  const publishedCount = allModules.filter(
    (m) => m.status === "published",
  ).length;
  const draftCount = allModules.filter((m) => m.status === "draft").length;

  return (
    <div className="space-y-4">
      <AdminWorkspaceTabs onOpenUpload={() => setShowUploader((v) => !v)} />

      {/* SMOOTH COLLAPSIBLE INLINE UPLOAD MODULE DRAWER */}
      <div
        data-open={showUploader ? "true" : "false"}
        className="pq-collapse-grid"
      >
        <div className="pq-collapse-inner">
          <div className="pb-2">
            <ModuleUploadWizard
              isPreviewMode={data.isPreviewMode}
              onClose={() => setShowUploader(false)}
              onUploaded={() => {
                setUploadedTick((t) => t + 1);
                setShowUploader(false);
              }}
            />
          </div>
        </div>
      </div>

      {/* OVERVIEW METRICS BAR (when on /admin) */}
      {showOverviewStats && (
        <div data-sr="up" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Published", value: publishedCount },
            { label: "Drafts", value: draftCount },
            { label: "Students & Staff", value: data.overview.users },
            {
              label: "Attempts this week",
              value: data.overview.attemptsThisWeek,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#ddead1] bg-white p-4 shadow-news"
            >
              <CountUp
                value={stat.value}
                className="text-xl font-bold text-[#0F2E12] sm:text-2xl"
              />
              <p className="mt-0.5 text-xs font-medium text-[#606F49]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* PUBLISHING NOTICE CALLOUT */}
      <div
        data-sr="up"
        className="flex items-start gap-2.5 rounded-2xl border border-[#b3cf99] bg-[#E6F0DF] px-4 py-3.5 text-xs leading-relaxed text-[#0F2E12] sm:text-sm"
      >
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[#245A1F]"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span>
          {data.isPreviewMode
            ? "Published changes and uploaded modules appear immediately in this browser preview. Drafts remain hidden from the student view."
            : "Published changes appear immediately in the student library. Drafts remain hidden from the student view."}
        </span>
      </div>

      {/* PATTERN 1 (STICKY) + PATTERN 2 (SNAP) SEARCH & GLIDING STATUS FILTER BAR */}
      <div
        data-sr="up"
        className="pq-sticky-search flex flex-col gap-2.5 rounded-2xl border border-[#ddead1] bg-white/95 p-3 shadow-news backdrop-blur-md sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#245A1F]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search modules by title or subject..."
            className="min-h-10 w-full rounded-xl border border-[#c7ddb5] bg-[#FAFDF8] py-2 pl-10 pr-3.5 text-xs text-[#0F2E12] placeholder:text-[#728359] focus:border-[#245A1F] focus:bg-white focus:outline-none sm:text-sm"
          />
        </div>

        <GlidingTabs
          ariaLabel="Filter modules by status"
          size="sm"
          variant="light"
          items={[
            { id: "all" as const, label: "All", badge: allModules.length },
            {
              id: "published" as const,
              label: "Published",
              badge: publishedCount,
            },
            { id: "draft" as const, label: "Drafts", badge: draftCount },
          ]}
          value={statusFilter}
          onChange={setStatusFilter}
        />
      </div>

      {noticeMsg && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-2xl border border-[#b3cf99] bg-[#EEF3E9] px-4 py-3 text-xs font-semibold text-[#245A1F] sm:text-sm"
        >
          <Wand2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{noticeMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800 sm:text-sm"
        >
          <AlertCircle
            className="h-4 w-4 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* MODULE CARDS LIST */}
      <AnimatedContentSwap
        swapKey={`${statusFilter}:${search.trim()}:${filteredModules.length}`}
        direction="fade"
      >
        {filteredModules.length === 0 ? (
          <div className="rounded-3xl border border-[#ddead1] bg-white p-10 text-center shadow-card">
            <p className="text-sm font-bold text-[#0F2E12]">
              No modules match your filter
            </p>
            <p className="mt-1 text-xs text-[#606F49]">
              Create a new module or upload a Word (.docx), PDF (.pdf),
              PowerPoint (.pptx), or Markdown (.md) file up to 30 MB to get
              started.
            </p>
            <button
              type="button"
              onClick={() => setShowUploader(true)}
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#245A1F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3F7A2E] cursor-pointer"
            >
              <Upload className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Upload module file</span>
            </button>
          </div>
        ) : (
          <div data-sr-group data-sr-stagger="60" className="space-y-3.5 pt-2">
            {filteredModules.map((mod, idx) => {
              const isBusy = pending && busyId === mod.id;
              const isPublished = mod.status === "published";
              return (
                <article
                  key={mod.id}
                  data-sr-item
                  className={`${idx > 0 ? "pq-search-snap-target " : ""}rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card transition-shadow hover:shadow-lg sm:p-6`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F1E3] text-[#245A1F]">
                        <BookOpen
                          className="h-5 w-5"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </span>

                      <div className="min-w-0 flex-1">
                        <h2 className="break-words text-base font-bold leading-snug text-[#0F2E12] sm:text-lg">
                          {mod.title}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-[#606F49] sm:text-sm">
                          {mod.subject ?? "General Psychology"} ·{" "}
                          {mod.sectionCount}{" "}
                          {mod.sectionCount === 1 ? "section" : "sections"} ·{" "}
                          {mod.autoQuizItemCount} automatic quiz items
                          {mod.editingBy ? ` · Editing: ${mod.editingBy}` : ""}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        isPublished
                          ? "bg-[#E6F0DF] text-[#245A1F]"
                          : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {isPublished ? "Published" : "Draft"}
                    </span>
                  </div>

                  {/* Action Row */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Link
                      href={`/admin/modules/${mod.id}/edit`}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#c7ddb5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F2E12] transition-colors hover:bg-[#EEF3E9]"
                    >
                      <Pencil
                        className="h-3.5 w-3.5 text-[#245A1F]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Edit</span>
                    </Link>

                    <Link
                      href={`/admin/modules/${mod.id}/preview`}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#c7ddb5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F2E12] transition-colors hover:bg-[#EEF3E9]"
                    >
                      <Eye
                        className="h-3.5 w-3.5 text-[#245A1F]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Preview</span>
                    </Link>

                    {uploadedIdSet.has(mod.id) && (
                      <button
                        type="button"
                        disabled={convertingId === mod.id}
                        onClick={() => void handleConvertModuleToWeb(mod)}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#245A1F]/35 bg-[#EEF3E9] px-3.5 py-1.5 text-xs font-semibold text-[#245A1F] transition-all hover:bg-[#E1ECDA] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                      >
                        {convertingId === mod.id ? (
                          <Loader2
                            className="h-3.5 w-3.5 animate-spin"
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                        ) : (
                          <Wand2
                            className="h-3.5 w-3.5"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        )}
                        <span>
                          {convertingId === mod.id
                            ? "Converting…"
                            : "Convert to Web"}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleStatus(mod)}
                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isPublished
                          ? "border-[#e2e8dd] bg-[#F8FAF6] text-[#0F2E12] hover:bg-[#EEF3E9]"
                          : "border-[#245A1F] bg-[#245A1F] text-white hover:bg-[#3F7A2E]"
                      }`}
                    >
                      {isBusy && (
                        <Loader2
                          className="h-3.5 w-3.5 animate-spin"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                      <span>{isPublished ? "Unpublish" : "Publish"}</span>
                    </button>

                    <Link
                      href={`/admin/modules/${mod.id}/report`}
                      aria-label={`Analytics report for ${mod.title}`}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#ddead1] bg-[#F8FAF6] px-3 py-1.5 text-xs font-semibold text-[#4b6043] transition-colors hover:bg-[#EEF3E9]"
                    >
                      <BarChart3
                        className="h-3.5 w-3.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Report</span>
                    </Link>

                    <button
                      type="button"
                      disabled={isBusy}
                      aria-label={`Duplicate ${mod.title}`}
                      onClick={() => handleDuplicate(mod)}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#ddead1] bg-[#F8FAF6] px-3 py-1.5 text-xs font-semibold text-[#4b6043] transition-colors hover:bg-[#EEF3E9] cursor-pointer"
                    >
                      <Copy
                        className="h-3.5 w-3.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Copy</span>
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      aria-label={`Move ${mod.title} to trash`}
                      onClick={() => handleTrash(mod)}
                      className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-200/80 bg-red-50/75 text-red-700 transition-all active:scale-[0.96] hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                    >
                      <Trash2
                        className="h-4 w-4"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </AnimatedContentSwap>
    </div>
  );
}
