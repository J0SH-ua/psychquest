"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  FileText,
  Globe,
  Layers,
  LayoutGrid,
  Link2,
  List,
  Loader2,
  Maximize2,
  Minimize2,
  Tag,
  Wand2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { ReadingTracker } from "@/components/module/ReadingTracker";
import { RichText } from "@/components/module/RichText";
import { AnimatedSelect } from "@/components/ui/AnimatedSelect";
import {
  AnimatedContentSwap,
  BlurText,
  CountUp,
  GlidingTabs,
} from "@/components/ui/MotionPrimitives";
import { clearWorking, notifyWorking } from "@/components/ui/NavigationFeedback";
import { convertExistingOriginalToWebFormat } from "@/lib/content/convert-to-web";
import { normalizeTerm } from "@/lib/content/normalize";
import {
  applyOriginalProjectionViewOptions,
  buildFallbackOriginalFormatFromDoc,
  getUploadedOriginalFormatRecord,
  loadUploadedOriginalFormatRecordAsync,
  type UploadedOriginalFormat,
} from "@/lib/content/original-format";
import type { DocNode } from "@/lib/content/schema";
import type {
  EnrichedReaderModule,
  ReaderKeyTerm,
  ReaderPeerModule,
} from "@/lib/data/study";
import {
  getPreviewUploadedModules,
  updatePreviewUploadedModuleContent,
} from "@/lib/preview-store";

function formatOrdinalYear(year: number) {
  if (year === 1) return "1st year";
  if (year === 2) return "2nd year";
  if (year === 3) return "3rd year";
  if (year === 4) return "4th year";
  return `Year ${year}`;
}

function capitalize(val: string) {
  return val.charAt(0).toUpperCase() + val.slice(1);
}

function hasFooterBlocks(footer: unknown): boolean {
  const d = footer as DocNode | null;
  return Boolean(
    d && d.type === "doc" && Array.isArray(d.content) && d.content.length > 0,
  );
}

const noopSub = () => () => {};
function useHydrated() {
  return useSyncExternalStore(
    noopSub,
    () => true,
    () => false,
  );
}

export function ModuleReaderClient({
  module: serverModule,
  peerModules = [],
  requestedSlug,
  initialSectionId,
  initialViewMode = "full",
  initialFormatMode = "web",
  isPreviewMode,
  adminPreviewBackHref,
}: {
  module: EnrichedReaderModule;
  peerModules?: ReaderPeerModule[];
  requestedSlug?: string;
  initialSectionId?: string;
  initialViewMode?: "full" | "cards";
  initialFormatMode?: "web" | "original";
  isPreviewMode: boolean;
  adminPreviewBackHref?: string;
}) {
  const hydrated = useHydrated();
  const router = useRouter();
  const { dark: darkReader } = useTheme();

  // Live override when user converts an Original-format module into Website Format on the fly
  const [convertedOverride, setConvertedOverride] = useState<{
    sections: EnrichedReaderModule["sections"];
    keyTerms: ReaderKeyTerm[];
  } | null>(null);
  const [convertingToWeb, setConvertingToWeb] = useState(false);
  const [asyncOriginalFormat, setAsyncOriginalFormat] =
    useState<UploadedOriginalFormat | null>(null);

  // Hydrate custom uploaded module in preview mode if requestedSlug matches localStorage
  const customUploadedList = useMemo(
    () => (isPreviewMode && hydrated ? getPreviewUploadedModules() : []),
    [hydrated, isPreviewMode],
  );

  const matchedUploadedEntry = useMemo(() => {
    if (!hydrated) return null;
    const slugToCheck = requestedSlug ?? serverModule.slug;
    return (
      customUploadedList.find(
        (u) => u.slug === slugToCheck || u.id === serverModule.id,
      ) ?? null
    );
  }, [customUploadedList, hydrated, requestedSlug, serverModule.id, serverModule.slug]);

  const effectiveModule = useMemo<EnrichedReaderModule>(() => {
    const base: EnrichedReaderModule =
      !isPreviewMode || !hydrated || !matchedUploadedEntry
        ? serverModule
        : {
            id: matchedUploadedEntry.id,
            slug: matchedUploadedEntry.slug,
            title: matchedUploadedEntry.title,
            subtitle: matchedUploadedEntry.subtitle,
            subject_id: "sub-uploaded",
            difficulty: matchedUploadedEntry.difficulty,
            year_levels: matchedUploadedEntry.year_levels,
            exam_periods: matchedUploadedEntry.exam_periods,
            cover_path: null,
            footer: null,
            status: matchedUploadedEntry.status,
            question_mix: "auto_and_manual",
            published_at: matchedUploadedEntry.created_at,
            deleted_at: null,
            editing_by: null,
            editing_heartbeat_at: null,
            created_at: matchedUploadedEntry.created_at,
            updated_at: matchedUploadedEntry.created_at,
            subject: {
              id: "sub-uploaded",
              name: matchedUploadedEntry.subjectName,
              category: {
                id: "cat-uploaded",
                name: matchedUploadedEntry.categoryName,
              },
            },
            authors: matchedUploadedEntry.authors.map((name, position) => ({
              name,
              position,
            })),
            tags: matchedUploadedEntry.tags.map((name, idx) => ({
              id: `up-tag-${idx}`,
              name,
              slug: name.toLowerCase().replace(/\s+/g, "-"),
            })),
            sections: matchedUploadedEntry.sections,
            termNormalized: matchedUploadedEntry.terms.map((t) => t.normalized),
            progress: { percent: 0, last_section_id: null },
            keyTerms: matchedUploadedEntry.terms,
          };

    if (!convertedOverride) return base;
    return {
      ...base,
      sections: convertedOverride.sections,
      keyTerms: convertedOverride.keyTerms,
      termNormalized: convertedOverride.keyTerms.map((t) => t.normalized),
    };
  }, [
    convertedOverride,
    hydrated,
    isPreviewMode,
    matchedUploadedEntry,
    serverModule,
  ]);

  // Hydrate large <= 30 MB original formats from IndexedDB if needed
  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    void (async () => {
      const fromIdb =
        (await loadUploadedOriginalFormatRecordAsync(effectiveModule.id)) ??
        (await loadUploadedOriginalFormatRecordAsync(effectiveModule.slug)) ??
        (await loadUploadedOriginalFormatRecordAsync(requestedSlug));
      if (!cancelled && fromIdb) {
        setAsyncOriginalFormat(fromIdb);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [effectiveModule.id, effectiveModule.slug, hydrated, requestedSlug]);

  // Resolve Original Uploaded Document Format (from IndexedDB, localStorage registry, uploaded entry, or doc fallback)
  const uploadedOriginalFormat = useMemo<UploadedOriginalFormat | null>(() => {
    if (!hydrated) return null;
    if (asyncOriginalFormat) return asyncOriginalFormat;
    const stored =
      getUploadedOriginalFormatRecord(effectiveModule.id) ??
      getUploadedOriginalFormatRecord(effectiveModule.slug) ??
      getUploadedOriginalFormatRecord(requestedSlug);
    if (stored) return stored;
    if (
      matchedUploadedEntry?.originalFormat &&
      (matchedUploadedEntry.originalFormat.pdfDataUrl ||
        matchedUploadedEntry.originalFormat.srcDoc ||
        matchedUploadedEntry.originalFormat.rawText)
    ) {
      return matchedUploadedEntry.originalFormat;
    }

    if (matchedUploadedEntry) {
      return buildFallbackOriginalFormatFromDoc({
        title: matchedUploadedEntry.title,
        fileName: `${matchedUploadedEntry.slug}.docx`,
        doc: matchedUploadedEntry.doc,
      });
    }
    return null;
  }, [
    asyncOriginalFormat,
    effectiveModule.id,
    effectiveModule.slug,
    hydrated,
    matchedUploadedEntry,
    requestedSlug,
  ]);

  const isUploadedModule = Boolean(uploadedOriginalFormat);

  const effectivePeerModules = useMemo<ReaderPeerModule[]>(() => {
    if (!isPreviewMode || !hydrated || customUploadedList.length === 0) {
      return peerModules;
    }
    const extra: ReaderPeerModule[] = customUploadedList
      .filter((u) => u.status === "published")
      .map((u) => ({
        id: u.id,
        slug: u.slug,
        title: u.title,
        subjectName: u.subjectName,
      }));
    const existingSlugs = new Set(extra.map((e) => e.slug));
    return [
      ...extra,
      ...peerModules.filter((p) => !existingSlugs.has(p.slug)),
    ];
  }, [customUploadedList, hydrated, isPreviewMode, peerModules]);

  const sections = effectiveModule.sections;
  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);

  const initialIndex = useMemo(() => {
    const targetId = initialSectionId ?? effectiveModule.progress?.last_section_id;
    if (!targetId) return 0;
    const found = sections.findIndex((s) => s.id === targetId);
    return found >= 0 ? found : 0;
  }, [effectiveModule.progress?.last_section_id, initialSectionId, sections]);

  const [viewMode, setViewMode] = useState<"full" | "cards">(initialViewMode);
  const [formatMode, setFormatMode] = useState<"web" | "original">(
    initialFormatMode,
  );
  const [originalZoom, setOriginalZoom] = useState<number>(100);
  const [originalPaperSheet, setOriginalPaperSheet] = useState<boolean>(true);
  const [microNotice, setMicroNotice] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [jumpingTocIdx, setJumpingTocIdx] = useState<number | null>(null);
  const [swapDirection, setSwapDirection] = useState<"forward" | "backward">(
    "forward",
  );
  const [maxReachedIndex, setMaxReachedIndex] = useState<number>(initialIndex);
  const [selectedTerm, setSelectedTerm] = useState<ReaderKeyTerm | null>(null);
  const [termModalMounted, setTermModalMounted] = useState(false);
  const [termModalVisible, setTermModalVisible] = useState(false);
  const termModalCloseTimerRef = useRef<number | null>(null);
  const [showGlossary, setShowGlossary] = useState(false);

  const activeFormatMode = isUploadedModule ? formatMode : "web";

  // Left-side TOC gliding active + hover state
  const [tocEntered, setTocEntered] = useState(false);
  const [tocHoverIdx, setTocHoverIdx] = useState<number | null>(null);
  const tocActivePillRef = useRef<HTMLSpanElement | null>(null);
  const tocGlidePillRef = useRef<HTMLSpanElement | null>(null);
  const tocItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tocEnterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tocLeaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollClickLockRef = useRef<number>(0);
  const pendingScrollIdxRef = useRef<number | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setTocEntered(true));
    return () => {
      cancelAnimationFrame(raf);
      if (tocEnterTimerRef.current) clearTimeout(tocEnterTimerRef.current);
      if (tocLeaveTimerRef.current) clearTimeout(tocLeaveTimerRef.current);
    };
  }, []);

  const tocTargetIdx = tocHoverIdx !== null ? tocHoverIdx : activeIndex;

  // Gliding solid #245A1F active section pill
  useLayoutEffect(() => {
    const pill = tocActivePillRef.current;
    if (!pill) return;
    if (activeFormatMode !== "web") {
      pill.style.opacity = "0";
      return;
    }
    const el = tocItemRefs.current[activeIndex];
    if (!el) {
      pill.style.opacity = "0";
      return;
    }
    pill.style.opacity = "1";
    pill.style.transform = `translate3d(0, ${el.offsetTop}px, 0)`;
    pill.style.height = `${el.offsetHeight}px`;
  }, [activeFormatMode, activeIndex, tocEntered, sections.length]);

  useLayoutEffect(() => {
    const pill = tocGlidePillRef.current;
    if (!pill) return;
    if (
      tocHoverIdx === null ||
      (activeFormatMode === "web" && tocHoverIdx === activeIndex)
    ) {
      pill.style.opacity = "0";
      return;
    }
    const el = tocItemRefs.current[tocHoverIdx];
    if (!el) {
      pill.style.opacity = "0";
      return;
    }
    pill.style.opacity = "1";
    pill.style.transform = `translate3d(0, ${el.offsetTop}px, 0)`;
    pill.style.height = `${el.offsetHeight}px`;
  }, [activeFormatMode, tocHoverIdx, activeIndex, tocEntered, sections.length]);

  const handleTocEnter = (idx: number) => {
    if (tocLeaveTimerRef.current) {
      clearTimeout(tocLeaveTimerRef.current);
      tocLeaveTimerRef.current = null;
    }
    if (tocEnterTimerRef.current) clearTimeout(tocEnterTimerRef.current);
    tocEnterTimerRef.current = setTimeout(() => {
      setTocHoverIdx(idx);
    }, 35);
  };

  const handleTocLeave = () => {
    if (tocEnterTimerRef.current) {
      clearTimeout(tocEnterTimerRef.current);
      tocEnterTimerRef.current = null;
    }
    if (tocLeaveTimerRef.current) clearTimeout(tocLeaveTimerRef.current);
    tocLeaveTimerRef.current = setTimeout(() => {
      setTocHoverIdx(null);
    }, 135);
  };

  const termSet = useMemo(
    () => new Set(effectiveModule.termNormalized),
    [effectiveModule.termNormalized],
  );

  const termsByNormalized = useMemo(() => {
    const map = new Map<string, ReaderKeyTerm>();
    for (const t of effectiveModule.keyTerms) {
      if (!map.has(t.normalized)) map.set(t.normalized, t);
    }
    return map;
  }, [effectiveModule.keyTerms]);

  const activeSectionId = sections[activeIndex]?.id;

  const computedPercent = useMemo(() => {
    const saved = effectiveModule.progress?.percent ?? 0;
    if (sections.length === 0) return saved;
    const live = Math.round(((maxReachedIndex + 1) / sections.length) * 100);
    return Math.max(saved, Math.min(100, live));
  }, [effectiveModule.progress?.percent, maxReachedIndex, sections.length]);

  useEffect(() => {
    if (!initialSectionId || viewMode !== "full") return;
    const el = document.getElementById(`section-${initialSectionId}`);
    if (el) {
      window.requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSectionId]);

  useEffect(() => {
    if (
      activeFormatMode !== "web" ||
      viewMode !== "full" ||
      sections.length === 0
    ) {
      return;
    }

    const updateActiveOnScroll = () => {
      if (Date.now() < scrollClickLockRef.current) return;

      const docEl = document.documentElement;
      const atBottom =
        window.innerHeight + window.scrollY >= docEl.scrollHeight - 48;
      if (atBottom && window.scrollY > 40) {
        const lastIdx = sections.length - 1;
        setActiveIndex(lastIdx);
        setMaxReachedIndex((prev) => Math.max(prev, lastIdx));
        return;
      }

      const anchor = Math.min(220, Math.round(window.innerHeight * 0.28));
      let current = 0;
      sections.forEach((sec, idx) => {
        const el = document.getElementById(`section-${sec.id}`);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchor) {
          current = idx;
        }
      });
      setActiveIndex(current);
      setMaxReachedIndex((prev) => Math.max(prev, current));
    };

    updateActiveOnScroll();
    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    window.addEventListener("resize", updateActiveOnScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveOnScroll);
      window.removeEventListener("resize", updateActiveOnScroll);
    };
  }, [activeFormatMode, sections, viewMode]);

  // Execute deferred scroll after switching from "original" -> "web"
  useEffect(() => {
    if (activeFormatMode !== "web" || pendingScrollIdxRef.current === null) {
      return;
    }
    const targetIdx = pendingScrollIdxRef.current;
    pendingScrollIdxRef.current = null;
    const target = sections[targetIdx];
    if (!target || viewMode !== "full") return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`section-${target.id}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [activeFormatMode, sections, viewMode]);

  const jumpToSection = useCallback(
    (index: number) => {
      scrollClickLockRef.current = Date.now() + 720;
      setJumpingTocIdx(index);
      window.setTimeout(() => {
        setJumpingTocIdx((curr) => (curr === index ? null : curr));
      }, 420);

      setSwapDirection(index >= activeIndex ? "forward" : "backward");
      setActiveIndex(index);
      setMaxReachedIndex((prev) => Math.max(prev, index));

      if (activeFormatMode === "original") {
        pendingScrollIdxRef.current = index;
        setFormatMode("web");
        return;
      }

      if (viewMode === "full") {
        const target = sections[index];
        if (!target) return;
        const el = document.getElementById(`section-${target.id}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    [activeFormatMode, activeIndex, sections, viewMode],
  );

  // Keyboard navigation in Cards mode (ArrowLeft / ArrowRight)
  useEffect(() => {
    if (viewMode !== "cards" || sections.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight" && activeIndex < sections.length - 1) {
        jumpToSection(activeIndex + 1);
      } else if (e.key === "ArrowLeft" && activeIndex > 0) {
        jumpToSection(activeIndex - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, jumpToSection, sections.length, viewMode]);

  const closeTermModal = useCallback(() => {
    setTermModalVisible(false);
    if (termModalCloseTimerRef.current) {
      window.clearTimeout(termModalCloseTimerRef.current);
    }
    termModalCloseTimerRef.current = window.setTimeout(() => {
      setTermModalMounted(false);
      setSelectedTerm(null);
    }, 220);
  }, []);

  const openTermModal = useCallback((termObj: ReaderKeyTerm) => {
    if (termModalCloseTimerRef.current) {
      window.clearTimeout(termModalCloseTimerRef.current);
      termModalCloseTimerRef.current = null;
    }
    setSelectedTerm(termObj);
    setTermModalMounted(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setTermModalVisible(true);
      });
    });
  }, []);

  useEffect(() => {
    return () => {
      if (termModalCloseTimerRef.current) {
        window.clearTimeout(termModalCloseTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!termModalMounted) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeTermModal();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeTermModal, termModalMounted]);

  const handleTermSelect = useCallback(
    (normalized: string, rawText: string) => {
      const existing = termsByNormalized.get(normalized);

      // Extract surrounding sentence context from module sections if `sentence` isn't stored
      let fallbackSentence: string | null = existing?.sentence ?? null;
      let fallbackSectionId = existing?.section_id ?? activeSectionId ?? "";

      if (!fallbackSentence) {
        const collectPlain = (node: unknown): string => {
          if (!node || typeof node !== "object") return "";
          const rec = node as { text?: string; content?: unknown[] };
          if (typeof rec.text === "string") return rec.text;
          if (Array.isArray(rec.content)) {
            return rec.content.map(collectPlain).join(" ");
          }
          return "";
        };

        const needle = (existing?.term ?? rawText).trim().toLowerCase();
        for (const sec of sections) {
          const text = collectPlain(sec.content).replace(/\s+/g, " ").trim();
          if (!text) continue;
          const sentences = text.split(/(?<=[.!?])\s+/);
          const hit = sentences.find((s) => s.toLowerCase().includes(needle));
          if (hit) {
            fallbackSentence = hit.trim();
            if (!existing?.section_id) fallbackSectionId = sec.id;
            break;
          }
        }
      }

      const match: ReaderKeyTerm = existing
        ? {
            ...existing,
            section_id: fallbackSectionId,
            sentence: fallbackSentence,
          }
        : {
            id: normalized,
            section_id: fallbackSectionId,
            term: rawText,
            normalized,
            definition: null,
            sentence: fallbackSentence,
          };

      openTermModal(match);
    },
    [activeSectionId, openTermModal, sections, termsByNormalized],
  );

  const subjectBadge =
    effectiveModule.subject?.name ??
    effectiveModule.subject?.category?.name ??
    "Psychology Module";

  const currentCardSection = sections[activeIndex] ?? null;

  const termModalMeta = useMemo(() => {
    if (!selectedTerm) return null;
    const termSectionIdx = sections.findIndex(
      (s) => s.id === selectedTerm.section_id,
    );
    const termSection =
      termSectionIdx >= 0 ? sections[termSectionIdx] : null;
    const termListIdx = effectiveModule.keyTerms.findIndex(
      (k) => k.normalized === selectedTerm.normalized,
    );
    const prevTerm =
      termListIdx > 0 ? effectiveModule.keyTerms[termListIdx - 1] : null;
    const nextTerm =
      termListIdx >= 0 && termListIdx < effectiveModule.keyTerms.length - 1
        ? effectiveModule.keyTerms[termListIdx + 1]
        : null;
    return { termSectionIdx, termSection, prevTerm, nextTerm };
  }, [effectiveModule.keyTerms, sections, selectedTerm]);

  const viewTabs = useMemo(
    () => [
      {
        id: "full" as const,
        label: "Full page",
        icon: <List className="h-4 w-4" strokeWidth={2} aria-hidden="true" />,
      },
      {
        id: "cards" as const,
        label: "Cards",
        icon: (
          <LayoutGrid className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        ),
      },
    ],
    [],
  );

  const formatTabs = useMemo(
    () => [
      {
        id: "web" as const,
        label: "Web format",
        icon: <Globe className="h-4 w-4" strokeWidth={2} aria-hidden="true" />,
      },
      {
        id: "original" as const,
        label: "Original format",
        icon: (
          <FileText className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        ),
      },
    ],
    [],
  );

  const triggerMicroNotice = useCallback((msg: string) => {
    setMicroNotice(msg);
    window.setTimeout(() => {
      setMicroNotice((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const handleCopySectionLink = useCallback(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (activeSectionId) url.searchParams.set("s", activeSectionId);
    navigator.clipboard?.writeText(url.toString()).catch(() => {});
    triggerMicroNotice("Section link copied");
  }, [activeSectionId, triggerMicroNotice]);

  const handleDownloadOriginal = useCallback(() => {
    if (!uploadedOriginalFormat || typeof document === "undefined") return;
    if (uploadedOriginalFormat.pdfDataUrl) {
      const a = document.createElement("a");
      a.href = uploadedOriginalFormat.pdfDataUrl;
      a.download = uploadedOriginalFormat.fileName || `${effectiveModule.slug}.pdf`;
      a.click();
      triggerMicroNotice("Original PDF downloaded");
      return;
    }
    const content =
      uploadedOriginalFormat.rawText ?? uploadedOriginalFormat.srcDoc ?? "";
    const mime =
      uploadedOriginalFormat.kind === "json"
        ? "application/json"
        : uploadedOriginalFormat.kind === "markdown"
          ? "text/markdown"
          : uploadedOriginalFormat.kind === "text"
            ? "text/plain"
            : "text/html";
    const ext =
      uploadedOriginalFormat.kind === "docx"
        ? `${uploadedOriginalFormat.fileName.replace(/\.docx$/i, "")}.html`
        : uploadedOriginalFormat.fileName;
    const blob = new Blob([content], { type: mime });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = ext;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    triggerMicroNotice("Original document downloaded");
  }, [effectiveModule.slug, triggerMicroNotice, uploadedOriginalFormat]);

  const projectedOriginalSrcDoc = useMemo(() => {
    if (!uploadedOriginalFormat?.srcDoc) return "";
    return applyOriginalProjectionViewOptions(uploadedOriginalFormat.srcDoc, {
      zoomPercent: originalZoom,
      paperLayout: originalPaperSheet,
    });
  }, [originalPaperSheet, originalZoom, uploadedOriginalFormat]);

  const handleConvertOriginalToWebsiteFormat = useCallback(async () => {
    if (!uploadedOriginalFormat || convertingToWeb) return;
    setConvertingToWeb(true);
    notifyWorking(`Converting ${uploadedOriginalFormat.fileName} to Website Format…`);
    try {
      const res = await convertExistingOriginalToWebFormat({
        moduleId: effectiveModule.id,
        currentTitle: effectiveModule.title,
        originalFormat: uploadedOriginalFormat,
      });

      const mappedSections: EnrichedReaderModule["sections"] = res.sections.map(
        (s, idx) => ({
          id: s.id ?? `${effectiveModule.id}-sec-${idx}`,
          position: idx,
          title: s.title,
          content: s.content,
        }),
      );

      const mappedTerms: ReaderKeyTerm[] = res.terms.map((t, idx) => ({
        id: `${effectiveModule.id}-term-${idx}`,
        section_id: mappedSections[0]?.id ?? "",
        term: t.term,
        normalized: normalizeTerm(t.term),
        definition: null,
        sentence: t.sentence,
      }));

      setConvertedOverride({
        sections: mappedSections,
        keyTerms: mappedTerms,
      });
      setActiveIndex(0);
      setFormatMode("web");

      if (isPreviewMode) {
        updatePreviewUploadedModuleContent(effectiveModule.id, {
          doc: res.doc,
          sections: res.sections.map((s, idx) => ({
            id: s.id ?? `${effectiveModule.id}-sec-${idx}`,
            position: idx,
            title: s.title,
            content: s.content,
          })),
          terms: mappedTerms,
        });
      }

      triggerMicroNotice(
        `Converted ${mappedSections.length} Website Format section${mappedSections.length === 1 ? "" : "s"}`,
      );
    } catch {
      triggerMicroNotice("Could not convert document");
    } finally {
      setConvertingToWeb(false);
      clearWorking();
    }
  }, [
    convertingToWeb,
    effectiveModule.id,
    effectiveModule.title,
    isPreviewMode,
    triggerMicroNotice,
    uploadedOriginalFormat,
  ]);

  return (
    <div
      className={`w-full max-w-full overflow-x-clip pb-10 transition-colors duration-250 sm:pb-16 ${
        darkReader ? "bg-[#0D1A0F]" : "bg-[#EEF3E9]/55"
      }`}
    >
      {sections.length > 0 && (
        <ReadingTracker
          moduleId={effectiveModule.id}
          sectionIds={sectionIds}
          currentSectionId={activeSectionId}
          disabled={isPreviewMode}
        />
      )}

      {/* DARK MOSS MODULE HERO HEADER */}
      <section className="relative overflow-hidden bg-[#0F2E12] px-4 pb-8 pt-4 text-white sm:px-6 sm:pb-12 sm:pt-6 lg:px-8">
        <div
          aria-hidden="true"
          data-sr-parallax="0.24"
          className="pointer-events-none absolute -inset-y-10 inset-x-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 22%, rgba(169,199,139,0.14) 0%, transparent 46%), linear-gradient(180deg, #0B240E 0%, #0F2E12 100%)",
          }}
        />

        <div
          data-sr="up"
          className="relative mx-auto max-w-6xl space-y-4"
        >
          {/* Top Navigation Bar + Animated Module Switcher Dropdown */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={adminPreviewBackHref ?? "/study"}
              className="inline-flex min-h-9 items-center gap-2 rounded-xl px-1 py-1 text-xs font-semibold text-[#87ab69] transition-colors hover:text-[#DCEBCA] sm:text-sm"
            >
              <ArrowLeft
                className="h-4 w-4"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>
                {adminPreviewBackHref
                  ? "Back to module editor"
                  : "Back to library"}
              </span>
            </Link>

            {!adminPreviewBackHref && effectivePeerModules.length > 1 && (
              <div className="w-full sm:w-72">
                <AnimatedSelect
                  size="sm"
                  variant="dark"
                  align="right"
                  ariaLabel="Switch module"
                  value={effectiveModule.slug}
                  onChange={(nextSlug) => {
                    if (nextSlug && nextSlug !== effectiveModule.slug) {
                      notifyWorking("Switching module…");
                      const suffix = viewMode === "cards" ? "?view=cards" : "";
                      router.push(`/study/${nextSlug}${suffix}`);
                    }
                  }}
                  options={effectivePeerModules.map((pm) => ({
                    value: pm.slug,
                    label: pm.title,
                    sublabel: pm.subjectName ?? undefined,
                  }))}
                />
              </div>
            )}
          </div>

          {/* Rounded Elevated Dark Module Identity Card */}
          <div
            data-sr="up"
            className="rounded-3xl border border-white/12 bg-[#163B19] p-5 shadow-card sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12]">
                  {subjectBadge}
                </span>
                {isUploadedModule && uploadedOriginalFormat && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8BD97C]/35 bg-[#204D24] px-3 py-1 text-xs font-semibold text-[#DCEBCA]">
                    <FileText
                      className="h-3.5 w-3.5 text-[#9BE086]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>Uploaded module · {uploadedOriginalFormat.fileName}</span>
                  </span>
                )}
              </div>

              {isUploadedModule && (
                <GlidingTabs
                  ariaLabel="Module display format"
                  size="sm"
                  variant="dark"
                  items={formatTabs}
                  value={activeFormatMode}
                  onChange={setFormatMode}
                />
              )}
            </div>

            <BlurText
              as="h1"
              text={effectiveModule.title}
              triggerKey={effectiveModule.id}
              className="mt-4 block text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl"
            />

            {effectiveModule.subtitle && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CFE1B9] sm:text-base">
                {effectiveModule.subtitle}
              </p>
            )}

            {effectiveModule.authors.length > 0 && (
              <p className="mt-1.5 text-xs font-medium text-[#A9C78B]">
                By {effectiveModule.authors.map((a) => a.name).join(", ")}
              </p>
            )}

            {/* Metadata & Tag Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {effectiveModule.difficulty && (
                <span className="inline-flex items-center rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12]">
                  {capitalize(effectiveModule.difficulty)}
                </span>
              )}
              {effectiveModule.year_levels.map((yr) => (
                <span
                  key={yr}
                  className="inline-flex items-center rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12]"
                >
                  {formatOrdinalYear(yr)}
                </span>
              ))}
              {effectiveModule.exam_periods.map((ep) => (
                <span
                  key={ep}
                  className="inline-flex items-center rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12]"
                >
                  {capitalize(ep)}
                </span>
              ))}
              {effectiveModule.tags.map((tag) => (
                <Link
                  key={tag.id}
                  href={`/study?tag=${encodeURIComponent(tag.slug)}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12] transition-colors hover:bg-white"
                >
                  <Tag
                    className="h-3.5 w-3.5 text-[#245A1F]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{tag.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* READER WORKSPACE */}
      <div className="relative z-10 mx-auto mt-4 max-w-6xl px-4 sm:-mt-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
          {/* "IN THIS MODULE" CARD — Left-Side Navigation with Gliding & Delayed Hover */}
          <aside
            data-sr="left"
            aria-label="Module sections"
            className={`min-w-0 rounded-3xl border p-4 shadow-card transition-colors duration-250 sm:p-5 lg:sticky lg:top-22 lg:col-span-4 ${
              darkReader
                ? "border-white/10 bg-[#142517] text-[#E6F2DC]"
                : "border-[#ddead1] bg-white text-[#0F2E12]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <h2
                className={`text-sm font-bold ${
                  darkReader ? "text-[#F1F8EB]" : "text-[#0F2E12]"
                }`}
              >
                In this module
              </h2>
              <span
                className={`text-[11px] font-semibold ${
                  darkReader ? "text-[#9FB88C]" : "text-[#606F49]"
                }`}
              >
                {sections.length}{" "}
                {sections.length === 1 ? "section" : "sections"}
              </span>
            </div>

            {isUploadedModule && uploadedOriginalFormat && (
              <button
                type="button"
                onClick={() => setFormatMode("original")}
                aria-current={activeFormatMode === "original" ? "page" : undefined}
                className={`mt-3 flex min-h-10 w-full items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all cursor-pointer ${
                  activeFormatMode === "original"
                    ? "border-[#245A1F] bg-[#245A1F] text-white shadow-2xs"
                    : darkReader
                      ? "border-white/10 bg-[#1B311F] text-[#DCEBCA] hover:bg-[#223D27]"
                      : "border-[#ddead1] bg-[#F8FAF6] text-[#245A1F] hover:bg-[#EEF3E9]"
                }`}
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <FileText className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span className="truncate">
                    Original file ({uploadedOriginalFormat.fileName})
                  </span>
                </span>
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 ${
                    activeFormatMode === "original"
                      ? "text-[#DCEBCA]"
                      : "text-[#728359]"
                  }`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            )}

            {sections.length === 0 ? (
              <p
                className={`mt-3 px-1 text-xs ${
                  darkReader ? "text-[#9FB88C]" : "text-[#606F49]"
                }`}
              >
                No sections published yet.
              </p>
            ) : (
              <ol
                onMouseLeave={handleTocLeave}
                className="relative mt-3 space-y-1"
              >
                {/* Solid gliding active section pill */}
                <span
                  ref={tocActivePillRef}
                  aria-hidden="true"
                  style={{ opacity: 0, height: 0 }}
                  className="pointer-events-none absolute inset-x-0 top-0 rounded-xl bg-[#245A1F] shadow-2xs transition-[transform,height,opacity] duration-260 ease-[var(--pq-ease-out)]"
                />

                {/* Gliding hover highlight pill */}
                <span
                  ref={tocGlidePillRef}
                  aria-hidden="true"
                  style={{ opacity: 0, height: 0 }}
                  className={`pointer-events-none absolute inset-x-0 top-0 rounded-xl border transition-[transform,height,opacity] duration-220 ease-[var(--pq-ease-out)] ${
                    darkReader
                      ? "border-white/10 bg-[#1E3622]"
                      : "border-[#c7ddb5]/75 bg-[#EEF3E9]"
                  }`}
                />

                {sections.map((sec, idx) => {
                  const isActive =
                    activeFormatMode === "web" && idx === activeIndex;
                  const isHovered = tocTargetIdx === idx && !isActive;
                  const isJumping = jumpingTocIdx === idx;
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <li key={sec.id} className="relative z-10">
                      <button
                        ref={(el) => {
                          tocItemRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => jumpToSection(idx)}
                        onMouseEnter={() => handleTocEnter(idx)}
                        onFocus={() => setTocHoverIdx(idx)}
                        onBlur={handleTocLeave}
                        aria-current={isActive ? "location" : undefined}
                        style={{
                          transitionDelay: tocEntered
                            ? `${20 + idx * 24}ms`
                            : "0ms",
                        }}
                        className={`pq-sidenav-item group flex min-h-11 w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm cursor-pointer ${
                          tocEntered
                            ? "translate-y-0 opacity-100"
                            : "translate-y-1.5 opacity-0"
                        } ${
                          isActive
                            ? "font-semibold text-white"
                            : isHovered
                              ? darkReader
                                ? "font-medium text-white"
                                : "font-medium text-[#0F2E12]"
                              : darkReader
                                ? "font-medium text-[#C5D8B5]"
                                : "font-medium text-[#4b6043]"
                        }`}
                      >
                        <span
                          className={`shrink-0 text-xs font-bold ${
                            isActive
                              ? "text-[#DCEBCA]"
                              : darkReader
                                ? "text-[#8BD97C]"
                                : "text-[#3F7A2E]"
                          }`}
                        >
                          {num}
                        </span>
                        <span className="min-w-0 flex-1 break-words leading-snug">
                          {sec.title ?? `Section ${idx + 1}`}
                        </span>
                        {isJumping ? (
                          <Loader2
                            className={`h-3.5 w-3.5 shrink-0 animate-spin ${
                              isActive ? "text-[#DCEBCA]" : "text-[#245A1F]"
                            }`}
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 ${
                              isActive
                                ? "text-[#DCEBCA] opacity-100"
                                : isHovered
                                  ? "translate-x-0.5 text-[#6E9A47] opacity-100"
                                  : "text-[#728359] opacity-0 group-hover:opacity-70"
                            }`}
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}

            {/* Quick Key-Terms Count & Animated Toggle */}
            {effectiveModule.keyTerms.length > 0 && (
              <div
                className={`mt-4 border-t pt-3.5 ${
                  darkReader ? "border-white/10" : "border-[#EEF3E9]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setShowGlossary((v) => !v)}
                  aria-expanded={showGlossary}
                  className={`flex min-h-10 w-full items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    showGlossary
                      ? "border-[#245A1F] bg-[#245A1F] text-white shadow-2xs"
                      : darkReader
                        ? "border-white/10 bg-[#1B311F] text-[#DCEBCA] hover:bg-[#223D27]"
                        : "border-[#ddead1] bg-[#F8FAF6] text-[#245A1F] hover:bg-[#EEF3E9]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <BookMarked
                      className="h-4 w-4"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>Key terms in module</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                        showGlossary
                          ? "bg-white/20 text-white"
                          : "bg-[#245A1F] text-white"
                      }`}
                    >
                      {effectiveModule.keyTerms.length}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-250 ease-[var(--pq-ease-out)] ${
                        showGlossary ? "rotate-180" : ""
                      }`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </div>
            )}
          </aside>

          {/* MAIN READING SURFACE CARD */}
          <div
            className={`min-w-0 rounded-3xl border p-5 shadow-card transition-colors duration-250 sm:p-8 lg:col-span-8 ${
              darkReader
                ? "border-white/10 bg-[#142517] text-[#E6F2DC]"
                : "border-[#ddead1] bg-white text-[#0F2E12]"
            }`}
          >
            {/* Sticky Reading Progress + Format Switcher + Dark Mode & Micro-Interaction Controls */}
            <div
              className={`pq-sticky-handoff border-b pb-4 pt-1 backdrop-blur-md ${
                darkReader
                  ? "border-white/10 bg-[#142517]/95"
                  : "border-[#EEF3E9] bg-white/95"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span
                    className={`text-xs font-medium sm:text-sm ${
                      darkReader ? "text-[#A8C293]" : "text-[#606F49]"
                    }`}
                  >
                    Reading progress
                  </span>
                  <div
                    className={`h-2 max-w-44 flex-1 overflow-hidden rounded-full ${
                      darkReader ? "bg-white/10" : "bg-[#EEF3E9]"
                    }`}
                  >
                    <div
                      className="h-full rounded-full bg-[#4CA644] transition-all duration-350 ease-[var(--pq-ease-out)]"
                      style={{ width: `${computedPercent}%` }}
                    />
                  </div>
                  <CountUp
                    value={computedPercent}
                    suffix="%"
                    className={`text-xs font-bold sm:text-sm ${
                      darkReader ? "text-[#F1F8EB]" : "text-[#0F2E12]"
                    }`}
                  />
                </div>

                {/* Quick Reader Utility Buttons: Convert to Website Format + Copy Section Link */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {microNotice && (
                    <span
                      role="status"
                      className="pq-micro-chip inline-flex items-center gap-1 rounded-full bg-[#245A1F] px-2.5 py-1 text-[11px] font-semibold text-white shadow-2xs"
                    >
                      <Check className="h-3 w-3 text-[#9BE086]" strokeWidth={2.3} aria-hidden="true" />
                      <span>{microNotice}</span>
                    </span>
                  )}

                  {isUploadedModule && uploadedOriginalFormat && (
                    <button
                      type="button"
                      disabled={convertingToWeb}
                      onClick={() => void handleConvertOriginalToWebsiteFormat()}
                      title="Convert uploaded document into structured Website Format sections & key terms"
                      className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all duration-150 active:scale-[0.96] disabled:opacity-60 cursor-pointer ${
                        darkReader
                          ? "border-[#6CC25E]/35 bg-[#204225] text-[#E6F5DE] hover:bg-[#28522E]"
                          : "border-[#c7ddb5] bg-[#EEF3E9] text-[#245A1F] hover:bg-[#E1ECDA]"
                      }`}
                    >
                      {convertingToWeb ? (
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
                        {convertingToWeb
                          ? "Converting…"
                          : "Convert to Website Format"}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopySectionLink}
                    title="Copy link to current section"
                    aria-label="Copy link to current section"
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-150 active:scale-[0.96] cursor-pointer ${
                      darkReader
                        ? "border-white/10 bg-[#1B311F] text-[#CFE1B9] hover:bg-[#233E28] hover:text-white"
                        : "border-[#ddead1] bg-[#F8FAF6] text-[#245A1F] hover:bg-[#EEF3E9]"
                    }`}
                  >
                    <Link2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Uploaded Module Format Switcher: Web format vs Original format */}
                  {isUploadedModule && (
                    <GlidingTabs
                      ariaLabel="Switch between web format and original uploaded format"
                      variant={darkReader ? "dark" : "moss"}
                      items={formatTabs}
                      value={activeFormatMode}
                      onChange={setFormatMode}
                    />
                  )}

                  {activeFormatMode === "web" && (
                    <GlidingTabs
                      ariaLabel="Reading layout mode"
                      variant={darkReader ? "dark" : "light"}
                      items={viewTabs}
                      value={viewMode}
                      onChange={setViewMode}
                    />
                  )}
                </div>

                {activeFormatMode === "web" && effectiveModule.keyTerms.length > 0 && (
                  <span
                    className={`text-[11px] font-medium ${
                      darkReader ? "text-[#9FB88C]" : "text-[#606F49]"
                    }`}
                  >
                    Tap any highlighted term for definition &amp; context
                  </span>
                )}
              </div>
            </div>

            {/* Smoothly Animated Expandable Module Glossary Drawer */}
            {effectiveModule.keyTerms.length > 0 && (
              <div
                data-open={showGlossary ? "true" : "false"}
                className="pq-collapse-grid"
              >
                <div className="pq-collapse-inner">
                  <div
                    className={`mt-5 rounded-2xl border p-4 sm:p-5 ${
                      darkReader
                        ? "border-white/10 bg-[#1A2F1D]"
                        : "border-[#ddead1] bg-[#F8FAF6]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-sm font-bold ${
                          darkReader ? "text-[#F1F8EB]" : "text-[#0F2E12]"
                        }`}
                      >
                        Module Key Terms ({effectiveModule.keyTerms.length})
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowGlossary(false)}
                        className={`text-xs font-semibold hover:underline cursor-pointer ${
                          darkReader ? "text-[#9BE086]" : "text-[#245A1F]"
                        }`}
                      >
                        Hide list
                      </button>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {effectiveModule.keyTerms.map((kt) => (
                        <button
                          key={kt.id}
                          type="button"
                          onClick={() => handleTermSelect(kt.normalized, kt.term)}
                          className={`rounded-xl border p-3 text-left transition-all duration-150 active:scale-[0.99] cursor-pointer ${
                            darkReader
                              ? "border-white/10 bg-[#142517] hover:border-[#6CC25E]/40 hover:bg-[#1B331F]"
                              : "border-[#ddead1] bg-white hover:border-[#87ab69] hover:bg-[#FAFDF8]"
                          }`}
                        >
                          <p
                            className={`text-xs font-bold ${
                              darkReader ? "text-[#F1F8EB]" : "text-[#0F2E12]"
                            }`}
                          >
                            {kt.term}
                          </p>
                          {(kt.definition || kt.sentence) && (
                            <p
                              className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
                                darkReader ? "text-[#A8C293]" : "text-[#606F49]"
                              }`}
                            >
                              {kt.definition ?? kt.sentence}
                            </p>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* READING BODY: Animated swap between Original Format Panel, Full Page & Section Cards */}
            <AnimatedContentSwap
              swapKey={`${effectiveModule.id}::${activeFormatMode}::${viewMode}`}
              direction="fade"
            >
              {activeFormatMode === "original" && uploadedOriginalFormat ? (
                <div className="py-5 space-y-3.5">
                  {/* Original Document Projection Panel Header Bar */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border px-3.5 py-2.5 ${
                      darkReader
                        ? "border-white/10 bg-[#1B311F] text-[#DCEBCA]"
                        : "border-[#ddead1] bg-[#F6F9F3] text-[#0F2E12]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <FileText
                        className={`h-4 w-4 shrink-0 ${
                          darkReader ? "text-[#9BE086]" : "text-[#245A1F]"
                        }`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="truncate text-xs font-bold sm:text-sm">
                        {uploadedOriginalFormat.fileName}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {uploadedOriginalFormat.kind !== "pdf" && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setOriginalZoom((z) => Math.max(80, z - 10))
                            }
                            aria-label="Zoom out original document"
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                              darkReader
                                ? "border-white/10 bg-[#142517] text-[#CFE1B9] hover:bg-[#223D27]"
                                : "border-[#c7ddb5] bg-white text-[#245A1F] hover:bg-[#EEF3E9]"
                            }`}
                          >
                            <ZoomOut className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          </button>
                          <span className="min-w-11 text-center text-xs font-semibold tabular-nums">
                            {originalZoom}%
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setOriginalZoom((z) => Math.min(130, z + 10))
                            }
                            aria-label="Zoom in original document"
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                              darkReader
                                ? "border-white/10 bg-[#142517] text-[#CFE1B9] hover:bg-[#223D27]"
                                : "border-[#c7ddb5] bg-white text-[#245A1F] hover:bg-[#EEF3E9]"
                            }`}
                          >
                            <ZoomIn className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setOriginalPaperSheet((v) => !v)}
                            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                              darkReader
                                ? "border-white/10 bg-[#142517] text-[#CFE1B9] hover:bg-[#223D27]"
                                : "border-[#c7ddb5] bg-white text-[#245A1F] hover:bg-[#EEF3E9]"
                            }`}
                          >
                            {originalPaperSheet ? (
                              <>
                                <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                                <span>Fit width</span>
                              </>
                            ) : (
                              <>
                                <Minimize2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                                <span>Paper view</span>
                              </>
                            )}
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        disabled={convertingToWeb}
                        onClick={() => void handleConvertOriginalToWebsiteFormat()}
                        className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer ${
                          darkReader
                            ? "border-[#6CC25E]/35 bg-[#204225] text-[#E6F5DE] hover:bg-[#28522E]"
                            : "border-[#c7ddb5] bg-white text-[#245A1F] hover:bg-[#EEF3E9]"
                        }`}
                      >
                        {convertingToWeb ? (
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
                          {convertingToWeb
                            ? "Converting…"
                            : "Convert to Website Format"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadOriginal}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#245A1F] px-3 text-xs font-semibold text-white transition-all active:scale-[0.98] hover:bg-[#3F7A2E] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>

                  {/* Sandboxed iframe projecting the uploaded module's original document */}
                  <div className="overflow-hidden rounded-2xl border border-[#c7ddb5] bg-[#EDF2E9] shadow-news">
                    {uploadedOriginalFormat.kind === "pdf" &&
                    uploadedOriginalFormat.pdfDataUrl ? (
                      <iframe
                        title={`Original uploaded module: ${effectiveModule.title}`}
                        src={uploadedOriginalFormat.pdfDataUrl}
                        className="h-[68dvh] min-h-[480px] w-full border-0 bg-white sm:h-[74dvh]"
                      />
                    ) : (
                      <iframe
                        title={`Original uploaded module: ${effectiveModule.title}`}
                        sandbox=""
                        srcDoc={projectedOriginalSrcDoc}
                        className="h-[68dvh] min-h-[480px] w-full border-0 bg-[#EDF2E9] sm:h-[74dvh]"
                      />
                    )}
                  </div>
                </div>
              ) : sections.length === 0 ? (
                <div
                  className={`py-12 text-center text-sm ${
                    darkReader ? "text-[#9FB88C]" : "text-[#606F49]"
                  }`}
                >
                  This module does not have any published reading sections yet.
                </div>
              ) : viewMode === "full" ? (
                <div
                  className={`divide-y ${
                    darkReader ? "divide-white/10" : "divide-[#EEF3E9]"
                  }`}
                >
                  {sections.map((sec, idx) => {
                    const num = String(idx + 1).padStart(2, "0");
                    return (
                      <article
                        key={sec.id}
                        className="scroll-mt-36 py-7 first:pt-6 last:pb-6 sm:py-8"
                      >
                        <p
                          className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                            darkReader ? "text-[#8BD97C]" : "text-[#245A1F]"
                          }`}
                        >
                          Section {num}
                        </p>
                        <h2
                          id={`section-${sec.id}`}
                          data-section-id={sec.id}
                          className={`mt-1.5 text-xl font-bold leading-snug sm:text-2xl ${
                            darkReader ? "text-[#F1F8EB]" : "text-[#0F2E12]"
                          }`}
                        >
                          {sec.title ?? `Section ${idx + 1}`}
                        </h2>

                        <div className="mt-4">
                          <RichText
                            doc={sec.content}
                            termSet={termSet}
                            skipLeadingH1
                            darkSurface={darkReader}
                            onTermSelect={handleTermSelect}
                          />
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                /* CARDS MODE: Directional slide + BlurText section title on Next/Back */
                <div className="py-6">
                  {currentCardSection && (
                    <AnimatedContentSwap
                      swapKey={currentCardSection.id}
                      direction={swapDirection}
                    >
                      <article>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p
                            className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                              darkReader ? "text-[#8BD97C]" : "text-[#245A1F]"
                            }`}
                          >
                            Section {String(activeIndex + 1).padStart(2, "0")}
                          </p>
                          {activeIndex === sections.length - 1 && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                darkReader
                                  ? "bg-[#204225] text-[#DCEBCA]"
                                  : "bg-[#EEF3E9] text-[#245A1F]"
                              }`}
                            >
                              <CheckCircle2
                                className="h-3.5 w-3.5"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                              <span>Final card</span>
                            </span>
                          )}
                        </div>

                        <BlurText
                          as="h2"
                          text={
                            currentCardSection.title ??
                            `Section ${activeIndex + 1}`
                          }
                          triggerKey={currentCardSection.id}
                          className={`mt-2 block text-xl font-bold leading-snug sm:text-2xl ${
                            darkReader ? "text-[#F1F8EB]" : "text-[#0F2E12]"
                          }`}
                        />

                        <div className="mt-4">
                          <RichText
                            doc={currentCardSection.content}
                            termSet={termSet}
                            skipLeadingH1
                            darkSurface={darkReader}
                            onTermSelect={handleTermSelect}
                          />
                        </div>
                      </article>
                    </AnimatedContentSwap>
                  )}

                  {/* Card Stepper Controls */}
                  <div className="mt-8 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => jumpToSection(Math.max(0, activeIndex - 1))}
                      disabled={activeIndex === 0}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 sm:text-sm cursor-pointer ${
                        darkReader
                          ? "border-white/12 bg-[#1B311F] text-[#E6F5DE] hover:bg-[#244029]"
                          : "border-[#c7ddb5] bg-white text-[#0F2E12] hover:bg-[#EEF3E9]"
                      }`}
                    >
                      <ArrowLeft
                        className="h-4 w-4"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Back</span>
                    </button>

                    <span
                      className={`text-xs font-semibold tabular-nums sm:text-sm ${
                        darkReader ? "text-[#A8C293]" : "text-[#606F49]"
                      }`}
                    >
                      Card {activeIndex + 1} of {sections.length}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        jumpToSection(
                          Math.min(sections.length - 1, activeIndex + 1),
                        )
                      }
                      disabled={activeIndex >= sections.length - 1}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#245A1F] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 active:scale-[0.98] hover:bg-[#3F7A2E] disabled:pointer-events-none disabled:opacity-45 sm:text-sm cursor-pointer"
                    >
                      <span>Next</span>
                      <ArrowRight
                        className="h-4 w-4"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              )}
            </AnimatedContentSwap>

            {/* FOOTER NOTE & MODULE PRACTICE / FLASHCARDS CTAs */}
            <div
              className={`border-t pt-6 ${
                darkReader ? "border-white/10" : "border-[#EEF3E9]"
              }`}
            >
              {hasFooterBlocks(effectiveModule.footer) ? (
                <RichText
                  doc={effectiveModule.footer}
                  variant="footer"
                  darkSurface={darkReader}
                />
              ) : (
                <p
                  className={`text-xs leading-relaxed sm:text-sm ${
                    darkReader ? "text-[#A8C293]" : "text-[#606F49]"
                  }`}
                >
                  For study and review. Consult your course materials for
                  further reading.
                </p>
              )}

              <div className="mt-5 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href={`/practice?module=${encodeURIComponent(effectiveModule.slug)}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#245A1F] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 active:scale-[0.98] hover:bg-[#3F7A2E]"
                >
                  <Layers
                    className="h-4 w-4 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Practice this module</span>
                </Link>

                <Link
                  href={`/practice/flashcards?module=${encodeURIComponent(effectiveModule.slug)}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#ddead1] bg-[#F8FAF6] px-5 py-3 text-sm font-semibold text-[#0F2E12] transition-all duration-200 active:scale-[0.98] hover:border-[#87ab69] hover:bg-[#EEF3E9]"
                >
                  <LayoutGrid
                    className="h-4 w-4 shrink-0 text-[#245A1F]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Flashcards</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PORTALED ANIMATED KEY-TERM DEFINITION & CONTEXT MODAL */}
      {hydrated &&
        termModalMounted &&
        selectedTerm &&
        termModalMeta &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pq-term-modal-title"
            className="fixed inset-0 z-[120] flex items-end justify-center p-3 sm:items-center sm:p-6"
          >
            {/* Animated Scrim */}
            <button
              type="button"
              aria-label="Close key term modal"
              onClick={closeTermModal}
              className={`pq-overlay-scrim fixed inset-0 bg-[#071808]/65 transition-opacity duration-220 ease-[var(--pq-ease-out)] cursor-default ${
                termModalVisible ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Animated Modal Card */}
            <div
              className={`pq-term-modal-panel relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border shadow-overlay transition-all duration-260 ease-[var(--pq-ease-spring)] ${
                termModalVisible
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-4 scale-[0.95] opacity-0"
              } ${
                darkReader
                  ? "border-[#8BD97C]/30 bg-[#132616] text-[#ECF6E5]"
                  : "border-[#b3cf99] bg-white text-[#0F2E12]"
              }`}
            >
              {/* Top Decorative Botanical Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#245A1F] via-[#59B04E] to-[#A9C78B]" />

              <div className="p-5 sm:p-6">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${
                          darkReader
                            ? "bg-[#204225] text-[#9BE086]"
                            : "bg-[#EEF3E9] text-[#245A1F]"
                        }`}
                      >
                        <BookMarked
                          className="h-3.5 w-3.5"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>Key Term</span>
                      </span>

                      {termModalMeta.termSection && (
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            darkReader
                              ? "border-white/12 bg-[#1A331E] text-[#CFE1B9]"
                              : "border-[#ddead1] bg-[#F8FAF6] text-[#4b6043]"
                          }`}
                        >
                          Section {String(termModalMeta.termSectionIdx + 1).padStart(2, "0")}
                          {termModalMeta.termSection.title
                            ? ` · ${termModalMeta.termSection.title}`
                            : ""}
                        </span>
                      )}
                    </div>

                    <AnimatedContentSwap
                      swapKey={selectedTerm.normalized}
                      direction="fade"
                    >
                      <h3
                        id="pq-term-modal-title"
                        className={`mt-3 break-words text-xl font-bold leading-snug sm:text-2xl ${
                          darkReader ? "text-white" : "text-[#0F2E12]"
                        }`}
                      >
                        {selectedTerm.term}
                      </h3>
                    </AnimatedContentSwap>
                  </div>

                  <button
                    type="button"
                    onClick={closeTermModal}
                    aria-label="Close definition modal"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-150 active:scale-95 cursor-pointer ${
                      darkReader
                        ? "border-white/12 bg-[#1B331F] text-[#CFE1B9] hover:bg-[#25452A] hover:text-white"
                        : "border-[#c7ddb5] bg-[#F8FAF6] text-[#4b6043] hover:bg-[#EEF3E9] hover:text-[#0F2E12]"
                    }`}
                  >
                    <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </div>

                {/* Body: Definition + Module Context */}
                <AnimatedContentSwap
                  swapKey={`${selectedTerm.normalized}-body`}
                  direction="fade"
                  className="mt-4 space-y-3.5"
                >
                  {/* Definition Box */}
                  <div
                    className={`rounded-2xl border p-4 ${
                      darkReader
                        ? "border-white/10 bg-[#1A311E]"
                        : "border-[#ddead1] bg-[#F8FAF6]"
                    }`}
                  >
                    <p
                      className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                        darkReader ? "text-[#9BE086]" : "text-[#245A1F]"
                      }`}
                    >
                      Definition
                    </p>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed sm:text-[15px] ${
                        darkReader ? "text-[#ECF6E5]" : "text-[#132A13]"
                      }`}
                    >
                      {selectedTerm.definition ??
                        selectedTerm.sentence ??
                        "Key psychological concept highlighted in this module and included in your practice & flashcard pool."}
                    </p>
                  </div>

                  {/* Module Context Box */}
                  {(selectedTerm.sentence || termModalMeta.termSection) && (
                    <div
                      className={`rounded-2xl border p-4 ${
                        darkReader
                          ? "border-[#8BD97C]/20 bg-[#162B19]"
                          : "border-[#c7ddb5] bg-[#EEF3E9]/70"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p
                          className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                            darkReader ? "text-[#A9C78B]" : "text-[#3F7A2E]"
                          }`}
                        >
                          In Module Context
                        </p>
                        {termModalMeta.termSectionIdx >= 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              closeTermModal();
                              jumpToSection(termModalMeta.termSectionIdx);
                            }}
                            className={`inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer ${
                              darkReader ? "text-[#9BE086]" : "text-[#245A1F]"
                            }`}
                          >
                            <span>Jump to section</span>
                            <ArrowRight
                              className="h-3 w-3"
                              strokeWidth={2.2}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>

                      {selectedTerm.sentence ? (
                        <p
                          className={`mt-1.5 text-xs italic leading-relaxed sm:text-sm ${
                            darkReader ? "text-[#CFE1B9]" : "text-[#2F3E2B]"
                          }`}
                        >
                          &ldquo;{selectedTerm.sentence}&rdquo;
                        </p>
                      ) : (
                        <p
                          className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                            darkReader ? "text-[#CFE1B9]" : "text-[#2F3E2B]"
                          }`}
                        >
                          Appears in{" "}
                          <span className="font-semibold">
                            {termModalMeta.termSection?.title ??
                              `Section ${termModalMeta.termSectionIdx + 1}`}
                          </span>{" "}
                          of{" "}
                          <span className="font-semibold">
                            {effectiveModule.title}
                          </span>
                          .
                        </p>
                      )}
                    </div>
                  )}
                </AnimatedContentSwap>

                {/* Modal Footer: Prev/Next Term + Review in Flashcards */}
                <div
                  className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
                    darkReader ? "border-white/10" : "border-[#EEF3E9]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {termModalMeta.prevTerm && (
                      <button
                        type="button"
                        onClick={() =>
                          termModalMeta.prevTerm &&
                          handleTermSelect(
                            termModalMeta.prevTerm.normalized,
                            termModalMeta.prevTerm.term,
                          )
                        }
                        className={`inline-flex h-9 items-center gap-1 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                          darkReader
                            ? "border-white/12 bg-[#1A311E] text-[#DCEBCA] hover:bg-[#244229]"
                            : "border-[#ddead1] bg-[#F8FAF6] text-[#0F2E12] hover:bg-[#EEF3E9]"
                        }`}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        <span>Prev term</span>
                      </button>
                    )}
                    {termModalMeta.nextTerm && (
                      <button
                        type="button"
                        onClick={() =>
                          termModalMeta.nextTerm &&
                          handleTermSelect(
                            termModalMeta.nextTerm.normalized,
                            termModalMeta.nextTerm.term,
                          )
                        }
                        className={`inline-flex h-9 items-center gap-1 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                          darkReader
                            ? "border-white/12 bg-[#1A311E] text-[#DCEBCA] hover:bg-[#244229]"
                            : "border-[#ddead1] bg-[#F8FAF6] text-[#0F2E12] hover:bg-[#EEF3E9]"
                        }`}
                      >
                        <span>Next term</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <Link
                    href={`/practice/flashcards?module=${encodeURIComponent(effectiveModule.slug)}`}
                    onClick={closeTermModal}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#245A1F] px-3.5 text-xs font-semibold text-white transition-all active:scale-[0.98] hover:bg-[#3F7A2E]"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>Study Flashcard</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
