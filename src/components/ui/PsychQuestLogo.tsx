"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";

type LogoSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

const SIZE_MAP: Record<LogoSize, { box: string; px: number }> = {
  xs: { box: "h-6 w-6", px: 24 },
  sm: { box: "h-8.5 w-8.5 sm:h-9.5 sm:w-9.5", px: 38 },
  md: { box: "h-11 w-11", px: 44 },
  lg: { box: "h-16 w-16", px: 64 },
  xl: { box: "h-22 w-22", px: 88 },
  "2xl": { box: "h-28 w-28 sm:h-32 sm:w-32", px: 128 },
};

const POST_LOGIN_SESSION_KEY = "pq_post_login_logo";
const INITIAL_LOGIN_SEEN_KEY = "pq_initial_login_done";
const SIGNED_OUT_KEY = "pq_signed_out";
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
 * Call right when a user initiates or completes login / re-login
 * (LoginForm, RegisterForm immediate session, Preview Dashboard entry).
 */
export function markPostLoginLogoPending() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(POST_LOGIN_SESSION_KEY, "pending");
    window.localStorage.removeItem(SIGNED_OUT_KEY);
    document.cookie = `${POST_LOGIN_COOKIE}=1; Path=/; Max-Age=90; SameSite=Lax`;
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
 * Call when signing out so logging back in triggers the post-login logo build again.
 */
export function markSignedOutForRelogin() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(POST_LOGIN_SESSION_KEY);
    window.localStorage.removeItem(INITIAL_LOGIN_SEEN_KEY);
    window.localStorage.setItem(SIGNED_OUT_KEY, "1");
    clearCookieFlag(POST_LOGIN_COOKIE);
  } catch {
    // ignore storage errors
  }
}

/**
 * Official Background-Free (`without bg`) Original PsychQuest Logo Mark:
 * Renders the authentic original PsychQuest emblem (`/psychquest-logo-nobg.png`,
 * unmatted directly from `public/psychquest-logo.png` with zero white box).
 */
export function PsychQuestLogoMark({
  size = "sm",
  tone = "auto",
  priority = false,
  className = "",
}: {
  size?: LogoSize;
  tone?: "auto" | "on-dark" | "on-light";
  mode?: "idle" | "reveal" | "loop";
  priority?: boolean;
  className?: string;
}) {
  const { box, px } = SIZE_MAP[size];
  const isOnLight = tone === "on-light";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center bg-transparent select-none transition-transform duration-300 ease-[var(--pq-ease-out)] group-hover:scale-[1.04] ${box} ${className}`}
    >
      <Image
        src="/psychquest-logo-nobg.png"
        alt="PsychQuest logo"
        width={px}
        height={px}
        priority={priority}
        unoptimized
        className={`h-full w-full object-contain ${
          isOnLight
            ? ""
            : "brightness-[1.52] saturate-[1.15] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
        }`}
      />
    </span>
  );
}

/**
 * Custom Background-Free (`without bg`) Structural Build of the ORIGINAL PsychQuest Logo:
 * Progressively constructs the actual original PsychQuest emblem (`/psychquest-logo-nobg.png`)
 * piece-by-piece in 5 deliberate stages until the full original logo locks into place:
 *   1. Pedestal Foot & Open Book Foundation
 *   2. Central Greek Psi (Ψ) Pillar & Top Serif
 *   3. Left & Right Flared Serif Psi Arms
 *   4. Four Diagonal Growth Arrows
 *   5. Top Botanical Flame Crown -> Full Seamless Original Logo
 */
export function PsychQuestStructuralBuild({
  className = "h-32 w-32 sm:h-36 sm:w-36",
}: {
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipBookId = `pq-orig-book-${uid}`;
  const clipStemId = `pq-orig-stem-${uid}`;
  const clipArmsId = `pq-orig-arms-${uid}`;
  const clipArrowsId = `pq-orig-arrows-${uid}`;
  const clipFlameId = `pq-orig-flame-${uid}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center bg-transparent select-none ${className}`}
    >
      <svg
        viewBox="0 0 160 160"
        fill="none"
        aria-hidden="true"
        className="h-full w-full overflow-visible"
      >
        <defs>
          {/* Stage 1 region: Pedestal foot + Open book left & right pages */}
          <clipPath id={clipBookId}>
            <polygon points="34,102 68,102 68,118 60,137 98,137 90,118 90,102 125,102 125,127 97,127 98,137 60,137 61,127 34,127" />
          </clipPath>

          {/* Stage 2 region: Central Psi (Ψ) vertical pillar + top serif bar */}
          <clipPath id={clipStemId}>
            <rect x="67" y="49" width="24" height="88" />
          </clipPath>

          {/* Stage 3 region: Left & Right flared S-curved serif Psi (Ψ) arms */}
          <clipPath id={clipArmsId}>
            <polygon points="68,105 53,101 46,84 39,49 62,49 68,78" />
            <polygon points="90,105 105,101 112,84 119,49 96,49 90,78" />
          </clipPath>

          {/* Stage 4 region: Four diagonal radiating growth arrows */}
          <clipPath id={clipArrowsId}>
            <polygon points="16,56 45,56 54,84 67,102 34,102 16,84" />
            <polygon points="142,56 113,56 104,84 91,102 125,102 142,84" />
          </clipPath>

          {/* Stage 5 region: Top floating botanical flame crown */}
          <clipPath id={clipFlameId}>
            <rect x="66" y="24" width="28" height="25" />
          </clipPath>
        </defs>

        {/* ================================================================
            SUBTLE ARCHITECTURAL BLUEPRINT TRACES (aligned to original logo)
           ================================================================ */}
        {/* Stage 1 trace: Pedestal & Open Book */}
        <path
          pathLength={1}
          d="M79 122L38 121V104M79 122L120 121V104M65 133H93"
          stroke="#2E6B27"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pq-struct-trace"
          style={
            {
              "--trace-dur": "860ms",
              "--trace-delay": "20ms",
            } as React.CSSProperties
          }
        />

        {/* Stage 2 trace: Central Psi Stem & Top Serif */}
        <path
          pathLength={1}
          d="M79 132V52M69 53H89"
          stroke="#245A1F"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="pq-struct-trace"
          style={
            {
              "--trace-dur": "860ms",
              "--trace-delay": "480ms",
            } as React.CSSProperties
          }
        />

        {/* Stage 3 trace: Flared Serif Psi Arms */}
        <path
          pathLength={1}
          d="M69 98C55 95 51 74 44 53M89 98C103 95 107 74 114 53"
          stroke="#357A2C"
          strokeWidth="1.7"
          strokeLinecap="round"
          className="pq-struct-trace"
          style={
            {
              "--trace-dur": "880ms",
              "--trace-delay": "960ms",
            } as React.CSSProperties
          }
        />

        {/* Stage 4 trace: Four Diagonal Growth Arrows */}
        <path
          pathLength={1}
          d="M56 89L34 65M59 98L23 80M102 89L124 65M99 98L135 80"
          stroke="#4E943C"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="pq-struct-trace"
          style={
            {
              "--trace-dur": "860ms",
              "--trace-delay": "1440ms",
            } as React.CSSProperties
          }
        />

        {/* ================================================================
            PROGRESSIVE PIECE-BY-PIECE BUILD OF THE ACTUAL ORIGINAL LOGO
           ================================================================ */}
        {/* Piece 1 (40ms - 660ms): Original Pedestal & Open Book */}
        <g clipPath={`url(#${clipBookId})`}>
          <g
            className="pq-orig-expand-out"
            style={
              {
                "--part-dur": "620ms",
                "--part-delay": "40ms",
              } as React.CSSProperties
            }
          >
            <image
              href="/psychquest-logo-nobg.png"
              x="0"
              y="0"
              width="160"
              height="160"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>

        {/* Piece 2 (500ms - 1140ms): Original Central Psi Pillar & Top Serif */}
        <g clipPath={`url(#${clipStemId})`}>
          <g
            className="pq-orig-grow-up"
            style={
              {
                "--part-dur": "640ms",
                "--part-delay": "500ms",
              } as React.CSSProperties
            }
          >
            <image
              href="/psychquest-logo-nobg.png"
              x="0"
              y="0"
              width="160"
              height="160"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>

        {/* Piece 3 (980ms - 1620ms): Original Flared Serif Psi Arms */}
        <g clipPath={`url(#${clipArmsId})`}>
          <g
            className="pq-orig-grow-up"
            style={
              {
                "--part-dur": "640ms",
                "--part-delay": "980ms",
              } as React.CSSProperties
            }
          >
            <image
              href="/psychquest-logo-nobg.png"
              x="0"
              y="0"
              width="160"
              height="160"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>

        {/* Piece 4 (1460ms - 2080ms): Original Four Diagonal Growth Arrows */}
        <g clipPath={`url(#${clipArrowsId})`}>
          <g
            className="pq-orig-expand-out"
            style={
              {
                "--part-dur": "620ms",
                "--part-delay": "1460ms",
              } as React.CSSProperties
            }
          >
            <image
              href="/psychquest-logo-nobg.png"
              x="0"
              y="0"
              width="160"
              height="160"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>

        {/* Piece 5 (1880ms - 2380ms): Original Top Botanical Flame Crown */}
        <g clipPath={`url(#${clipFlameId})`}>
          <g
            className="pq-orig-grow-up"
            style={
              {
                "--part-dur": "500ms",
                "--part-delay": "1880ms",
              } as React.CSSProperties
            }
          >
            <image
              href="/psychquest-logo-nobg.png"
              x="0"
              y="0"
              width="160"
              height="160"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>

        {/* Final Lock-In (2060ms - 2620ms): Complete Unclipped Original Logo */}
        <image
          href="/psychquest-logo-nobg.png"
          x="0"
          y="0"
          width="160"
          height="160"
          preserveAspectRatio="xMidYMid meet"
          className="pq-struct-fill"
          style={
            {
              "--fill-dur": "560ms",
              "--fill-delay": "2060ms",
            } as React.CSSProperties
          }
        />
      </svg>
    </div>
  );
}

/**
 * Post-Login-Only Structural Original-Logo Gate:
 * Plays ONLY right after initial login or logging back in to the web.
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
      window.localStorage.removeItem(SIGNED_OUT_KEY);
      window.localStorage.setItem(INITIAL_LOGIN_SEEN_KEY, "1");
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
        const reloginAfterSignout =
          window.localStorage.getItem(SIGNED_OUT_KEY) === "1";
        const firstInitialEntry =
          !window.localStorage.getItem(INITIAL_LOGIN_SEEN_KEY);

        pendingLatchRef.current =
          pendingSession ||
          pendingCookie ||
          reloginAfterSignout ||
          firstInitialEntry;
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
    }, 2480);
    const exitTimer = window.setTimeout(() => {
      pendingLatchRef.current = false;
      setPhase("exiting");
    }, 2980);
    const hideTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, 3340);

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
      style={{
        background:
          "radial-gradient(circle at 50% 42%, rgba(252, 254, 250, 0.96) 0%, rgba(241, 246, 237, 0.98) 64%, rgba(231, 240, 225, 0.99) 100%)",
      }}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center px-6 text-center backdrop-blur-xl transition-opacity duration-350 ease-[var(--pq-ease-out)] ${
        phase === "exiting" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Background-free structural construction of the authentic original PsychQuest logo */}
      <PsychQuestStructuralBuild />

      <div className="mt-5 space-y-1">
        <p className="text-base font-bold tracking-[0.14em] text-[#0F2E12] uppercase sm:text-lg">
          PSYCHQUEST
        </p>
        <p className="text-xs font-medium text-[#4b6043] transition-opacity duration-300">
          {phase === "complete"
            ? "Study workspace ready"
            : "Preparing your academic workspace"}
        </p>
      </div>

      {/* Subtle botanical structural progress indicator */}
      <div
        aria-hidden="true"
        className="mt-4 h-1 w-40 overflow-hidden rounded-full bg-[#ddead1]"
      >
        <div
          className="h-full rounded-full bg-[#245A1F] transition-all duration-[2500ms] ease-[var(--pq-ease-out)]"
          style={{
            width:
              phase === "complete" || phase === "exiting" ? "100%" : "88%",
          }}
        />
      </div>

      <button
        type="button"
        onClick={finishAndDismiss}
        className="mt-6 min-h-9 rounded-full border border-[#c7ddb5] bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#245A1F] shadow-2xs transition-colors hover:border-[#9CC481] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245A1F] cursor-pointer"
      >
        Continue to workspace
      </button>
    </div>
  );
}
