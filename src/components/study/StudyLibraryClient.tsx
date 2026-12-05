"use client";

import React, { useCallback, useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  FileText,
  Loader2,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import type { StudyLibraryPayload } from "@/lib/data/study";
import type { DifficultyLevel, ExamPeriod } from "@/types/db";
import { SnippetText } from "./SnippetText";
import { StudyModuleCard } from "./StudyModuleCard";

export type StudyFilterState = {
  q: string;
  category: string;
  subject: string;
  tag: string;
  difficulty: string;
  exam: string;
  sort: "newest" | "az";
};

const LEVEL_OPTIONS: { value: DifficultyLevel; label: string }[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const EXAM_OPTIONS: { value: ExamPeriod | ""; label: string }[] = [
  { value: "", label: "All exams" },
  { value: "prelims", label: "Prelims" },
  { value: "midterms", label: "Midterms" },
  { value: "finals", label: "Finals" },
];

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative min-w-0">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-11 w-full appearance-none rounded-xl border bg-white pl-3.5 pr-9 text-sm transition-colors focus:border-[#3F7A2E] focus:outline-none focus:ring-2 focus:ring-[#A9C78B]/50 cursor-pointer ${
          value
            ? "border-[#87ab69] font-semibold text-[#0F2E12]"
            : "border-[#ddead1] font-medium text-[#2F3E2B]"
        }`}
      >
        {options.map((opt) => (
          <option key={opt.value || "__all"} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#606F49]"
        strokeWidth={2}
        aria-hidden="true"
      />
    </div>
  );
}

export function StudyLibraryClient({
  data,
  initialFilters,
}: {
  data: StudyLibraryPayload;
  initialFilters: StudyFilterState;
}) {
  const router = useRouter();
  const pathname = usePathname() || "/study";
  const [isPending, startTransition] = useTransition();
  const [searchText, setSearchText] = useState(initialFilters.q);

  const applyFilters = useCallback(
    (patch: Partial<StudyFilterState>) => {
      const next: StudyFilterState = { ...initialFilters, ...patch };
      const params = new URLSearchParams();
      if (next.q.trim()) params.set("q", next.q.trim());
      if (next.category) params.set("category", next.category);
      if (next.subject) params.set("subject", next.subject);
      if (next.tag) params.set("tag", next.tag);
      if (next.difficulty) params.set("difficulty", next.difficulty);
      if (next.exam) params.set("exam", next.exam);
      if (next.sort === "az") params.set("sort", "az");

      const qs = params.toString();
      startTransition(() => {
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    },
    [initialFilters, pathname, router],
  );

  // Debounce live search typing so module titles & section text filter smoothly
  useEffect(() => {
    const trimmed = searchText.trim();
    if (trimmed === initialFilters.q.trim()) return;
    const timer = window.setTimeout(() => {
      applyFilters({ q: trimmed });
    }, 280);
    return () => window.clearTimeout(timer);
  }, [searchText, initialFilters.q, applyFilters]);

  const selectedCategoryObj = data.categories.find(
    (c) => c.slug === initialFilters.category,
  );
  const visibleSubjects = selectedCategoryObj
    ? data.subjects.filter((s) => s.category_id === selectedCategoryObj.id)
    : data.subjects;

  const hasActiveFilters = Boolean(
    searchText.trim() ||
      initialFilters.q ||
      initialFilters.category ||
      initialFilters.subject ||
      initialFilters.tag ||
      initialFilters.difficulty ||
      initialFilters.exam ||
      initialFilters.sort !== "newest",
  );

  const handleClearFilters = () => {
    setSearchText("");
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* FILTER & SEARCH SURFACE (Inspired by StudyPageandSearch.png + Kole Jain 4pt whitespace) */}
      <div
        data-sr="up"
        className="rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-3.5 shadow-news sm:rounded-3xl sm:p-5"
      >
        {/* Search Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applyFilters({ q: searchText });
          }}
          className="relative flex h-12 w-full items-center gap-2 rounded-xl border border-[#ddead1] bg-white px-3.5 transition-all duration-150 focus-within:border-[#3F7A2E] focus-within:ring-2 focus-within:ring-[#A9C78B]/50 sm:h-11"
        >
          <Search
            className="h-4 w-4 shrink-0 text-[#606F49]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <label htmlFor="study-library-search" className="sr-only">
            Search titles or module text
          </label>
          <input
            id="study-library-search"
            type="search"
            enterKeyHint="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search titles or module text..."
            className="w-0 min-w-0 flex-1 bg-transparent text-base text-[#0F2E12] placeholder:text-[#728359] focus:outline-none sm:text-sm"
          />
          {isPending && (
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin text-[#3F7A2E]"
              strokeWidth={2}
              aria-hidden="true"
            />
          )}
          {searchText && (
            <button
              type="button"
              onClick={() => {
                setSearchText("");
                applyFilters({ q: "" });
              }}
              aria-label="Clear search query"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#606F49] transition-colors hover:bg-[#EEF3E9] hover:text-[#0F2E12] cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </form>

        {/* 4 Taxonomy Select Dropdowns (Stacked on mobile -> 2x2 sm -> 4-col lg) */}
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect
            id="study-filter-category"
            label="Category"
            value={initialFilters.category}
            onChange={(category) => {
              // Reset subject if switching category
              applyFilters({ category, subject: "" });
            }}
            options={[
              { value: "", label: "All categories" },
              ...data.categories.map((c) => ({ value: c.slug, label: c.name })),
            ]}
          />

          <FilterSelect
            id="study-filter-subject"
            label="Subject"
            value={initialFilters.subject}
            onChange={(subject) => applyFilters({ subject })}
            options={[
              { value: "", label: "All subjects" },
              ...visibleSubjects.map((s) => ({ value: s.id, label: s.name })),
            ]}
          />

          <FilterSelect
            id="study-filter-tag"
            label="Tag"
            value={initialFilters.tag}
            onChange={(tag) => applyFilters({ tag })}
            options={[
              { value: "", label: "All tags" },
              ...data.tags.map((t) => ({ value: t.slug, label: t.name })),
            ]}
          />

          <FilterSelect
            id="study-filter-level"
            label="Difficulty level"
            value={initialFilters.difficulty}
            onChange={(difficulty) => applyFilters({ difficulty })}
            options={[
              { value: "", label: "All levels" },
              ...LEVEL_OPTIONS,
            ]}
          />
        </div>

        {/* Pattern 2: Scroll-Snap Exam Period & Sort Rail */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6EFE0] pt-3">
          <div
            role="group"
            aria-label="Exam period filter"
            className="pq-scroll-x pq-snap-x flex max-w-full min-w-0 items-center gap-1.5 pb-1 sm:pb-0"
          >
            {EXAM_OPTIONS.map((ep) => {
              const active = initialFilters.exam === ep.value;
              return (
                <button
                  key={ep.label}
                  type="button"
                  onClick={() => applyFilters({ exam: ep.value })}
                  className={`pq-snap-item inline-flex min-h-8 shrink-0 items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#245A1F] text-white"
                      : "border border-[#ddead1] bg-white text-[#4b6043] hover:bg-[#EEF3E9] hover:text-[#0F2E12]"
                  }`}
                >
                  {ep.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-[#ddead1] bg-white p-0.5 text-xs">
            <button
              type="button"
              onClick={() => applyFilters({ sort: "newest" })}
              className={`rounded-lg px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                initialFilters.sort === "newest"
                  ? "bg-[#EEF3E9] text-[#0F2E12]"
                  : "text-[#606F49] hover:text-[#0F2E12]"
              }`}
            >
              Newest
            </button>
            <button
              type="button"
              onClick={() => applyFilters({ sort: "az" })}
              className={`rounded-lg px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                initialFilters.sort === "az"
                  ? "bg-[#EEF3E9] text-[#0F2E12]"
                  : "text-[#606F49] hover:text-[#0F2E12]"
              }`}
            >
              A to Z
            </button>
          </div>
        </div>
      </div>

      {/* DEEP SECTION & KEY-TERM MATCHES (shown when query matches module body text) */}
      {initialFilters.q.trim() && data.searchGroups.length > 0 && (
        <section
          data-sr="up"
          aria-label="Matching module sections"
          className="rounded-2xl border border-[#c7ddb5] bg-[#F4F7F1] p-4 sm:rounded-3xl sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileText
                className="h-4 w-4 shrink-0 text-[#245A1F]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <h2 className="text-sm font-bold text-[#0F2E12] sm:text-base">
                Matching passages inside modules
              </h2>
            </div>
            <Link
              href={`/search?q=${encodeURIComponent(initialFilters.q.trim())}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#245A1F] hover:underline"
            >
              <span>Open full search</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {data.searchGroups.slice(0, 4).map((group) => {
              const firstHit = group.hits[0];
              if (!firstHit) return null;
              return (
                <Link
                  key={`${group.slug}-${firstHit.section_id}`}
                  href={`/study/${group.slug}?s=${firstHit.section_id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#ddead1] bg-white p-3.5 transition-colors hover:border-[#87ab69]"
                >
                  <div>
                    <p className="text-xs font-bold text-[#245A1F]">
                      {group.title}
                      {firstHit.section_title
                        ? ` / ${firstHit.section_title}`
                        : ""}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4b6043]">
                      <SnippetText snippet={firstHit.snippet} />
                    </p>
                  </div>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#245A1F]">
                    <span>Jump to section</span>
                    <ArrowRight
                      className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* MODULE LIBRARY RESULTS SECTION */}
      <section aria-label="Module library results" className="space-y-4">
        {/* Pattern 1: Sticky Positioning Header ("Module library · N modules found" + "Clear Filters") */}
        <div className="pq-sticky-handoff flex flex-wrap items-end justify-between gap-3 border-b border-[#EEF3E9] bg-white/95 py-2.5 backdrop-blur-md">
          <div>
            <h2 className="text-lg font-bold text-[#0F2E12] sm:text-xl">
              Module library
            </h2>
            <p className="mt-0.5 text-xs font-medium text-[#606F49]">
              {data.modules.length}{" "}
              {data.modules.length === 1 ? "module" : "modules"} found
            </p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-[#245A1F] transition-colors hover:bg-[#EEF3E9] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        {/* Empty State vs Pattern 3 Staggered Module Cards Grid */}
        {data.modules.length === 0 ? (
          <div className="rounded-3xl border border-[#ddead1] bg-[#F8FAF6] px-5 py-12 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c7ddb5] bg-[#EEF3E9] text-[#245A1F]">
              <BookOpen className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <h3 className="mt-3.5 text-base font-bold text-[#0F2E12] sm:text-lg">
              No matching modules found
            </h3>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#606F49] sm:text-sm">
              Try broadening your search terms or clearing one of the active
              category, subject, tag, or level filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-5 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#245A1F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3F7A2E] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        ) : (
          <div
            data-sr-group=""
            data-sr="up"
            data-sr-stagger="50"
            className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {data.modules.map((mod) => (
              <StudyModuleCard key={mod.id} module={mod} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
