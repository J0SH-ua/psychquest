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
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Layers,
  LayoutGrid,
  List,
  Tag,
  X,
} from "lucide-react";
import { ReadingTracker } from "@/components/module/ReadingTracker";
import { RichText } from "@/components/module/RichText";
import { AnimatedSelect } from "@/components/ui/AnimatedSelect";
import {
  AnimatedContentSwap,
  BlurText,
  CountUp,
  GlidingTabs,
} from "@/components/ui/MotionPrimitives";
import type { DocNode } from "@/lib/content/schema";
import type {
  EnrichedReaderModule,
  ReaderKeyTerm,
  ReaderPeerModule,
} from "@/lib/data/study";
import { getPreviewUploadedModules } from "@/lib/preview-store";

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
  isPreviewMode,
  adminPreviewBackHref,
}: {
  module: EnrichedReaderModule;
  peerModules?: ReaderPeerModule[];
  requestedSlug?: string;
  initialSectionId?: string;
  initialViewMode?: "full" | "cards";
  isPreviewMode: boolean;
  adminPreviewBackHref?: string;
}) {
  const hydrated = useHydrated();
  const router = useRouter();

  // Hydrate custom uploaded module in preview mode if requestedSlug matches localStorage
  const customUploadedList = useMemo(
    () => (isPreviewMode && hydrated ? getPreviewUploadedModules() : []),
    [hydrated, isPreviewMode],
  );

  const effectiveModule = useMemo<EnrichedReaderModule>(() => {
    if (!isPreviewMode || !hydrated) return serverModule;
    const slugToCheck = requestedSlug ?? serverModule.slug;
    const uploaded = customUploadedList.find(
      (u) => u.slug === slugToCheck || u.id === serverModule.id,
    );
    if (!uploaded) return serverModule;

    return {
      id: uploaded.id,
      slug: uploaded.slug,
      title: uploaded.title,
      subtitle: uploaded.subtitle,
      subject_id: "sub-uploaded",
      difficulty: uploaded.difficulty,
      year_levels: uploaded.year_levels,
      exam_periods: uploaded.exam_periods,
      cover_path: null,
      footer: null,
      status: uploaded.status,
      question_mix: "auto_and_manual",
      published_at: uploaded.created_at,
      deleted_at: null,
      editing_by: null,
      editing_heartbeat_at: null,
      created_at: uploaded.created_at,
      updated_at: uploaded.created_at,
      subject: {
        id: "sub-uploaded",
        name: uploaded.subjectName,
        category: { id: "cat-uploaded", name: uploaded.categoryName },
      },
      authors: uploaded.authors.map((name, position) => ({ name, position })),
      tags: uploaded.tags.map((name, idx) => ({
        id: `up-tag-${idx}`,
        name,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
      })),
      sections: uploaded.sections,
      termNormalized: uploaded.terms.map((t) => t.normalized),
      progress: { percent: 0, last_section_id: null },
      keyTerms: uploaded.terms,
    };
  }, [customUploadedList, hydrated, isPreviewMode, requestedSlug, serverModule]);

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
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [swapDirection, setSwapDirection] = useState<"forward" | "backward">(
    "forward",
  );
  const [maxReachedIndex, setMaxReachedIndex] = useState<number>(initialIndex);
  const [selectedTerm, setSelectedTerm] = useState<ReaderKeyTerm | null>(null);
  const [showGlossary, setShowGlossary] = useState(false);

  // Left-side TOC gliding & delayed hover state (matches Profile UserMenu)
  const [tocEntered, setTocEntered] = useState(false);
  const [tocHoverIdx, setTocHoverIdx] = useState<number | null>(null);
  const tocGlidePillRef = useRef<HTMLSpanElement | null>(null);
  const tocItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tocEnterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tocLeaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setTocEntered(true));
    return () => {
      cancelAnimationFrame(raf);
      if (tocEnterTimerRef.current) clearTimeout(tocEnterTimerRef.current);
      if (tocLeaveTimerRef.current) clearTimeout(tocLeaveTimerRef.current);
    };
  }, []);

  const tocTargetIdx = tocHoverIdx !== null ? tocHoverIdx : activeIndex;

  useLayoutEffect(() => {
    const pill = tocGlidePillRef.current;
    if (!pill) return;
    if (tocHoverIdx === null || tocHoverIdx === activeIndex) {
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
  }, [tocHoverIdx, activeIndex, tocEntered, sections.length]);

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
    if (viewMode !== "full" || sections.length === 0) return;

    const updateActiveOnScroll = () => {
      const anchor = 180;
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

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveOnScroll);
  }, [sections, viewMode]);

  const jumpToSection = useCallback(
    (index: number) => {
      setSwapDirection(index >= activeIndex ? "forward" : "backward");
      setActiveIndex(index);
      setMaxReachedIndex((prev) => Math.max(prev, index));
      if (viewMode === "full") {
        const target = sections[index];
        if (!target) return;
        const el = document.getElementById(`section-${target.id}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    [activeIndex, sections, viewMode],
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

  const handleTermSelect = useCallback(
    (normalized: string, rawText: string) => {
      const match = termsByNormalized.get(normalized) ?? {
        id: normalized,
        section_id: activeSectionId ?? "",
        term: rawText,
        normalized,
        definition: null,
        sentence: null,
      };
      setSelectedTerm(match);
    },
    [activeSectionId, termsByNormalized],
  );

  const subjectBadge =
    effectiveModule.subject?.name ??
    effectiveModule.subject?.category?.name ??
    "Psychology Module";

  const currentCardSection = sections[activeIndex] ?? null;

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

  return (
    <div className="w-full max-w-full overflow-x-clip bg-[#EEF3E9]/55 pb-10 sm:pb-16">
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
            className="rounded-3xl border border-[#3F7A2E]/55 bg-[#163B19] p-5 shadow-card sm:p-8"
          >
            <span className="inline-flex items-center rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12]">
              {subjectBadge}
            </span>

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
            className="min-w-0 rounded-3xl border border-[#ddead1] bg-white p-4 shadow-card sm:p-5 lg:sticky lg:top-22 lg:col-span-4"
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <h2 className="text-sm font-bold text-[#0F2E12]">
                In this module
              </h2>
              <span className="text-[11px] font-semibold text-[#606F49]">
                {sections.length}{" "}
                {sections.length === 1 ? "section" : "sections"}
              </span>
            </div>

            {sections.length === 0 ? (
              <p className="mt-3 px-1 text-xs text-[#606F49]">
                No sections published yet.
              </p>
            ) : (
              <ol
                onMouseLeave={handleTocLeave}
                className="relative mt-3 space-y-1"
              >
                {/* Gliding hover highlight pill */}
                <span
                  ref={tocGlidePillRef}
                  aria-hidden="true"
                  style={{ opacity: 0, height: 0 }}
                  className="pointer-events-none absolute inset-x-0 top-0 rounded-xl border border-[#c7ddb5]/75 bg-[#EEF3E9] transition-[transform,height,opacity] duration-220 ease-[var(--pq-ease-out)]"
                />

                {sections.map((sec, idx) => {
                  const isActive = idx === activeIndex;
                  const isHovered = tocTargetIdx === idx && !isActive;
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
                        aria-current={isActive ? "step" : undefined}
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
                            ? "bg-[#245A1F] font-semibold text-white shadow-2xs"
                            : isHovered
                              ? "font-medium text-[#0F2E12]"
                              : "font-medium text-[#4b6043]"
                        }`}
                      >
                        <span
                          className={`shrink-0 text-xs font-bold ${
                            isActive ? "text-[#DCEBCA]" : "text-[#3F7A2E]"
                          }`}
                        >
                          {num}
                        </span>
                        <span className="min-w-0 flex-1 break-words leading-snug">
                          {sec.title ?? `Section ${idx + 1}`}
                        </span>
                        <ChevronRight
                          className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 ${
                            isActive
                              ? "text-[#DCEBCA] opacity-100"
                              : isHovered
                                ? "translate-x-0.5 text-[#3F7A2E] opacity-100"
                                : "text-[#728359] opacity-0 group-hover:opacity-70"
                          }`}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}

            {/* Quick Key-Terms Count & Animated Toggle */}
            {effectiveModule.keyTerms.length > 0 && (
              <div className="mt-4 border-t border-[#EEF3E9] pt-3.5">
                <button
                  type="button"
                  onClick={() => setShowGlossary((v) => !v)}
                  aria-expanded={showGlossary}
                  className="flex min-h-10 w-full items-center justify-between rounded-xl border border-[#ddead1] bg-[#F8FAF6] px-3.5 py-2 text-xs font-semibold text-[#245A1F] transition-colors hover:bg-[#EEF3E9] cursor-pointer"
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
                    <span className="rounded-full bg-[#245A1F] px-2 py-0.5 text-[10.5px] font-bold text-white">
                      {effectiveModule.keyTerms.length}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#245A1F] transition-transform duration-250 ease-[var(--pq-ease-out)] ${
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
          <div className="min-w-0 rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-8 lg:col-span-8">
            {/* Sticky Reading Progress + Gliding View Mode Switcher */}
            <div className="pq-sticky-handoff border-b border-[#EEF3E9] bg-white/95 pb-4 pt-1 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#606F49] sm:text-sm">
                  Reading progress
                </span>
                <div className="h-2 max-w-44 flex-1 overflow-hidden rounded-full bg-[#EEF3E9]">
                  <div
                    className="h-full rounded-full bg-[#3F7A2E] transition-all duration-350 ease-[var(--pq-ease-out)]"
                    style={{ width: `${computedPercent}%` }}
                  />
                </div>
                <CountUp
                  value={computedPercent}
                  suffix="%"
                  className="text-xs font-bold text-[#0F2E12] sm:text-sm"
                />
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                <GlidingTabs
                  ariaLabel="Reading layout mode"
                  variant="light"
                  items={viewTabs}
                  value={viewMode}
                  onChange={setViewMode}
                />

                {effectiveModule.keyTerms.length > 0 && (
                  <span className="text-[11px] font-medium text-[#606F49]">
                    Tap any highlighted term for its study note
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Selected Key-Term Study Popover */}
            {selectedTerm && (
              <AnimatedContentSwap
                swapKey={selectedTerm.normalized}
                direction="fade"
                className="mt-5 rounded-2xl border border-[#b3cf99] bg-[#EEF3E9] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#245A1F]">
                      <BookMarked
                        className="h-3.5 w-3.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Key Term</span>
                    </span>
                    <BlurText
                      as="h3"
                      text={selectedTerm.term}
                      triggerKey={selectedTerm.normalized}
                      className="mt-1 block text-base font-bold text-[#0F2E12]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTerm(null)}
                    aria-label="Close key term note"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#c7ddb5] bg-white text-[#4b6043] transition-colors hover:bg-[#F4F7F1] cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#2F3E2B] sm:text-sm">
                  {selectedTerm.definition ??
                    selectedTerm.sentence ??
                    "Included in your module Leitner flashcard deck and practice pool."}
                </p>
              </AnimatedContentSwap>
            )}

            {/* Smoothly Animated Expandable Module Glossary Drawer */}
            {effectiveModule.keyTerms.length > 0 && (
              <div
                data-open={showGlossary ? "true" : "false"}
                className="pq-collapse-grid"
              >
                <div className="pq-collapse-inner">
                  <div className="mt-5 rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#0F2E12]">
                        Module Key Terms ({effectiveModule.keyTerms.length})
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowGlossary(false)}
                        className="text-xs font-semibold text-[#245A1F] hover:underline cursor-pointer"
                      >
                        Hide list
                      </button>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {effectiveModule.keyTerms.map((kt) => (
                        <div
                          key={kt.id}
                          className="rounded-xl border border-[#ddead1] bg-white p-3"
                        >
                          <p className="text-xs font-bold text-[#0F2E12]">
                            {kt.term}
                          </p>
                          {(kt.definition || kt.sentence) && (
                            <p className="mt-1 text-xs leading-relaxed text-[#606F49]">
                              {kt.definition ?? kt.sentence}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* READING BODY: Animated swap between Full Page & Section Cards */}
            <AnimatedContentSwap
              swapKey={`${effectiveModule.id}::${viewMode}`}
              direction="fade"
            >
              {sections.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#606F49]">
                  This module does not have any published reading sections yet.
                </div>
              ) : viewMode === "full" ? (
                <div className="divide-y divide-[#EEF3E9]">
                  {sections.map((sec, idx) => {
                    const num = String(idx + 1).padStart(2, "0");
                    return (
                      <article
                        key={sec.id}
                        className="scroll-mt-36 py-7 first:pt-6 last:pb-6 sm:py-8"
                      >
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#245A1F]">
                          Section {num}
                        </p>
                        <h2
                          id={`section-${sec.id}`}
                          data-section-id={sec.id}
                          className="mt-1.5 text-xl font-bold leading-snug text-[#0F2E12] sm:text-2xl"
                        >
                          {sec.title ?? `Section ${idx + 1}`}
                        </h2>

                        <div className="mt-4">
                          <RichText
                            doc={sec.content}
                            termSet={termSet}
                            skipLeadingH1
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
                          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#245A1F]">
                            Section {String(activeIndex + 1).padStart(2, "0")}
                          </p>
                          {activeIndex === sections.length - 1 && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF3E9] px-2.5 py-0.5 text-[11px] font-semibold text-[#245A1F]">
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
                          className="mt-2 block text-xl font-bold leading-snug text-[#0F2E12] sm:text-2xl"
                        />

                        <div className="mt-4">
                          <RichText
                            doc={currentCardSection.content}
                            termSet={termSet}
                            skipLeadingH1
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
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c7ddb5] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2E12] transition-all duration-200 active:scale-[0.98] hover:bg-[#EEF3E9] disabled:pointer-events-none disabled:opacity-45 sm:text-sm cursor-pointer"
                    >
                      <ArrowLeft
                        className="h-4 w-4"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Back</span>
                    </button>

                    <span className="text-xs font-semibold tabular-nums text-[#606F49] sm:text-sm">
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
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#245A1F] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 active:scale-[0.98] hover:bg-[#3F7A2E] disabled:pointer-events-none disabled:opacity-45 sm:text-sm cursor-pointer"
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
            <div className="border-t border-[#EEF3E9] pt-6">
              {hasFooterBlocks(effectiveModule.footer) ? (
                <RichText doc={effectiveModule.footer} variant="footer" />
              ) : (
                <p className="text-xs leading-relaxed text-[#606F49] sm:text-sm">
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
    </div>
  );
}
