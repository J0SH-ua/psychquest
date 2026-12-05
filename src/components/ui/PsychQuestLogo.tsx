"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  type LogoBuildStage,
  OFFICIAL_LOGO_PATHS,
  OFFICIAL_LOGO_VIEWBOX,
} from "./psychquest-logo-paths";

type LogoSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

const SIZE_MAP: Record<LogoSize, string> = {
  xs: "h-6 w-6",
  sm: "h-8.5 w-8.5 sm:h-9.5 sm:w-9.5",
  md: "h-11 w-11",
  lg: "h-16 w-16",
  xl: "h-22 w-22",
  "2xl": "h-28 w-28 sm:h-32 sm:w-32",
};

const POST_LOGIN_SESSION_KEY = "pq_post_login_logo";
const SESSION_ANIMATED_KEY = "pq_login_session_animated";
const POST_LOGIN_COOKIE = "pq_post_login_logo";

function readCookieFlag(name: string): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .some((part) => part.trim().startsWith(`${name}=1`));
}

function clearCookieFlag(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

/**
 * Call right when a user initiates or completes login
 * (LoginForm, RegisterForm immediate session, Preview Dashboard entry).
 * Guarantees the logo structural + white-bg build runs on EVERY login.
 */
export function markPostLoginLogoPending() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(POST_LOGIN_SESSION_KEY, "pending");
    window.sessionStorage.removeItem(SESSION_ANIMATED_KEY);
    document.cookie = `${POST_LOGIN_COOKIE}=1; Path=/; Max-Age=120; SameSite=Lax`;
  } catch {
    // ignore storage errors
  }
}

/**
 * Cancel pending post-login flag if credentials fail server validation.
 */
export function clearPostLoginLogoPending() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(POST_LOGIN_SESSION_KEY);
    clearCookieFlag(POST_LOGIN_COOKIE);
  } catch {
    // ignore storage errors
  }
}

/**
 * Call when signing out so the next login always plays the logo animation.
 */
export function markSignedOutForRelogin() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(POST_LOGIN_SESSION_KEY);
    window.sessionStorage.removeItem(SESSION_ANIMATED_KEY);
    clearCookieFlag(POST_LOGIN_COOKIE);
  } catch {
    // ignore storage errors
  }
}

/**
 * Official Vector PsychQuest Logo Mark WITH its crisp White Rounded-Square Background:
 * Renders `public/PscyeQuest Logo.svg` (`viewBox="0 0 40 40"`, `<rect rx="10" fill="white" />`
 * + all 49 official vector `<path>` elements) so the white background is visible everywhere.
 */
export function PsychQuestLogoMark({
  size = "sm",
  className = "",
}: {
  size?: LogoSize;
  tone?: "auto" | "on-dark" | "on-light";
  mode?: "idle" | "reveal" | "loop";
  priority?: boolean;
  className?: string;
}) {
  return (
    <span
      data-pq-logo-mark=""
      className={`relative inline-flex shrink-0 items-center justify-center select-none drop-shadow-[0_2px_6px_rgba(15,46,18,0.16)] transition-transform duration-300 ease-[var(--pq-ease-out)] group-hover:scale-[1.04] ${SIZE_MAP[size]} ${className}`}
    >
      <svg
        viewBox={OFFICIAL_LOGO_VIEWBOX}
        fill="none"
        role="img"
        aria-label="PsychQuest logo"
        className="h-full w-full overflow-visible"
      >
        <rect
          data-pq-logo-bg=""
          width="40"
          height="40"
          rx="10"
          fill="#FFFFFF"
        />
        <rect
          x="0.5"
          y="0.5"
          width="39"
          height="39"
          rx="9.5"
          stroke="rgba(15, 46, 18, 0.12)"
          strokeWidth="1"
        />
        {OFFICIAL_LOGO_PATHS.map((p) => (
          <path
            key={p.index}
            d={p.d}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth={p.strokeWidth}
            strokeLinecap={p.strokeLinecap}
            strokeLinejoin={p.strokeLinejoin}
          />
        ))}
      </svg>
    </span>
  );
}

const STAGE_LAYERS: readonly {
  stage: LogoBuildStage;
  animClass: "pq-svg-wipe-out" | "pq-svg-wipe-up";
  delayMs: number;
  durMs: number;
}[] = [
  { stage: "book", animClass: "pq-svg-wipe-out", delayMs: 110, durMs: 580 },
  { stage: "psi", animClass: "pq-svg-wipe-up", delayMs: 560, durMs: 660 },
  {
    stage: "lower-arrows",
    animClass: "pq-svg-wipe-out",
    delayMs: 1100,
    durMs: 560,
  },
  {
    stage: "upper-arrows",
    animClass: "pq-svg-wipe-out",
    delayMs: 1480,
    durMs: 520,
  },
  { stage: "flame", animClass: "pq-svg-wipe-up", delayMs: 1800, durMs: 480 },
];

const TRACE_OUTLINES: readonly {
  index: number;
  stroke: string;
  strokeWidth: number;
  delayMs: number;
  durMs: number;
}[] = [
  // Stage 1: Open Book Right & Left Covers + Mid Pages
  { index: 3, stroke: "#143D17", strokeWidth: 0.24, delayMs: 20, durMs: 760 },
  { index: 6, stroke: "#163418", strokeWidth: 0.24, delayMs: 20, durMs: 760 },
  { index: 4, stroke: "#407737", strokeWidth: 0.2, delayMs: 100, durMs: 700 },
  { index: 7, stroke: "#437939", strokeWidth: 0.2, delayMs: 100, durMs: 700 },
  // Stage 2: Sculpted Two-Tone Serif Greek Psi (Ψ)
  { index: 0, stroke: "#1C471E", strokeWidth: 0.26, delayMs: 440, durMs: 840 },
  { index: 1, stroke: "#58883C", strokeWidth: 0.22, delayMs: 540, durMs: 780 },
  // Stage 3: Lower-Outer Wide Diagonal Growth Arrows
  { index: 8, stroke: "#407737", strokeWidth: 0.22, delayMs: 1000, durMs: 720 },
  { index: 9, stroke: "#407737", strokeWidth: 0.22, delayMs: 1000, durMs: 720 },
  // Stage 4: Upper-Inner Two-Tone Diagonal Growth Arrows
  { index: 13, stroke: "#5E9545", strokeWidth: 0.22, delayMs: 1380, durMs: 680 },
  { index: 15, stroke: "#5E9545", strokeWidth: 0.22, delayMs: 1380, durMs: 680 },
  // Stage 5: Top Botanical Flame Crown
  { index: 10, stroke: "#7FAA4D", strokeWidth: 0.22, delayMs: 1700, durMs: 620 },
];

/**
 * Custom Structural + White-BG Build of `public/PscyeQuest Logo.svg`:
 * Progressively constructs all 49 official vector `<path>` elements across 5 stages,
 * and as the structure completes, the crisp white `rx="10"` rounded-square background
 * materializes behind the emblem so it finishes as the exact full official PsychQuest logo.
 */
export function PsychQuestStructuralBuild({
  className = "h-32 w-32 sm:h-36 sm:w-36",
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
    >
      {/* Stage 6 (1960ms - 2560ms): Official White Rounded-Square Background appears behind the built structure */}
      <svg
        viewBox={OFFICIAL_LOGO_VIEWBOX}
        fill="none"
        aria-hidden="true"
        className="pq-logo-white-bg-appear absolute inset-0 h-full w-full overflow-visible"
      >
        <rect
          data-pq-logo-bg=""
          width="40"
          height="40"
          rx="10"
          fill="#FFFFFF"
        />
        <rect
          x="0.5"
          y="0.5"
          width="39"
          height="39"
          rx="9.5"
          stroke="rgba(15, 46, 18, 0.14)"
          strokeWidth="0.9"
        />
      </svg>

      {/* Stages 1-5: Progressive structural vector fill layers */}
      {STAGE_LAYERS.map((layer) => {
        const paths = OFFICIAL_LOGO_PATHS.filter(
          (p) => p.stage === layer.stage,
        );
        return (
          <svg
            key={layer.stage}
            viewBox={OFFICIAL_LOGO_VIEWBOX}
            fill="none"
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full ${layer.animClass}`}
            style={
              {
                "--part-dur": `${layer.durMs}ms`,
                "--part-delay": `${layer.delayMs}ms`,
              } as React.CSSProperties
            }
          >
            {paths.map((p) => (
              <path
                key={p.index}
                d={p.d}
                fill={p.fill}
                stroke={p.stroke}
                strokeWidth={p.strokeWidth}
                strokeLinecap={p.strokeLinecap}
                strokeLinejoin={p.strokeLinejoin}
              />
            ))}
          </svg>
        );
      })}

      {/* Final exact `[00]..[48]` SVG painter's order lock-in */}
      <svg
        viewBox={OFFICIAL_LOGO_VIEWBOX}
        fill="none"
        aria-hidden="true"
        className="pq-svg-lock-in absolute inset-0 h-full w-full"
      >
        {OFFICIAL_LOGO_PATHS.map((p) => (
          <path
            key={p.index}
            d={p.d}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth={p.strokeWidth}
            strokeLinecap={p.strokeLinecap}
            strokeLinejoin={p.strokeLinejoin}
          />
        ))}
      </svg>

      {/* Progressive Bezier pen-stroke outlines tracing each structural stage ahead of fill */}
      <svg
        viewBox={OFFICIAL_LOGO_VIEWBOX}
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        {TRACE_OUTLINES.map((trace) => {
          const pathDef = OFFICIAL_LOGO_PATHS[trace.index];
          if (!pathDef) return null;
          return (
            <path
              key={`trace-${trace.index}`}
              pathLength={1}
              d={pathDef.d}
              fill="none"
              stroke={trace.stroke}
              strokeWidth={trace.strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pq-struct-trace"
              style={
                {
                  "--trace-dur": `${trace.durMs}ms`,
                  "--trace-delay": `${trace.delayMs}ms`,
                } as React.CSSProperties
              }
            />
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Post-Login Structural + White-BG Logo Gate:
 * Runs on EVERY login (explicit login pending flag, server login cookie, or fresh tab login session).
 * Strict Mode–safe (`pendingLatchRef`) so React 19 dev double-mount never drops it.
 */
export function PostLoginLogoGate() {
  const [phase, setPhase] = useState<
    "hidden" | "building" | "complete" | "exiting"
  >("hidden");
  const pendingLatchRef = useRef<boolean | null>(null);

  const consumeStorageFlags = useCallback(() => {
    try {
      window.sessionStorage.removeItem(POST_LOGIN_SESSION_KEY);
      window.sessionStorage.setItem(SESSION_ANIMATED_KEY, "1");
      clearCookieFlag(POST_LOGIN_COOKIE);
    } catch {
      // ignore storage errors
    }
  }, []);

  const finishAndDismiss = useCallback(() => {
    consumeStorageFlags();
    pendingLatchRef.current = false;
    setPhase("exiting");
    window.setTimeout(() => setPhase("hidden"), 340);
  }, [consumeStorageFlags]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (pendingLatchRef.current === null) {
      try {
        const pendingSession =
          window.sessionStorage.getItem(POST_LOGIN_SESSION_KEY) === "pending";
        const pendingCookie = readCookieFlag(POST_LOGIN_COOKIE);
        const freshLoginSession =
          !window.sessionStorage.getItem(SESSION_ANIMATED_KEY);

        pendingLatchRef.current =
          pendingSession || pendingCookie || freshLoginSession;
      } catch {
        pendingLatchRef.current = false;
      }
    }

    if (!pendingLatchRef.current) return;

    if (reduceMotion) {
      consumeStorageFlags();
      pendingLatchRef.current = false;
      return;
    }

    const startTimer = window.setTimeout(() => {
      consumeStorageFlags();
      setPhase("building");
    }, 0);
    const completeTimer = window.setTimeout(() => {
      setPhase("complete");
    }, 2620);
    const exitTimer = window.setTimeout(() => {
      pendingLatchRef.current = false;
      setPhase("exiting");
    }, 3120);
    const hideTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, 3480);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(completeTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [consumeStorageFlags]);

  if (phase === "hidden") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Signing in to PsychQuest"
      className={`pq-login-gate-backdrop fixed inset-0 z-[120] flex flex-col items-center justify-center px-6 text-center backdrop-blur-xl transition-opacity duration-350 ease-[var(--pq-ease-out)] ${
        phase === "exiting" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Structural build of official vector logo + white rounded-square background reveal */}
      <PsychQuestStructuralBuild />

      <div className="mt-5 space-y-1">
        <p className="text-base font-bold tracking-[0.14em] text-[#0F2E12] dark:text-[#ECF5E6] uppercase sm:text-lg">
          PSYCHQUEST
        </p>
        <p className="text-xs font-medium text-[#4b6043] dark:text-[#B5C99A] transition-opacity duration-300">
          {phase === "complete"
            ? "Study workspace ready"
            : "Preparing your academic workspace"}
        </p>
      </div>

      {/* Subtle botanical structural progress indicator */}
      <div
        aria-hidden="true"
        className="mt-4 h-1 w-40 overflow-hidden rounded-full bg-[#ddead1] dark:bg-white/12"
      >
        <div
          className="h-full rounded-full bg-[#245A1F] dark:bg-[#8BD97C] transition-all duration-[2600ms] ease-[var(--pq-ease-out)]"
          style={{
            width:
              phase === "complete" || phase === "exiting" ? "100%" : "88%",
          }}
        />
      </div>

      <button
        type="button"
        onClick={finishAndDismiss}
        className="mt-6 min-h-9 rounded-full border border-[#c7ddb5] bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#245A1F] shadow-2xs transition-colors hover:border-[#9CC481] hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#DCEBCA] dark:hover:bg-white/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245A1F] cursor-pointer"
      >
        Continue to workspace
      </button>
    </div>
  );
}
