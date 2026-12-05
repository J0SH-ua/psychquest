"use client";

import React, { useCallback, useEffect, useState } from "react";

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
 * Call right when a user completes initial login or logs back in
 * (LoginForm, RegisterForm immediate session, etc.).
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
 * Crisp, background-free (`without bg`) vector PsychQuest Emblem:
 * Open academic book pages + serif Greek Psi (Ψ) + 4 radiating growth arrows + botanical sprout crown.
 */
export function PsychQuestLogoMark({
  size = "sm",
  tone = "auto",
  className = "",
}: {
  size?: LogoSize;
  tone?: "auto" | "on-dark" | "on-light";
  mode?: "idle" | "reveal" | "loop";
  priority?: boolean;
  className?: string;
}) {
  const isOnLight = tone === "on-light";
  const primaryFill = isOnLight ? "#1F5E24" : "#6CC25E";
  const secondaryFill = isOnLight ? "#388E3C" : "#9BE086";
  const crownFill = isOnLight ? "#4CAF50" : "#C5F2B4";
  const bookAccent = isOnLight ? "#16461A" : "#4CA644";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center bg-transparent select-none transition-transform duration-300 ease-[var(--pq-ease-out)] group-hover:scale-[1.04] ${SIZE_MAP[size]} ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="h-full w-full overflow-visible"
      >
        {/* Open Book Lower Layer */}
        <path
          d="M14 98C30 90 46 91 60 100C74 91 90 90 106 98L102 105C88 98 73 99 60 108C47 99 32 98 18 105L14 98Z"
          fill={bookAccent}
        />
        {/* Open Book Upper Sculpted Pages */}
        <path
          d="M18 90C33 82 47 84 60 93C73 84 87 82 102 90L99 95.5C86 88.5 73 90 60 98.5C47 90 34 88.5 21 95.5L18 90Z"
          fill={secondaryFill}
        />

        {/* Four Diagonal Radiating Growth Arrows */}
        {/* Upper-Left Growth Arrow */}
        <path
          d="M49 52L27 30M27 30H38.5M27 30V41.5"
          stroke={secondaryFill}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Upper-Right Growth Arrow */}
        <path
          d="M71 52L93 30M93 30H81.5M93 30V41.5"
          stroke={secondaryFill}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lower-Left Growth Arrow */}
        <path
          d="M46 69L20 56M20 56L30.5 54.5M20 56L25.5 65"
          stroke={bookAccent}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lower-Right Growth Arrow */}
        <path
          d="M74 69L100 56M100 56L89.5 54.5M100 56L94.5 65"
          stroke={bookAccent}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Sculpted Serif Greek Psi (Ψ) */}
        {/* Psi Curved Arms */}
        <path
          d="M34 37V45C34 61.5 44 71.5 60 72.5C76 71.5 86 61.5 86 45V37"
          stroke={primaryFill}
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        {/* Psi Central Pillar */}
        <path
          d="M60 30V93"
          stroke={primaryFill}
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Academic Serif Caps on Left, Center, Right */}
        <path
          d="M28.5 36.5H39.5M80.5 36.5H91.5M53.5 30H66.5"
          stroke={primaryFill}
          strokeWidth="4.4"
          strokeLinecap="round"
        />

        {/* Botanical Sprout / Flame Crown at Top Apex */}
        <path
          d="M60 25.5C53.5 19.5 54.2 11.5 60 6.5C65.8 11.5 66.5 19.5 60 25.5Z"
          fill={crownFill}
        />
      </svg>
    </span>
  );
}

/**
 * Custom Background-Free (`without bg`) Structural Logo Construction:
 * Slowly draws the logo's architectural linework in 4 deliberate stages
 * (Book Spine & Pages -> Psi Pillar & Serif Arms -> Radiating Growth Arrows & Sprout -> Full Solidified Logo).
 */
export function PsychQuestStructuralBuild({
  className = "h-28 w-28 sm:h-34 sm:w-34",
}: {
  className?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center bg-transparent ${className}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="h-full w-full overflow-visible"
      >
        {/* ================================================================
            WIREFRAME CONSTRUCTION STAGES (pathLength="1" progressive draw)
           ================================================================ */}

        {/* Stage 1 (0ms - 680ms): Open Book Base & Layered Academic Pages */}
        <path
          pathLength={1}
          d="M60 100C46 91 30 90 14 98L18 105C32 98 47 99 60 108C73 99 88 98 102 105L106 98C90 90 74 91 60 100Z"
          stroke="#7ED470"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "680ms",
              "--draw-delay": "40ms",
            } as React.CSSProperties
          }
        />
        <path
          pathLength={1}
          d="M60 93C47 84 33 82 18 90L21 95.5C34 88.5 47 90 60 98.5C73 90 86 88.5 99 95.5L102 90C87 82 73 84 60 93Z"
          stroke="#A9E89C"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "660ms",
              "--draw-delay": "220ms",
            } as React.CSSProperties
          }
        />

        {/* Stage 2 (520ms - 1340ms): Central Psi Pillar, Sweeping Arms & Serif Caps */}
        <path
          pathLength={1}
          d="M60 93V30"
          stroke="#9BE086"
          strokeWidth="4.2"
          strokeLinecap="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "680ms",
              "--draw-delay": "520ms",
            } as React.CSSProperties
          }
        />
        <path
          pathLength={1}
          d="M60 72.5C44 71.5 34 61.5 34 45V37"
          stroke="#9BE086"
          strokeWidth="3.8"
          strokeLinecap="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "680ms",
              "--draw-delay": "760ms",
            } as React.CSSProperties
          }
        />
        <path
          pathLength={1}
          d="M60 72.5C76 71.5 86 61.5 86 45V37"
          stroke="#9BE086"
          strokeWidth="3.8"
          strokeLinecap="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "680ms",
              "--draw-delay": "760ms",
            } as React.CSSProperties
          }
        />
        <path
          pathLength={1}
          d="M28.5 36.5H39.5M80.5 36.5H91.5M53.5 30H66.5"
          stroke="#C5F2B4"
          strokeWidth="3.2"
          strokeLinecap="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "460ms",
              "--draw-delay": "1080ms",
            } as React.CSSProperties
          }
        />

        {/* Stage 3 (1120ms - 1820ms): Four Outward Growth Arrows & Botanical Crown */}
        <path
          pathLength={1}
          d="M49 52L27 30M27 30H38.5M27 30V41.5"
          stroke="#B5EEAA"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "600ms",
              "--draw-delay": "1140ms",
            } as React.CSSProperties
          }
        />
        <path
          pathLength={1}
          d="M71 52L93 30M93 30H81.5M93 30V41.5"
          stroke="#B5EEAA"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "600ms",
              "--draw-delay": "1140ms",
            } as React.CSSProperties
          }
        />
        <path
          pathLength={1}
          d="M46 69L20 56M20 56L30.5 54.5M20 56L25.5 65"
          stroke="#7ED470"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "560ms",
              "--draw-delay": "1300ms",
            } as React.CSSProperties
          }
        />
        <path
          pathLength={1}
          d="M74 69L100 56M100 56L89.5 54.5M100 56L94.5 65"
          stroke="#7ED470"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "560ms",
              "--draw-delay": "1300ms",
            } as React.CSSProperties
          }
        />
        <path
          pathLength={1}
          d="M60 25.5C53.5 19.5 54.2 11.5 60 6.5C65.8 11.5 66.5 19.5 60 25.5Z"
          stroke="#D7FAD0"
          strokeWidth="2.6"
          strokeLinejoin="round"
          className="pq-struct-stroke"
          style={
            {
              "--draw-dur": "520ms",
              "--draw-delay": "1420ms",
            } as React.CSSProperties
          }
        />

        {/* ================================================================
            STAGE 4 (1680ms - 2360ms): SOLIDIFY INTO COMPLETE FULL LOGO
           ================================================================ */}
        <g
          className="pq-struct-fill"
          style={
            {
              "--fill-dur": "680ms",
              "--fill-delay": "1680ms",
            } as React.CSSProperties
          }
        >
          <path
            d="M14 98C30 90 46 91 60 100C74 91 90 90 106 98L102 105C88 98 73 99 60 108C47 99 32 98 18 105L14 98Z"
            fill="#4CA644"
          />
          <path
            d="M18 90C33 82 47 84 60 93C73 84 87 82 102 90L99 95.5C86 88.5 73 90 60 98.5C47 90 34 88.5 21 95.5L18 90Z"
            fill="#9BE086"
          />
          <path
            d="M49 52L27 30M27 30H38.5M27 30V41.5"
            stroke="#9BE086"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M71 52L93 30M93 30H81.5M93 30V41.5"
            stroke="#9BE086"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M46 69L20 56M20 56L30.5 54.5M20 56L25.5 65"
            stroke="#5BB851"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M74 69L100 56M100 56L89.5 54.5M100 56L94.5 65"
            stroke="#5BB851"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M34 37V45C34 61.5 44 71.5 60 72.5C76 71.5 86 61.5 86 45V37"
            stroke="#6CC25E"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M60 30V93"
            stroke="#6CC25E"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M28.5 36.5H39.5M80.5 36.5H91.5M53.5 30H66.5"
            stroke="#8BD97C"
            strokeWidth="4.4"
            strokeLinecap="round"
          />
          <path
            d="M60 25.5C53.5 19.5 54.2 11.5 60 6.5C65.8 11.5 66.5 19.5 60 25.5Z"
            fill="#D4F9CC"
            className="pq-struct-crown"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Post-Login-Only Structural Logo Gate:
 * Plays ONLY immediately after initial login or logging back in to the web.
 * Never triggers on pre-login auth pages, internal route transitions, or skeleton loaders.
 */
export function PostLoginLogoGate() {
  const [phase, setPhase] = useState<"hidden" | "building" | "complete" | "exiting">("hidden");

  const finishAndConsume = useCallback(() => {
    try {
      window.sessionStorage.removeItem(POST_LOGIN_SESSION_KEY);
      window.localStorage.removeItem(SIGNED_OUT_KEY);
      window.localStorage.setItem(INITIAL_LOGIN_SEEN_KEY, "1");
      clearCookieFlag(POST_LOGIN_COOKIE);
    } catch {
      // ignore storage errors
    }
    setPhase("exiting");
    window.setTimeout(() => setPhase("hidden"), 360);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let shouldTrigger = false;
    try {
      const pendingSession =
        window.sessionStorage.getItem(POST_LOGIN_SESSION_KEY) === "pending";
      const pendingCookie = readCookieFlag(POST_LOGIN_COOKIE);
      const reloginAfterSignout =
        window.localStorage.getItem(SIGNED_OUT_KEY) === "1";
      const firstInitialEntry =
        !window.localStorage.getItem(INITIAL_LOGIN_SEEN_KEY);

      shouldTrigger =
        pendingSession ||
        pendingCookie ||
        reloginAfterSignout ||
        firstInitialEntry;

      if (shouldTrigger) {
        // Consume immediately so concurrent effects or fast refreshes never replay it
        window.sessionStorage.removeItem(POST_LOGIN_SESSION_KEY);
        window.localStorage.removeItem(SIGNED_OUT_KEY);
        window.localStorage.setItem(INITIAL_LOGIN_SEEN_KEY, "1");
        clearCookieFlag(POST_LOGIN_COOKIE);
      }
    } catch {
      shouldTrigger = false;
    }

    if (!shouldTrigger) return;

    if (reduceMotion) {
      return;
    }

    const startTimer = window.setTimeout(() => {
      setPhase("building");
    }, 0);
    const completeTimer = window.setTimeout(() => {
      setPhase("complete");
    }, 2200);
    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 2750);
    const hideTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, 3120);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(completeTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Signing in to PsychQuest"
      style={{
        background:
          "radial-gradient(circle at 50% 42%, rgba(25, 64, 29, 0.96) 0%, rgba(12, 33, 15, 0.98) 62%, rgba(7, 20, 9, 0.99) 100%)",
      }}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center px-6 text-center backdrop-blur-xl transition-opacity duration-350 ease-[var(--pq-ease-out)] ${
        phase === "exiting" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Background-free structural construction of the official PsychQuest emblem */}
      <PsychQuestStructuralBuild />

      <div className="mt-6 space-y-1.5">
        <p className="text-base font-bold tracking-[0.14em] text-white uppercase sm:text-lg">
          PSYCHQUEST
        </p>
        <p className="text-xs font-medium text-[#B5C99A] transition-opacity duration-300">
          {phase === "complete"
            ? "Study workspace ready"
            : "Preparing your academic workspace"}
        </p>
      </div>

      {/* Subtle structural build progress bar */}
      <div
        aria-hidden="true"
        className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-white/10"
      >
        <div
          className="h-full rounded-full bg-[#8BD97C] transition-all duration-[2300ms] ease-[var(--pq-ease-out)]"
          style={{
            width:
              phase === "complete" || phase === "exiting" ? "100%" : "88%",
          }}
        />
      </div>

      <button
        type="button"
        onClick={finishAndConsume}
        className="mt-7 min-h-9 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#CFE1B9] transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] cursor-pointer"
      >
        Continue to workspace
      </button>
    </div>
  );
}
