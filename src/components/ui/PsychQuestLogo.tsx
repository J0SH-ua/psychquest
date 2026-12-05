"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";

type LogoSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_MAP: Record<LogoSize, { px: number; box: string; radius: string }> = {
  xs: { px: 26, box: "h-6.5 w-6.5", radius: "rounded-lg" },
  sm: { px: 34, box: "h-8.5 w-8.5 sm:h-9.5 sm:w-9.5", radius: "rounded-xl" },
  md: { px: 44, box: "h-11 w-11", radius: "rounded-2xl" },
  lg: { px: 60, box: "h-15 w-15", radius: "rounded-[18px]" },
  xl: { px: 76, box: "h-19 w-19", radius: "rounded-[22px]" },
};

/**
 * Official PsychQuest Logo Mark (Psi + Open Book + Growth Arrows).
 * Supports 4 cohesive motion modes inspired by logosystem.co:
 * - Static / Hover Sheen (navbar & footer)
 * - Reveal (hero & login header)
 * - Seamless Loop (loading states)
 */
export function PsychQuestLogoMark({
  size = "sm",
  mode = "idle",
  priority = false,
  className = "",
}: {
  size?: LogoSize;
  mode?: "idle" | "reveal" | "loop";
  priority?: boolean;
  className?: string;
}) {
  const cfg = SIZE_MAP[size];
  const motionClass =
    mode === "reveal"
      ? "pq-logo-reveal pq-logo-hover-sheen"
      : mode === "loop"
        ? "pq-logo-loop pq-logo-sheen"
        : "pq-logo-hover-sheen transition-transform duration-300 ease-[var(--pq-ease-out)] group-hover:scale-[1.04]";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-white shadow-2xs ring-1 ring-white/20 select-none ${cfg.box} ${cfg.radius} ${motionClass} ${className}`}
    >
      <Image
        src="/psychquest-logo.png"
        alt="PsychQuest logo"
        width={cfg.px}
        height={cfg.px}
        priority={priority}
        unoptimized
        className="h-full w-full object-contain"
      />
    </span>
  );
}

/**
 * Seamless looping logo loader (logosystem.co loop principle:
 * <2s cycle where end frame flows cleanly into start frame with orbital aura).
 */
export function PsychQuestLogoLoader({
  label = "Loading PsychQuest",
  sublabel,
  compact = false,
  fullScreen = false,
  dark = false,
}: {
  label?: string;
  sublabel?: string;
  compact?: boolean;
  fullScreen?: boolean;
  dark?: boolean;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center text-center ${
        fullScreen
          ? "min-h-[65dvh] px-4 py-16"
          : compact
            ? "px-4 py-6"
            : "px-4 py-12"
      }`}
    >
      <div className="relative flex items-center justify-center">
        {/* Soft pulsing botanical aura */}
        <span
          aria-hidden="true"
          className={`pq-halo-pulse pointer-events-none absolute rounded-full bg-[#A9C78B]/35 blur-md ${
            compact ? "h-14 w-14" : "h-22 w-22"
          }`}
        />

        {/* Rotating conic ring */}
        <span
          aria-hidden="true"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, #87ab69 140deg, #245A1F 260deg, transparent 360deg)",
            WebkitMask:
              "radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 2px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 2px))",
          }}
          className={`pq-orbit-ring pointer-events-none absolute rounded-full ${
            compact ? "h-13 w-13" : "h-20 w-20"
          }`}
        />

        <PsychQuestLogoMark
          size={compact ? "md" : "lg"}
          mode="loop"
          priority
        />
      </div>

      {label && (
        <p
          className={`mt-4 text-sm font-bold tracking-[0.02em] ${
            dark ? "text-[#F2F7ED]" : "text-[#0F2E12]"
          }`}
        >
          {label}
        </p>
      )}
      {sublabel && (
        <p
          className={`mt-1 max-w-xs text-xs leading-relaxed ${
            dark ? "text-[#CFE1B9]/85" : "text-[#606F49]"
          }`}
        >
          {sublabel}
        </p>
      )}
    </div>
  );
}

const INTRO_SESSION_KEY = "pq_auth_intro_seen_v1";
const BRAND_LETTERS = "PSYCHQUEST".split("");

/**
 * Smooth, purposeful initial web login logo reveal (~1.15s).
 * Staggers the official Psi-and-Book emblem, kinetic wordmark letters, and
 * smoothly dissolves into the Sign In view without stalling returning clicks.
 */
export function PsychQuestAuthIntro() {
  const [phase, setPhase] = useState<"hidden" | "playing" | "exiting">("hidden");

  const finishIntro = useCallback(() => {
    setPhase("exiting");
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    window.setTimeout(() => {
      setPhase("hidden");
    }, 340);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    const startId = window.requestAnimationFrame(() => {
      setPhase("playing");
    });

    const exitId = window.setTimeout(() => {
      finishIntro();
    }, 1150);

    return () => {
      window.cancelAnimationFrame(startId);
      window.clearTimeout(exitId);
    };
  }, [finishIntro]);

  if (phase === "hidden") return null;

  return (
    <div
      role="presentation"
      onClick={finishIntro}
      onKeyDown={finishIntro}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#0F2E12] px-6 text-white transition-all duration-340 ease-[var(--pq-ease-out)] ${
        phase === "exiting"
          ? "pointer-events-none scale-[1.03] opacity-0"
          : "scale-100 opacity-100"
      }`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 42%, rgba(169,199,139,0.22) 0%, rgba(22,59,25,0.6) 38%, #0F2E12 76%)",
      }}
    >
      <div className="relative flex flex-col items-center">
        {/* Stage 1: Orbit Halo + Emblem Reveal */}
        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="pq-halo-pulse pointer-events-none absolute h-28 w-28 rounded-full bg-[#A9C78B]/25 blur-xl"
          />
          <span
            aria-hidden="true"
            style={{
              background:
                "conic-gradient(from 45deg, transparent 0deg, #A9C78B 130deg, #DCEBCA 220deg, transparent 360deg)",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))",
            }}
            className="pq-orbit-ring pointer-events-none absolute h-24 w-24 rounded-full"
          />
          <PsychQuestLogoMark size="xl" mode="reveal" priority />
        </div>

        {/* Stage 2: Staggered Kinetic Wordmark (32ms offset per letter) */}
        <div
          aria-label="PSYCHQUEST"
          className="mt-5 flex items-center justify-center gap-[0.06em] text-2xl font-bold tracking-[0.1em] text-white sm:text-3xl"
        >
          {BRAND_LETTERS.map((ch, idx) => (
            <span
              key={idx}
              style={
                {
                  "--pq-word-delay": `${140 + idx * 32}ms`,
                } as React.CSSProperties
              }
              className="pq-blur-word"
            >
              {ch}
            </span>
          ))}
        </div>

        <p
          style={{ "--pq-word-delay": "440ms" } as React.CSSProperties}
          className="pq-blur-word mt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B5C99A] sm:text-xs"
        >
          College of Arts &amp; Sciences
        </p>
      </div>
    </div>
  );
}
