"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Check, Loader2 } from "lucide-react";

type FeedbackState = {
  pendingPath: string | null;
  workingLabel: string | null;
  doneLabel: string | null;
  active: boolean;
};

let currentState: FeedbackState = {
  pendingPath: null,
  workingLabel: null,
  doneLabel: null,
  active: false,
};

const listeners = new Set<() => void>();
let workingClearTimer: ReturnType<typeof setTimeout> | null = null;
let doneClearTimer: ReturnType<typeof setTimeout> | null = null;
let safetyNavTimer: ReturnType<typeof setTimeout> | null = null;

function emit() {
  listeners.forEach((fn) => fn());
}

function subscribeFeedback(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getFeedbackSnapshot(): FeedbackState {
  return currentState;
}

const SERVER_SNAPSHOT: FeedbackState = {
  pendingPath: null,
  workingLabel: null,
  doneLabel: null,
  active: false,
};

function getServerFeedbackSnapshot(): FeedbackState {
  return SERVER_SNAPSHOT;
}

function clearDomLoadingMarks() {
  if (typeof document === "undefined") return;
  document
    .querySelectorAll<HTMLElement>('[data-pq-loading="true"]')
    .forEach((el) => {
      delete el.dataset.pqLoading;
    });
}

/**
 * Trigger an explicit working/loading status indicator for any client-side action,
 * filter update, section switch, format switch, or background conversion.
 */
export function notifyWorking(label = "Working...", durationMs = 420) {
  if (typeof window === "undefined") return;
  if (workingClearTimer) clearTimeout(workingClearTimer);
  if (doneClearTimer) clearTimeout(doneClearTimer);

  currentState = {
    ...currentState,
    workingLabel: label,
    doneLabel: null,
    active: true,
  };
  emit();

  if (durationMs > 0) {
    workingClearTimer = setTimeout(() => {
      currentState = {
        ...currentState,
        workingLabel: null,
        doneLabel: "Updated",
        active: Boolean(currentState.pendingPath),
      };
      emit();

      doneClearTimer = setTimeout(() => {
        currentState = {
          ...currentState,
          doneLabel: null,
        };
        emit();
      }, 650);
    }, durationMs);
  }
}

export function clearWorking(doneMessage?: string) {
  if (typeof window === "undefined") return;
  if (workingClearTimer) clearTimeout(workingClearTimer);
  if (doneClearTimer) clearTimeout(doneClearTimer);

  currentState = {
    ...currentState,
    workingLabel: null,
    doneLabel: doneMessage ?? null,
    active: Boolean(currentState.pendingPath),
  };
  emit();

  if (doneMessage) {
    doneClearTimer = setTimeout(() => {
      currentState = {
        ...currentState,
        doneLabel: null,
      };
      emit();
    }, 850);
  }
}

export function setPendingNavigation(targetPath: string | null) {
  if (typeof window === "undefined") return;
  if (safetyNavTimer) clearTimeout(safetyNavTimer);

  if (!targetPath) {
    clearDomLoadingMarks();
    currentState = {
      ...currentState,
      pendingPath: null,
      active: Boolean(currentState.workingLabel),
    };
    emit();
    return;
  }

  currentState = {
    ...currentState,
    pendingPath: targetPath,
    workingLabel: currentState.workingLabel ?? "Opening page...",
    doneLabel: null,
    active: true,
  };
  emit();

  // Safety auto-reset so a cancelled or no-op navigation never gets stuck
  safetyNavTimer = setTimeout(() => {
    clearDomLoadingMarks();
    currentState = {
      ...currentState,
      pendingPath: null,
      workingLabel: null,
      active: false,
    };
    emit();
  }, 6000);
}

/**
 * Hook returning the optimistic target pathname when a navigation link was just clicked,
 * falling back to the committed `pathname`. Lets navbars & left panels move their
 * active highlight immediately upon click!
 */
export function useOptimisticPathname(committedPathname: string): {
  effectivePathname: string;
  pendingPath: string | null;
} {
  const snap = useSyncExternalStore(
    subscribeFeedback,
    getFeedbackSnapshot,
    getServerFeedbackSnapshot,
  );
  return {
    effectivePathname: snap.pendingPath ?? committedPathname,
    pendingPath: snap.pendingPath,
  };
}

function RouteChangeListener() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams?.toString() ?? ""}`;
  const prevKeyRef = useRef<string>(routeKey);

  useEffect(() => {
    if (prevKeyRef.current !== routeKey) {
      prevKeyRef.current = routeKey;
      clearDomLoadingMarks();
      if (safetyNavTimer) clearTimeout(safetyNavTimer);
      if (workingClearTimer) clearTimeout(workingClearTimer);
      currentState = {
        pendingPath: null,
        workingLabel: null,
        doneLabel: null,
        active: false,
      };
      emit();
    }
  }, [routeKey]);

  return null;
}

export function GlobalNavigationFeedback() {
  const snap = useSyncExternalStore(
    subscribeFeedback,
    getFeedbackSnapshot,
    getServerFeedbackSnapshot,
  );
  const [barVisible, setBarVisible] = useState(false);
  const [barProgress, setBarProgress] = useState(0);

  const handleGlobalClick = useCallback((event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = event.target as HTMLElement | null;
    if (!target) return;

    // 1. Tactile click feedback on interactive buttons, tabs, options, menu items, summary
    const interactiveEl = target.closest<HTMLElement>(
      'button:not(:disabled), [role="tab"], [role="option"], [role="menuitem"], [role="radio"], [role="checkbox"], summary',
    );
    if (interactiveEl) {
      interactiveEl.dataset.pqClicked = "true";
      window.setTimeout(() => {
        if (interactiveEl.isConnected) {
          delete interactiveEl.dataset.pqClicked;
        }
      }, 360);

      // For option/tab/filter selections, surface subtle visual working feedback
      const role = interactiveEl.getAttribute("role");
      if (
        role === "tab" ||
        role === "option" ||
        role === "menuitem" ||
        interactiveEl.dataset.pqOption === "true"
      ) {
        notifyWorking("Applying...", 320);
      }
    }

    // 2. Internal `<a href="...">` / Next.js `<Link>` click -> immediate loading indicator
    const anchor = target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor) return;
    if (anchor.target && anchor.target !== "_self") return;
    if (anchor.hasAttribute("download")) return;

    const rawHref = anchor.getAttribute("href") ?? "";
    if (
      !rawHref ||
      rawHref.startsWith("mailto:") ||
      rawHref.startsWith("tel:") ||
      rawHref.startsWith("javascript:")
    ) {
      return;
    }

    // Same-page hash jump (`#section-...`) -> immediate tactile feedback + section highlight pulse
    if (rawHref.startsWith("#")) {
      anchor.dataset.pqClicked = "true";
      window.setTimeout(() => {
        if (anchor.isConnected) delete anchor.dataset.pqClicked;
      }, 380);
      notifyWorking("Jumping to section...", 340);
      return;
    }

    try {
      const nextUrl = new URL(rawHref, window.location.href);
      if (nextUrl.origin !== window.location.origin) return;

      const currentFull = `${window.location.pathname}${window.location.search}`;
      const nextFull = `${nextUrl.pathname}${nextUrl.search}`;

      if (nextFull === currentFull) {
        if (nextUrl.hash && nextUrl.hash !== window.location.hash) {
          notifyWorking("Jumping to section...", 320);
        } else {
          anchor.dataset.pqClicked = "true";
          window.setTimeout(() => {
            if (anchor.isConnected) delete anchor.dataset.pqClicked;
          }, 320);
        }
        return;
      }

      clearDomLoadingMarks();
      anchor.dataset.pqLoading = "true";
      setPendingNavigation(nextUrl.pathname);
    } catch {
      // ignore malformed href
    }
  }, []);

  useEffect(() => {
    document.addEventListener("click", handleGlobalClick, true);
    return () => document.removeEventListener("click", handleGlobalClick, true);
  }, [handleGlobalClick]);

  // Top progress bar lifecycle
  useEffect(() => {
    if (snap.active) {
      const t0 = window.setTimeout(() => {
        setBarVisible(true);
        setBarProgress(26);
      }, 0);
      const t1 = window.setTimeout(() => setBarProgress(64), 140);
      const t2 = window.setTimeout(() => setBarProgress(84), 420);
      return () => {
        window.clearTimeout(t0);
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    if (barVisible) {
      const tDone = window.setTimeout(() => setBarProgress(100), 0);
      const tHide = window.setTimeout(() => {
        setBarVisible(false);
        setBarProgress(0);
      }, 240);
      return () => {
        window.clearTimeout(tDone);
        window.clearTimeout(tHide);
      };
    }
  }, [snap.active, barVisible]);

  const pillText = snap.workingLabel ?? snap.doneLabel;

  return (
    <>
      <Suspense fallback={null}>
        <RouteChangeListener />
      </Suspense>

      {/* Global Top Navigation & Action Progress Bar */}
      {barVisible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[115] h-[3px] overflow-hidden bg-[#245A1F]/15"
        >
          <div
            className="h-full bg-gradient-to-r from-[#3F7A2E] via-[#7AD36B] to-[#B4F0A7] shadow-[0_0_10px_rgba(122,211,107,0.75)] transition-[width] duration-200 ease-out"
            style={{ width: `${barProgress}%` }}
          />
        </div>
      )}

      {/* Compact Non-Blocking Working / Clicked Status Pill */}
      {pillText && (
        <div
          role="status"
          aria-live="polite"
          className="pq-micro-chip pointer-events-none fixed bottom-20 right-3.5 z-[110] inline-flex items-center gap-1.5 rounded-full border border-[#245A1F]/25 bg-[#0F2E12]/95 px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-lg backdrop-blur-md md:bottom-5 md:right-5 dark:border-[#8BD97C]/30 dark:bg-[#17361B]/95"
        >
          {snap.workingLabel ? (
            <Loader2
              className="h-3.5 w-3.5 shrink-0 animate-spin text-[#9BE086]"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          ) : (
            <Check
              className="h-3.5 w-3.5 shrink-0 text-[#9BE086]"
              strokeWidth={2.4}
              aria-hidden="true"
            />
          )}
          <span>{pillText}</span>
        </div>
      )}
    </>
  );
}
