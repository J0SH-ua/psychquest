"use client";

import React, { useCallback, useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Loader2,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { SearchPagePayload } from "@/lib/data/study";
import { SnippetText } from "./SnippetText";
import { StudyModuleCard } from "./StudyModuleCard";

export function SearchPageClient({ data }: { data: SearchPagePayload }) {
  const router = useRouter();
  const pathname = usePathname() || "/search";
  const [isPending, startTransition] = useTransition();
  const [queryText, setQueryText] = useState(data.query);

  const updateUrlQuery = useCallback(
    (nextQuery: string) => {
      const trimmed = nextQuery.trim();
      startTransition(() => {
        router.replace(
          trimmed ? `${pathname}?q=${encodeURIComponent(trimmed)}` : pathname,
          { scroll: false },
        );
      });
    },
    [pathname, router],
  );

  useEffect(() => {
    const trimmed = queryText.trim();
    if (trimmed === data.query.trim()) return;
    const timer = window.setTimeout(() => {
      updateUrlQuery(trimmed);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [queryText, data.query, updateUrlQuery]);

  const totalHits = data.searchGroups.reduce(
    (acc, group) => acc + group.hits.length,
    0,
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Search Bar + Suggested Psychology Key Terms */}
      <div
        data-sr="up"
        className="rounded-2xl border border-[#ddead1] bg-[#F8FAF6] p-4 shadow-news sm:rounded-3xl sm:p-5"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateUrlQuery(queryText);
          }}
          className="flex h-12 w-full items-center gap-2 rounded-xl border border-[#c7ddb5] bg-white px-3.5 transition-all duration-150 focus-within:border-[#3F7A2E] focus-within:ring-2 focus-within:ring-[#A9C78B]/50"
        >
          <Search
            className="h-4 w-4 shrink-0 text-[#606F49]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <label htmlFor="global-study-search" className="sr-only">
            Search modules, sections, and key terms
          </label>
          <input
            id="global-study-search"
            type="search"
            enterKeyHint="search"
            autoFocus={!data.query}
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Search psychology modules, sections, or key terms..."
            className="w-0 min-w-0 flex-1 bg-transparent text-base text-[#0F2E12] placeholder:text-[#728359] focus:outline-none sm:text-sm"
          />
          {isPending && (
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin text-[#3F7A2E]"
              strokeWidth={2}
              aria-hidden="true"
            />
          )}
          {queryText && (
            <button
              type="button"
              onClick={() => {
                setQueryText("");
                updateUrlQuery("");
              }}
              aria-label="Clear search"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#606F49] transition-colors hover:bg-[#EEF3E9] hover:text-[#0F2E12] cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </form>

        {/* Suggested Psychology Terms (Pattern 2 Scroll Snap on Mobile) */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4b6043]">
            <Sparkles className="h-3.5 w-3.5 text-[#3F7A2E]" strokeWidth={2} aria-hidden="true" />
            <span>Try searching:</span>
          </span>
          <div className="pq-scroll-x pq-snap-x flex max-w-full min-w-0 items-center gap-1.5 pb-1 sm:flex-wrap sm:pb-0">
            {data.suggestedTerms.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQueryText(term);
                  updateUrlQuery(term);
                }}
                className={`pq-snap-item shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  data.query.toLowerCase() === term.toLowerCase()
                    ? "bg-[#245A1F] text-white"
                    : "border border-[#ddead1] bg-white text-[#245A1F] hover:bg-[#EEF3E9]"
                }`}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Initial State when no query is entered yet */}
      {!data.query ? (
        <div className="rounded-3xl border border-[#ddead1] bg-[#F8FAF6] px-5 py-12 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c7ddb5] bg-[#EEF3E9] text-[#245A1F]">
            <Search className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <h2 className="mt-3.5 text-base font-bold text-[#0F2E12] sm:text-lg">
            Search across every published module
          </h2>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#606F49] sm:text-sm">
            Enter a psychology concept, theorist, or bolded key term above to
            jump directly to the exact section where it is explained.
          </p>
          <div className="mt-5">
            <Link
              href="/study"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#245A1F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3F7A2E]"
            >
              <BookOpen className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              <span>Browse Module Library</span>
            </Link>
          </div>
        </div>
      ) : data.searchGroups.length === 0 && data.matchingModules.length === 0 ? (
        /* Zero matches state */
        <div className="rounded-3xl border border-[#ddead1] bg-[#F8FAF6] px-5 py-12 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c7ddb5] bg-[#EEF3E9] text-[#245A1F]">
            <FileText className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <h2 className="mt-3.5 text-base font-bold text-[#0F2E12] sm:text-lg">
            No matches for &ldquo;{data.query}&rdquo;
          </h2>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#606F49] sm:text-sm">
            Check the spelling of your term or browse all available topics in
            the Module Library.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* SECTION PASSAGE & KEY-TERM HITS */}
          {data.searchGroups.length > 0 && (
            <section className="space-y-4">
              <div className="pq-sticky-handoff flex items-baseline justify-between gap-2 border-b border-[#EEF3E9] bg-white/95 py-2.5 backdrop-blur-md">
                <div>
                  <h2 className="text-lg font-bold text-[#0F2E12] sm:text-xl">
                    Section &amp; key-term passages
                  </h2>
                  <p className="mt-0.5 text-xs text-[#606F49]">
                    {totalHits} {totalHits === 1 ? "passage" : "passages"}{" "}
                    across {data.searchGroups.length}{" "}
                    {data.searchGroups.length === 1 ? "module" : "modules"}
                  </p>
                </div>
              </div>

              <div
                data-sr-group=""
                data-sr="up"
                data-sr-stagger="55"
                className="space-y-4"
              >
                {data.searchGroups.map((group) => (
                  <div
                    key={group.slug}
                    data-sr-item=""
                    className="overflow-hidden rounded-3xl border border-[#ddead1] bg-white shadow-news"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF3E9] bg-[#F8FAF6] px-4 py-3 sm:px-5">
                      <div className="flex items-center gap-2">
                        <BookOpen
                          className="h-4 w-4 shrink-0 text-[#245A1F]"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        <h3 className="text-sm font-bold text-[#0F2E12] sm:text-base">
                          {group.title}
                        </h3>
                      </div>
                      <Link
                        href={`/study/${group.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#245A1F] hover:underline"
                      >
                        <span>Open module</span>
                        <ArrowRight
                          className="h-3.5 w-3.5"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>

                    <div className="divide-y divide-[#EEF3E9]">
                      {group.hits.map((hit) => (
                        <Link
                          key={`${hit.module_id}-${hit.section_id}`}
                          href={`/study/${hit.slug}?s=${hit.section_id}`}
                          className="group block px-4 py-3.5 transition-colors hover:bg-[#FAFDF8] sm:px-5 sm:py-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#3F7A2E]">
                              {hit.section_title ?? "Module Section"}
                            </p>
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#245A1F]">
                              <span>Read section</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#2F3E2B]">
                            <SnippetText snippet={hit.snippet} />
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* MATCHING MODULES */}
          {data.matchingModules.length > 0 && (
            <section className="space-y-4">
              <div className="pq-sticky-handoff flex items-baseline justify-between gap-2 border-b border-[#EEF3E9] bg-white/95 py-2.5 backdrop-blur-md">
                <div>
                  <h2 className="text-lg font-bold text-[#0F2E12] sm:text-xl">
                    Matching modules
                  </h2>
                  <p className="mt-0.5 text-xs text-[#606F49]">
                    {data.matchingModules.length}{" "}
                    {data.matchingModules.length === 1 ? "module" : "modules"}
                  </p>
                </div>
              </div>

              <div
                data-sr-group=""
                data-sr="up"
                data-sr-stagger="55"
                className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3"
              >
                {data.matchingModules.map((mod) => (
                  <StudyModuleCard key={mod.id} module={mod} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
