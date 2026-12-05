"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Layers,
  LayoutGrid,
  List,
  Tag,
  X,
} from "lucide-react";
import { ReadingTracker } from "@/components/module/ReadingTracker";
import { RichText } from "@/components/module/RichText";
import type { DocNode } from "@/lib/content/schema";
import type { EnrichedReaderModule, ReaderKeyTerm } from "@/lib/data/study";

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
  return Boolean(d && d.type === "doc" && Array.isArray(d.content) && d.content.length > 0);
}

export function ModuleReaderClient({
  module,
  initialSectionId,
  initialViewMode = "full",
  isPreviewMode,
  adminPreviewBackHref,
}: {
  module: EnrichedReaderModule;
  initialSectionId?: string;
  initialViewMode?: "full" | "cards";
  isPreviewMode: boolean;
  adminPreviewBackHref?: string;
}) {
  const sections = module.sections;
  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);

  const initialIndex = useMemo(() => {
    const targetId = initialSectionId ?? module.progress?.last_section_id;
    if (!targetId) return 0;
    const found = sections.findIndex((s) => s.id === targetId);
    return found >= 0 ? found : 0;
  }, [initialSectionId, module.progress?.last_section_id, sections]);

  const [viewMode, setViewMode] = useState<"full" | "cards">(initialViewMode);
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [maxReachedIndex, setMaxReachedIndex] = useState<number>(initialIndex);
  const [selectedTerm, setSelectedTerm] = useState<ReaderKeyTerm | null>(null);
  const [showGlossary, setShowGlossary] = useState(false);

  const termSet = useMemo(
    () => new Set(module.termNormalized),
    [module.termNormalized],
  );

  const termsByNormalized = useMemo(() => {
    const map = new Map<string, ReaderKeyTerm>();
    for (const t of module.keyTerms) {
      if (!map.has(t.normalized)) map.set(t.normalized, t);
    }
    return map;
  }, [module.keyTerms]);

  const activeSectionId = sections[activeIndex]?.id;

  // Compute live reading progress percentage (monotonically respects saved progress)
  const computedPercent = useMemo(() => {
    const saved = module.progress?.percent ?? 0;
    if (sections.length === 0) return saved;
    const live = Math.round(((maxReachedIndex + 1) / sections.length) * 100);
    return Math.max(saved, Math.min(100, live));
  }, [maxReachedIndex, module.progress?.percent, sections.length]);

  // Scroll to deep-linked `?s=sectionId` on initial mount in full-page mode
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

  // Scroll-spy active section in Full Page mode so "In this module" updates live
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
    [sections, viewMode],
  );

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
    module.subject?.name ??
    module.subject?.category?.name ??
    "Psychology Module";

  const currentCardSection = sections[activeIndex] ?? null;

  return (
    <div className="w-full max-w-full overflow-x-clip bg-[#EEF3E9]/55 pb-10 sm:pb-16">
      {/* Automatic debounced progress persistence via saveReadingProgress */}
      {sections.length > 0 && (
        <ReadingTracker
          moduleId={module.id}
          sectionIds={sectionIds}
          currentSectionId={activeSectionId}
          disabled={isPreviewMode}
        />
      )}

      {/* DARK MOSS MODULE HERO HEADER (Inspired by Module reading.png + Pattern 6 Parallax) */}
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

        <div className="relative mx-auto max-w-6xl space-y-4">
          {/* Back to library / editor link */}
          <div>
            <Link
              href={adminPreviewBackHref ?? "/study"}
              className="inline-flex min-h-9 items-center gap-2 rounded-xl px-1 py-1 text-xs font-semibold text-[#87ab69] transition-colors hover:text-[#DCEBCA] sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>{adminPreviewBackHref ? "Back to module editor" : "Back to library"}</span>
            </Link>
          </div>

          {/* Rounded Elevated Dark Module Identity Card (Module reading.png top card) */}
          <div
            data-sr="up"
            className="rounded-3xl border border-[#3F7A2E]/55 bg-[#163B19] p-5 shadow-card sm:p-8"
          >
            <span className="inline-flex items-center rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12]">
              {subjectBadge}
            </span>

            <h1 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              {module.title}
            </h1>

            {module.subtitle && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CFE1B9] sm:text-base">
                {module.subtitle}
              </p>
            )}

            {module.authors.length > 0 && (
              <p className="mt-1.5 text-xs font-medium text-[#A9C78B]">
                By {module.authors.map((a) => a.name).join(", ")}
              </p>
            )}

            {/* Metadata & Tag Pills (Difficulty, Year Levels, Exam Periods, + Lucide Tag chips) */}
            <div className="mt-5 flex flex-wrap gap-2">
              {module.difficulty && (
                <span className="inline-flex items-center rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12]">
                  {capitalize(module.difficulty)}
                </span>
              )}
              {module.year_levels.map((yr) => (
                <span
                  key={yr}
                  className="inline-flex items-center rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12]"
                >
                  {formatOrdinalYear(yr)}
                </span>
              ))}
              {module.exam_periods.map((ep) => (
                <span
                  key={ep}
                  className="inline-flex items-center rounded-full bg-[#E6F0DF] px-3.5 py-1 text-xs font-semibold text-[#0F2E12]"
                >
                  {capitalize(ep)}
                </span>
              ))}
              {module.tags.map((tag) => (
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

      {/* READER WORKSPACE: Stacked Rounded Cards on Mobile (Module reading.png) -> 12-Col Sticky TOC on lg+ */}
      <div className="relative z-10 mx-auto mt-4 max-w-6xl px-4 sm:-mt-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
          {/* "IN THIS MODULE" CARD (Mobile top card -> Desktop sticky sidebar; full solid pill active signifier, zero left border) */}
          <aside
            data-sr="up"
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
              <ol className="mt-3 space-y-1">
                {sections.map((sec, idx) => {
                  const isActive = idx === activeIndex;
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => jumpToSection(idx)}
                        aria-current={isActive ? "step" : undefined}
                        className={`flex min-h-11 w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors duration-200 cursor-pointer ${
                          isActive
                            ? "bg-[#245A1F] font-semibold text-white"
                            : "font-medium text-[#4b6043] hover:bg-[#F4F7F1] hover:text-[#0F2E12]"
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
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}

            {/* Quick Key-Terms Count & Toggle */}
            {module.keyTerms.length > 0 && (
              <div className="mt-4 border-t border-[#EEF3E9] pt-3.5">
                <button
                  type="button"
                  onClick={() => setShowGlossary((v) => !v)}
                  aria-expanded={showGlossary}
                  className="flex min-h-10 w-full items-center justify-between rounded-xl border border-[#ddead1] bg-[#F8FAF6] px-3.5 py-2 text-xs font-semibold text-[#245A1F] transition-colors hover:bg-[#EEF3E9] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookMarked className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    <span>Key terms in module</span>
                  </span>
                  <span className="rounded-full bg-[#245A1F] px-2 py-0.5 text-[10.5px] font-bold text-white">
                    {module.keyTerms.length}
                  </span>
                </button>
              </div>
            )}
          </aside>

          {/* MAIN READING SURFACE CARD (Module reading.png primary white sheet) */}
          <div className="min-w-0 rounded-3xl border border-[#ddead1] bg-white p-5 shadow-card sm:p-8 lg:col-span-8">
            {/* Pattern 1: Sticky Reading Progress + Full-page / Cards Switcher */}
            <div className="pq-sticky-handoff border-b border-[#EEF3E9] bg-white/95 pb-4 pt-1 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#606F49] sm:text-sm">
                  Reading progress
                </span>
                <div className="h-2 max-w-44 flex-1 overflow-hidden rounded-full bg-[#EEF3E9]">
                  <div
                    className="h-full rounded-full bg-[#3F7A2E] transition-all duration-300"
                    style={{ width: `${computedPercent}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-[#0F2E12] sm:text-sm">
                  {computedPercent}%
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                <div
                  role="tablist"
                  aria-label="Reading layout mode"
                  className="inline-flex items-center rounded-xl bg-[#E8F1E3] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "full"}
                    onClick={() => setViewMode("full")}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer sm:text-sm ${
                      viewMode === "full"
                        ? "bg-[#245A1F] text-white shadow-2xs"
                        : "text-[#0F2E12] hover:text-[#245A1F]"
                    }`}
                  >
                    <List className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Full page</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "cards"}
                    onClick={() => setViewMode("cards")}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer sm:text-sm ${
                      viewMode === "cards"
                        ? "bg-[#245A1F] text-white shadow-2xs"
                        : "text-[#0F2E12] hover:text-[#245A1F]"
                    }`}
                  >
                    <LayoutGrid
                      className="h-4 w-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>Cards</span>
                  </button>
                </div>

                {module.keyTerms.length > 0 && (
                  <span className="text-[11px] font-medium text-[#606F49]">
                    Tap any highlighted term for its study note
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Selected Key-Term Study Popover */}
            {selectedTerm && (
              <div
                role="region"
                aria-label={`Key term: ${selectedTerm.term}`}
                className="mt-5 rounded-2xl border border-[#b3cf99] bg-[#EEF3E9] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#245A1F]">
                      <BookMarked className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Key Term</span>
                    </span>
                    <h3 className="mt-1 text-base font-bold text-[#0F2E12]">
                      {selectedTerm.term}
                    </h3>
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
              </div>
            )}

            {/* Expandable Module Glossary Drawer */}
            {showGlossary && module.keyTerms.length > 0 && (
              <div className="mt-5 rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0F2E12]">
                    Module Key Terms ({module.keyTerms.length})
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
                  {module.keyTerms.map((kt) => (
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
            )}

            {/* READING BODY: FULL PAGE vs SECTION CARDS */}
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
              /* CARDS MODE (Inspired by Reading Cards.png: clean open section + Back / Card X of Y / Next) */
              <div className="py-6">
                {currentCardSection && (
                  <article key={currentCardSection.id}>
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

                    <h2 className="mt-2 text-xl font-bold leading-snug text-[#0F2E12] sm:text-2xl">
                      {currentCardSection.title ?? `Section ${activeIndex + 1}`}
                    </h2>

                    <div className="mt-4">
                      <RichText
                        doc={currentCardSection.content}
                        termSet={termSet}
                        skipLeadingH1
                        onTermSelect={handleTermSelect}
                      />
                    </div>
                  </article>
                )}

                {/* Card Stepper Controls (Reading Cards.png: Back | Card 1 of 2 | Next) */}
                <div className="mt-8 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => jumpToSection(Math.max(0, activeIndex - 1))}
                    disabled={activeIndex === 0}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c7ddb5] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2E12] transition-colors hover:bg-[#EEF3E9] disabled:pointer-events-none disabled:opacity-45 sm:text-sm cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Back</span>
                  </button>

                  <span className="text-xs font-medium text-[#606F49] sm:text-sm">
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
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#245A1F] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3F7A2E] disabled:pointer-events-none disabled:opacity-45 sm:text-sm cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* FOOTER NOTE & MODULE PRACTICE / FLASHCARDS CTAs (Module reading.png bottom block) */}
            <div className="border-t border-[#EEF3E9] pt-6">
              {hasFooterBlocks(module.footer) ? (
                <RichText doc={module.footer} variant="footer" />
              ) : (
                <p className="text-xs leading-relaxed text-[#606F49] sm:text-sm">
                  For study and review. Consult your course materials for
                  further reading.
                </p>
              )}

              <div className="mt-5 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href={`/practice?module=${encodeURIComponent(module.slug)}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#245A1F] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 active:scale-[0.98] hover:bg-[#3F7A2E]"
                >
                  <Layers className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>Practice this module</span>
                </Link>

                <Link
                  href={`/practice/flashcards?module=${encodeURIComponent(module.slug)}`}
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
