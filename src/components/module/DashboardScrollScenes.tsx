"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LibraryModule } from "@/lib/data/modules";
import { ProgressRing } from "@/components/module/ProgressRing";
import { Badge } from "@/components/ui/Badge";

/**
 * Pattern 8 — Scrollytelling ("Steps play, scene stays put")
 * As the student scrolls past Steps 01 -> 03, the pinned visual stage stays put
 * and transitions between the 3 active PsychQuest mastery scenes.
 */
export function MasteryScrollytelling({
  dueFlashcards,
}: {
  dueFlashcards: number;
}) {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const nodes = stepRefs.current.filter(
      (n): n is HTMLDivElement => n !== null,
    );
    if (nodes.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.scrollyStep || 0,
            );
            setActiveStep(idx);
          }
        });
      },
      {
        // Trigger when a step enters the middle reading band of the viewport
        rootMargin: "-32% 0px -42% 0px",
        threshold: 0.15,
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      idx: 0,
      num: "01",
      badge: `${dueFlashcards} Due Today`,
      badgeTone: "moss" as const,
      title: "Leitner Spaced-Repetition Deck",
      copy: "Every bolded key term in published modules automatically enters Box 1 and advances up to Box 5 as you recall definitions accurately.",
      cta: "Review Due Flashcards →",
      href: "/practice/flashcards",
    },
    {
      idx: 1,
      num: "02",
      badge: "Untimed Builder",
      badgeTone: "leaf" as const,
      title: "Custom Multi-Format Practice",
      copy: "Combine Multiple Choice, Identification, and True/False items from any module with immediate per-item feedback and explanations.",
      cta: "Start Custom Practice →",
      href: "/practice",
    },
    {
      idx: 2,
      num: "03",
      badge: "Adaptive Focus",
      badgeTone: "sage" as const,
      title: "Targeted Weak-Spot Drills",
      copy: "PsychQuest tracks missed terms across past attempts and assembles focused recovery rounds until tricky concepts stick.",
      cta: "Drill Weak Spots →",
      href: "/practice/weak-spots",
    },
  ];

  return (
    <div
      data-sr-scrolly=""
      className="grid min-w-0 grid-cols-1 items-start gap-4 sm:grid-cols-12 sm:gap-6"
    >
      {/* PINNED SCENE ("Scene stays put" on mobile & desktop) */}
      <div className="sticky top-[calc(var(--pq-header-h,56px)+2.85rem)] z-10 min-w-0 sm:col-span-5 sm:top-[calc(var(--pq-header-h,64px)+3.25rem)]">
        <div className="overflow-hidden rounded-2xl border border-[#87ab69] bg-gradient-to-br from-[#0F2E12] via-[#173D1A] to-[#245A1F] p-4 text-white shadow-card sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#DCEBCA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A9C78B]" />
              Stage {steps[activeStep]?.num} of 03
            </span>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Mastery stage">
              {steps.map((s) => (
                <button
                  key={s.idx}
                  type="button"
                  role="tab"
                  aria-selected={activeStep === s.idx}
                  aria-label={`Preview stage ${s.num}`}
                  onClick={() => setActiveStep(s.idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeStep === s.idx
                      ? "w-6 bg-[#A9C78B]"
                      : "w-2 bg-white/30 hover:bg-white/55"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Dynamic Scene Visual Stage */}
          <div className="mt-3 min-h-[108px] rounded-xl border border-white/12 bg-[#0B230E]/75 p-3 sm:min-h-[146px] sm:p-4">
            {activeStep === 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px] text-[#CFE1B9]">
                  <span className="font-semibold text-white">5-Box Leitner Queue</span>
                  <span className="font-bold text-[#A9C78B]">{dueFlashcards} cards due</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 pt-1">
                  {[
                    { box: "B1", pct: "88%", active: true },
                    { box: "B2", pct: "68%", active: true },
                    { box: "B3", pct: "52%", active: false },
                    { box: "B4", pct: "36%", active: false },
                    { box: "B5", pct: "74%", active: true },
                  ].map((b) => (
                    <div
                      key={b.box}
                      className={`rounded-lg border p-1.5 text-center transition-all ${
                        b.active
                          ? "border-[#87ab69] bg-[#245A1F]/80"
                          : "border-white/10 bg-white/5"
                      }`}
                    >
                      <div className="mx-auto h-7 w-2 overflow-hidden rounded-full bg-white/15 sm:h-10">
                        <div
                          className="w-full rounded-full bg-[#A9C78B]"
                          style={{ height: b.pct }}
                        />
                      </div>
                      <span className="mt-1 block text-[10px] font-bold text-[#DCEBCA]">
                        {b.box}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStep === 1 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-white">Question Format Mixer</span>
                  <span className="rounded-full bg-[#6E9A47]/30 px-2 py-0.5 text-[10px] font-bold text-[#DCEBCA]">
                    Instant Feedback
                  </span>
                </div>
                <div className="space-y-1.5 pt-0.5">
                  {[
                    { label: "Multiple Choice", tag: "4 options" },
                    { label: "Identification", tag: "Exact term" },
                    { label: "True / False", tag: "Concept check" },
                  ].map((q) => (
                    <div
                      key={q.label}
                      className="flex items-center justify-between rounded-lg border border-[#4b6043] bg-[#173D1A]/85 px-2.5 py-1.5 text-[11px]"
                    >
                      <span className="font-semibold text-[#DCEBCA]">✓ {q.label}</span>
                      <span className="text-[10px] text-[#A9C78B]">{q.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-white">Missed-Term Recovery</span>
                  <span className="text-[10px] font-bold text-[#A9C78B]">Auto-prioritized</span>
                </div>
                <div className="space-y-2 pt-0.5">
                  <div>
                    <div className="flex justify-between text-[10px] text-[#CFE1B9]">
                      <span>Classical Conditioning</span>
                      <span className="font-bold text-[#A9C78B]">Recovered 92%</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-[92%] rounded-full bg-[#95bb72]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] text-[#CFE1B9]">
                      <span>Schedules of Reinforcement</span>
                      <span className="font-bold text-[#DCEBCA]">Target next</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-[58%] rounded-full bg-[#6E9A47]" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <p className="mt-2.5 truncate text-[11px] font-medium text-[#B5C99A]">
            {steps[activeStep]?.title}
          </p>
        </div>
      </div>

      {/* SCROLLING STEPS ("Steps play" as you scroll past) */}
      <div className="min-w-0 space-y-3 sm:col-span-7 sm:space-y-4">
        {steps.map((step, i) => {
          const isCurrent = activeStep === i;
          return (
            <div
              key={step.num}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              data-scrolly-step={i}
              data-sr-step={i}
              className={`rounded-2xl border p-4 transition-all duration-300 sm:p-5 ${
                isCurrent
                  ? "border-[#3F7A2E] bg-gradient-to-br from-[#ddead1]/65 to-white shadow-card"
                  : "border-[#ddead1] bg-white opacity-85 shadow-news"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Badge tone={step.badgeTone}>{step.badge}</Badge>
                <span className="text-xs font-extrabold text-[#3F7A2E]">
                  Step {step.num}
                </span>
              </div>
              <h4 className="mt-2.5 font-serif text-base font-bold text-[#0F2E12] sm:text-lg">
                {step.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#4b6043] sm:text-sm">
                {step.copy}
              </p>
              <div className="mt-3.5">
                <Link
                  href={step.href}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#245A1F] px-4 py-1.5 text-xs font-bold text-white transition-colors active:scale-95 hover:bg-[#3F7A2E]"
                >
                  <span>{step.cta}</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Pattern 7 — Horizontal Scroll ("Vertical -> sideways track")
 * Vertical page scrolling smoothly translates the module cards sideways inside
 * an `overflow-hidden` sticky stage so horizontal page scroll NEVER opens.
 */
export function ModuleHorizontalTrack({
  modules,
}: {
  modules: LibraryModule[];
}) {
  if (modules.length <= 1) {
    return null;
  }

  return (
    <div
      data-sr-hscroll=""
      className="relative min-h-[155vh] w-full max-w-full sm:min-h-[175vh]"
    >
      <div
        data-sr-hscroll-pin=""
        className="sticky top-[calc(var(--pq-header-h,56px)+2.85rem)] w-full max-w-full overflow-hidden rounded-2xl border border-[#b3cf99] bg-gradient-to-br from-[#EEF3E9] via-[#FAFDF8] to-[#ddead1]/55 p-3.5 shadow-card sm:top-[calc(var(--pq-header-h,64px)+3.25rem)] sm:p-5"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#245A1F]">
            Scroll down to browse sideways · {modules.length} Modules
          </span>
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#c7ddb5] sm:w-28">
            <div
              data-sr-hscroll-progress=""
              className="h-full w-full origin-left scale-x-0 rounded-full bg-[#245A1F]"
            />
          </div>
        </div>

        {/* Sideways translated track — strictly clipped inside overflow-hidden pin */}
        <div
          data-sr-hscroll-track=""
          className="flex w-max gap-3 py-1 sm:gap-4"
        >
          {modules.map((module, index) => {
            const percent = module.progress?.percent ?? 0;
            const resumeHref = module.progress?.last_section_id
              ? `/study/${module.slug}?s=${module.progress.last_section_id}`
              : `/study/${module.slug}`;

            return (
              <Link
                key={module.id}
                href={resumeHref}
                className="group flex w-[256px] shrink-0 flex-col justify-between rounded-2xl border border-[#c7ddb5] bg-white p-4 shadow-news transition-colors active:scale-[0.99] hover:border-[#6E9A47] sm:w-[300px] sm:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#0F2E12] px-2 py-0.5 text-[10px] font-bold text-[#A9C78B]">
                        0{index + 1}
                      </span>
                      {module.subject && (
                        <Badge tone="leaf">{module.subject.name}</Badge>
                      )}
                    </div>
                    <ProgressRing percent={percent} size={38} />
                  </div>

                  <h4 className="mt-3 line-clamp-2 font-serif text-base font-bold leading-snug text-[#0F2E12] group-hover:text-[#245A1F] sm:text-lg">
                    {module.title}
                  </h4>

                  {module.subtitle && (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#606F49]">
                      {module.subtitle}
                    </p>
                  )}
                </div>

                <div className="mt-4 border-t border-[#EEF3E9] pt-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ddead1]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#245A1F] to-[#6E9A47]"
                      style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-xs">
                    <span className="text-[10px] font-semibold text-[#728359]">
                      {module.difficulty ? module.difficulty.toUpperCase() : "CORE"}
                    </span>
                    <span className="font-bold text-[#245A1F]">
                      {percent > 0 && percent < 100 ? "Resume →" : "Open →"}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
