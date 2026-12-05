"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Check, Loader2 } from "lucide-react";

type FeedbackState = {
  /** Optimistic pathname for immediate active-tab highlight (even on cached routes). */
  optimisticPath: string | null;
  /** Route currently changing, including cached routes that resolve immediately. */
  pendingPath: string | null;
  /** Full pathname + query key used to keep route skeletons visible until ready. */
  pendingRouteKey: string | null;
  /** Keeps the transition skeleton mounted briefly for its exit reveal. */
  navigationSkeletonPath: string | null;
  navigationSkeletonLeaving: boolean;
  workingLabel: string | null;
  doneLabel: string | null;
  active: boolean;
};

let currentState: FeedbackState = {
  optimisticPath: null,
  pendingPath: null,
  pendingRouteKey: null,
  navigationSkeletonPath: null,
  navigationSkeletonLeaving: false,
  workingLabel: null,
  doneLabel: null,
  active: false,
};

/**
 * Tracks routes already rendered in this session so ordinary rerenders do not show a
 * fallback. Active navigation deliberately overrides this cache to replay the idle skeleton.
 */
const renderedRoutes = new Set<string>();
const renderedRouteListeners = new Set<() => void>();
let renderedRouteRevision = 0;

function notifyRenderedRoutesChanged() {
  renderedRouteRevision += 1;
  renderedRouteListeners.forEach((listener) => listener());
}

function normalizeRouteKey(pathname: string, search = ""): string {
  const cleanSearch = search.startsWith("?") ? search.slice(1) : search;
  return cleanSearch ? `${pathname}?${cleanSearch}` : pathname;
}

export function isRouteAlreadyRendered(pathname: string, search = ""): boolean {
  return renderedRoutes.has(normalizeRouteKey(pathname, search));
}

function markRouteRendered(pathname: string, search = "") {
  const sizeBefore = renderedRoutes.size;
  const routeKey = normalizeRouteKey(pathname, search);
  renderedRoutes.add(routeKey);
  if (!search) renderedRoutes.add(pathname);
  if (renderedRoutes.size !== sizeBefore) notifyRenderedRoutesChanged();
}

function hasRouteSkeleton(routeKey: string) {
  if (typeof document === "undefined") return false;
  return Array.from(document.querySelectorAll<HTMLElement>("[data-pq-route-skeleton]")).some(
    (element) => element.dataset.pqRouteSkeleton === routeKey,
  );
}

/**
 * Clear the client-side rendered-route set after content mutations so returning to a
 * route can show its loading feedback again. Server data freshness is handled by the
 * mutation flow's `revalidatePath()` and/or `router.refresh()` calls.
 */
export function invalidateRenderedRoutes() {
  if (renderedRoutes.size === 0) return;
  renderedRoutes.clear();
  notifyRenderedRoutesChanged();
}

function subscribeRenderedRoutes(listener: () => void) {
  renderedRouteListeners.add(listener);
  return () => renderedRouteListeners.delete(listener);
}

function getRenderedRouteRevision() {
  return renderedRouteRevision;
}

const SERVER_RENDERED_ROUTE_REVISION = 0;

const listeners = new Set<() => void>();
let workingDelayTimer: ReturnType<typeof setTimeout> | null = null;
let workingClearTimer: ReturnType<typeof setTimeout> | null = null;
let doneClearTimer: ReturnType<typeof setTimeout> | null = null;
let navLoadingDelayTimer: ReturnType<typeof setTimeout> | null = null;
let navMinimumTimer: ReturnType<typeof setTimeout> | null = null;
let navigationSkeletonClearTimer: ReturnType<typeof setTimeout> | null = null;
let safetyNavTimer: ReturnType<typeof setTimeout> | null = null;
let navObserver: MutationObserver | null = null;
let navStartedAt = 0;
let navRouteCommitted = false;
let navCommittedRouteKey: string | null = null;
let navCommittedPath: string | null = null;
const MIN_NAV_SKELETON_MS = 420;
const MAX_NAV_SKELETON_MS = 12_000;
const NAVIGATION_SKELETON_EXIT_MS = 180;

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
  optimisticPath: null,
  pendingPath: null,
  pendingRouteKey: null,
  navigationSkeletonPath: null,
  navigationSkeletonLeaving: false,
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

function hasPendingRoutePanels(routeKey: string, pathname: string) {
  if (hasRouteSkeleton(routeKey)) return true;
  const routeEntry = Array.from(
    document.querySelectorAll<HTMLElement>("[data-pq-route-entry]"),
  ).find((element) => element.dataset.pqRouteEntry === pathname);
  return Boolean(
    routeEntry?.querySelector('[aria-busy="true"], [data-pq-panel-loading="true"]'),
  );
}

function stopNavigationObserver() {
  navObserver?.disconnect();
  navObserver = null;
}

function finishPendingNavigation() {
  if (navLoadingDelayTimer) clearTimeout(navLoadingDelayTimer);
  if (navMinimumTimer) clearTimeout(navMinimumTimer);
  if (navigationSkeletonClearTimer) clearTimeout(navigationSkeletonClearTimer);
  if (safetyNavTimer) clearTimeout(safetyNavTimer);
  navLoadingDelayTimer = null;
  navMinimumTimer = null;
  navigationSkeletonClearTimer = null;
  safetyNavTimer = null;
  stopNavigationObserver();
  clearDomLoadingMarks();

  const skeletonPath = currentState.pendingPath;
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const playExitReveal = Boolean(skeletonPath) && !reducedMotion;

  navStartedAt = 0;
  navRouteCommitted = false;
  navCommittedRouteKey = null;
  navCommittedPath = null;
  currentState = {
    ...currentState,
    optimisticPath: null,
    pendingPath: null,
    pendingRouteKey: null,
    navigationSkeletonPath: playExitReveal ? skeletonPath : null,
    navigationSkeletonLeaving: playExitReveal,
    workingLabel: null,
    doneLabel: null,
    active: false,
  };

  if (playExitReveal) {
    navigationSkeletonClearTimer = setTimeout(() => {
      navigationSkeletonClearTimer = null;
      currentState = {
        ...currentState,
        navigationSkeletonPath: null,
        navigationSkeletonLeaving: false,
      };
      emit();
    }, NAVIGATION_SKELETON_EXIT_MS);
  }
  emit();
}

function maybeFinishPendingNavigation() {
  if (!navRouteCommitted || !navCommittedRouteKey || !navCommittedPath) return;
  if (hasPendingRoutePanels(navCommittedRouteKey, navCommittedPath)) return;

  const remaining = MIN_NAV_SKELETON_MS - (Date.now() - navStartedAt);
  if (remaining > 0) {
    if (!navMinimumTimer) {
      navMinimumTimer = setTimeout(() => {
        navMinimumTimer = null;
        maybeFinishPendingNavigation();
      }, remaining);
    }
    return;
  }

  finishPendingNavigation();
}

function observePendingRoutePanels() {
  stopNavigationObserver();
  if (typeof document === "undefined" || !document.body || typeof MutationObserver === "undefined") return;
  navObserver = new MutationObserver(() => {
    maybeFinishPendingNavigation();
  });
  navObserver.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["data-pq-route-skeleton", "aria-busy", "data-pq-panel-loading"],
  });
}

/**
 * Trigger a working/loading indicator ONLY for genuine async operations (uploads,
 * conversions, server actions). Short/instant operations (< 150ms) auto-cancel
 * before showing a spinner.
 */
export function notifyWorking(label = "Working...", durationMs = 0) {
  if (typeof window === "undefined") return;
  if (workingDelayTimer) clearTimeout(workingDelayTimer);
  if (workingClearTimer) clearTimeout(workingClearTimer);
  if (doneClearTimer) clearTimeout(doneClearTimer);

  // If durationMs > 0 and very brief, only show if still active after 140ms
  workingDelayTimer = setTimeout(() => {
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
          doneLabel: null,
          active: Boolean(currentState.pendingPath),
        };
        emit();
      }, durationMs);
    }
  }, 130);
}

export function clearWorking(doneMessage?: string) {
  if (typeof window === "undefined") return;
  if (workingDelayTimer) {
    clearTimeout(workingDelayTimer);
    workingDelayTimer = null;
  }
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

export function setPendingNavigation(
  targetPath: string | null,
  options?: { routeKey?: string; anchor?: HTMLElement | null },
) {
  if (typeof window === "undefined") return;
  if (!targetPath) {
    finishPendingNavigation();
    return;
  }

  if (workingDelayTimer) clearTimeout(workingDelayTimer);
  if (workingClearTimer) clearTimeout(workingClearTimer);
  if (doneClearTimer) clearTimeout(doneClearTimer);
  if (navLoadingDelayTimer) clearTimeout(navLoadingDelayTimer);
  if (navMinimumTimer) clearTimeout(navMinimumTimer);
  if (navigationSkeletonClearTimer) clearTimeout(navigationSkeletonClearTimer);
  navigationSkeletonClearTimer = null;
  if (safetyNavTimer) clearTimeout(safetyNavTimer);
  stopNavigationObserver();
  clearDomLoadingMarks();

  const routeKey = options?.routeKey ?? normalizeRouteKey(targetPath);
  const anchorEl = options?.anchor ?? null;
  const isInsideMainNav = Boolean(
    anchorEl?.closest("[data-pq-header], .pq-mobile-bottom-nav"),
  );

  navStartedAt = Date.now();
  navRouteCommitted = false;
  navCommittedRouteKey = null;
  navCommittedPath = null;
  currentState = {
    ...currentState,
    optimisticPath: targetPath,
    pendingPath: targetPath,
    pendingRouteKey: routeKey,
    navigationSkeletonPath: targetPath,
    navigationSkeletonLeaving: false,
    workingLabel: "Loading page...",
    doneLabel: null,
    active: true,
  };
  emit();
  observePendingRoutePanels();

  navLoadingDelayTimer = setTimeout(() => {
    if (anchorEl && anchorEl.isConnected && !isInsideMainNav) {
      anchorEl.dataset.pqLoading = "true";
    }
    navLoadingDelayTimer = null;
  }, 110);

  safetyNavTimer = setTimeout(finishPendingNavigation, MAX_NAV_SKELETON_MS);
}

/**
 * Hook returning:
 * - `effectivePathname`: updates immediately on click so active nav highlights move right away.
 * - `pendingPath`: non-null while any route transition is loading, including cached revisits.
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
    effectivePathname: snap.optimisticPath ?? committedPathname,
    pendingPath: snap.pendingPath,
  };
}

function RouteChangeListener() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchStr = searchParams?.toString() ?? "";
  const routeKey = normalizeRouteKey(pathname, searchStr);
  const prevKeyRef = useRef<string>(routeKey);

  useLayoutEffect(() => {
    // A route is not considered rendered while its route-level skeleton is visible.
    if (!hasRouteSkeleton(routeKey)) markRouteRendered(pathname, searchStr);

    if (prevKeyRef.current !== routeKey) {
      prevKeyRef.current = routeKey;
      clearDomLoadingMarks();
      if (navLoadingDelayTimer) {
        clearTimeout(navLoadingDelayTimer);
        navLoadingDelayTimer = null;
      }
      if (workingDelayTimer) {
        clearTimeout(workingDelayTimer);
        workingDelayTimer = null;
      }
      if (workingClearTimer) clearTimeout(workingClearTimer);
      if (doneClearTimer) clearTimeout(doneClearTimer);

      // Also cover programmatic pushes and browser back/forward, not just clicked links.
      if (currentState.pendingRouteKey !== routeKey) {
        setPendingNavigation(pathname, { routeKey });
      }

      navRouteCommitted = true;
      navCommittedRouteKey = routeKey;
      navCommittedPath = pathname;
      currentState = {
        ...currentState,
        optimisticPath: pathname,
        pendingPath: pathname,
        pendingRouteKey: routeKey,
        workingLabel: "Loading page...",
        doneLabel: null,
        active: true,
      };
      emit();
      if (!navObserver) observePendingRoutePanels();
      maybeFinishPendingNavigation();
    }
  }, [pathname, routeKey, searchStr]);

  return null;
}

function RouteSkeletonGateContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const search = searchParams?.toString() ?? "";

  useSyncExternalStore(
    subscribeRenderedRoutes,
    getRenderedRouteRevision,
    () => SERVER_RENDERED_ROUTE_REVISION,
  );
  const feedback = useSyncExternalStore(
    subscribeFeedback,
    getFeedbackSnapshot,
    getServerFeedbackSnapshot,
  );

  const routeKey = normalizeRouteKey(pathname, search);
  useEffect(() => {
    return () => {
      queueMicrotask(() => {
        if (typeof window === "undefined") return;
        const currentKey = normalizeRouteKey(window.location.pathname, window.location.search);
        if (currentKey === routeKey && !hasRouteSkeleton(routeKey)) {
          markRouteRendered(pathname, search);
        }
      });
    };
  }, [pathname, routeKey, search]);

  if (
    isRouteAlreadyRendered(pathname, search) &&
    feedback.pendingRouteKey !== routeKey
  ) {
    return null;
  }
  return (
    <div data-pq-route-skeleton={routeKey} style={{ display: "contents" }}>
      {children}
    </div>
  );
}

/**
 * Replays a route's idle skeleton when that route is actively loading, including cached
 * revisits and query-string changes. Outside a navigation, previously rendered routes
 * keep their existing content instead of flashing an unrelated fallback.
 */
export function RouteSkeletonGate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={children}>
      <RouteSkeletonGateContent>{children}</RouteSkeletonGateContent>
    </Suspense>
  );
}

function navigationLabel(pathname: string) {
  if (pathname.startsWith("/admin")) return "Loading admin workspace";
  if (pathname.startsWith("/study/")) return "Opening study module";
  if (pathname === "/study") return "Loading study library";
  if (pathname.startsWith("/practice")) return "Preparing practice";
  if (pathname.startsWith("/challenge")) return "Loading challenges";
  if (pathname === "/search") return "Searching study content";
  if (pathname.startsWith("/account")) return "Loading account";
  if (pathname === "/login" || pathname === "/signup") return "Preparing sign in";
  if (pathname === "/") return "Loading dashboard";
  return "Loading workspace";
}

function NavigationTransitionSkeleton({
  pathname,
  leaving,
}: {
  pathname: string;
  leaving: boolean;
}) {
  const label = navigationLabel(pathname);

  return (
    <div
      className="pq-navigation-skeleton-overlay"
      data-leaving={leaving ? "true" : "false"}
      role="status"
      aria-live="polite"
      aria-busy={!leaving}
      aria-label={label}
    >
      <div className="pq-navigation-skeleton-layout">
        <div className="pq-navigation-skeleton-status">
          <span aria-hidden="true" className="inline-flex items-center gap-1">
            {[0, 140, 280].map((delay) => (
              <span
                key={delay}
                style={{ "--sk-delay": `${delay}ms` } as React.CSSProperties}
                className="pq-skeleton-dot h-1.5 w-1.5 rounded-full bg-[#3F7A2E] dark:bg-[#9BE086]"
              />
            ))}
          </span>
          <span>{label}</span>
        </div>

        <div className="pq-navigation-skeleton-hero rounded-3xl bg-[#0F2E12] p-5 shadow-card sm:p-7">
          <div aria-hidden="true" className="flex items-center justify-between gap-5">
            <div className="min-w-0 flex-1 space-y-3">
              <div className="pq-skeleton-dark h-3 w-24 rounded-md" />
              <div className="pq-skeleton-dark h-7 w-3/4 max-w-sm rounded-xl" />
              <div className="pq-skeleton-dark h-3.5 w-1/2 rounded-lg" />
            </div>
            <div className="pq-skeleton-dark hidden h-11 w-32 rounded-xl sm:block" />
          </div>
        </div>

        <div className="pq-navigation-skeleton-grid">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              aria-hidden="true"
              style={{ "--sk-delay": `${index * 90}ms` } as React.CSSProperties}
              className="pq-navigation-skeleton-card pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-4 shadow-card dark:border-white/10 dark:bg-[#132516] sm:p-5"
            >
              <div className="space-y-3">
                <div className="pq-skeleton h-4 w-2/3 rounded-md" />
                <div className="pq-skeleton h-3 w-full rounded-md" />
                <div className="pq-skeleton h-3 w-5/6 rounded-md" />
                <div className="pq-skeleton h-9 w-28 rounded-xl" />
              </div>
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pq-navigation-skeleton-card pq-navigation-skeleton-last-card pq-skeleton-idle-card rounded-3xl border border-[#ddead1] bg-white p-4 shadow-card dark:border-white/10 dark:bg-[#132516] sm:p-5"
        >
          <div className="space-y-3">
            <div className="pq-skeleton h-4 w-40 rounded-md" />
            <div className="pq-skeleton h-3 w-full rounded-md" />
            <div className="pq-skeleton h-3 w-11/12 rounded-md" />
            <div className="pq-skeleton h-3 w-3/4 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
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

    // 1. Subtle tactile click ring on interactive buttons/tabs/options — NEVER inside main nav
    const interactiveEl = target.closest<HTMLElement>(
      'a[href], button:not(:disabled), [role="tab"], [role="option"], [role="menuitem"], [role="radio"], [role="checkbox"], summary',
    );
    if (interactiveEl) {
      interactiveEl.dataset.pqClicked = "true";
      window.setTimeout(() => {
        if (interactiveEl.isConnected) {
          delete interactiveEl.dataset.pqClicked;
        }
      }, 320);
    }

    // 2. Internal `<a href="...">` / Next.js `<Link>` click
    const anchor = target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor) return;
    if (anchor.target && anchor.target !== "_self") return;
    if (anchor.hasAttribute("download")) return;

    const rawHref = anchor.getAttribute("href") ?? "";
    if (
      !rawHref ||
      rawHref.startsWith("mailto:") ||
      rawHref.startsWith("tel:") ||
      rawHref.startsWith("javascript:") ||
      rawHref.startsWith("#")
    ) {
      return;
    }

    try {
      const nextUrl = new URL(rawHref, window.location.href);
      if (nextUrl.origin !== window.location.origin) return;

      const currentKey = normalizeRouteKey(
        window.location.pathname,
        window.location.search,
      );
      const nextKey = normalizeRouteKey(nextUrl.pathname, nextUrl.search);

      if (nextKey === currentKey) {
        return;
      }

      setPendingNavigation(nextUrl.pathname, {
        routeKey: nextKey,
        anchor,
      });
    } catch {
      // ignore malformed href
    }
  }, []);

  useEffect(() => {
    document.addEventListener("click", handleGlobalClick, true);
    return () => document.removeEventListener("click", handleGlobalClick, true);
  }, [handleGlobalClick]);

  // Top progress bar lifecycle — only runs when `snap.active` is true (genuine render/async work)
  useEffect(() => {
    if (snap.active) {
      const t0 = window.setTimeout(() => {
        setBarVisible(true);
        setBarProgress(28);
      }, 0);
      const t1 = window.setTimeout(() => setBarProgress(66), 140);
      const t2 = window.setTimeout(() => setBarProgress(85), 420);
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
      }, 220);
      return () => {
        window.clearTimeout(tDone);
        window.clearTimeout(tHide);
      };
    }
  }, [snap.active, barVisible]);

  const navigationSkeletonPath = snap.pendingPath ?? snap.navigationSkeletonPath;
  const pillText = navigationSkeletonPath
    ? null
    : snap.workingLabel ?? snap.doneLabel;

  return (
    <>
      <Suspense fallback={null}>
        <RouteChangeListener />
      </Suspense>

      {navigationSkeletonPath && (
        <NavigationTransitionSkeleton
          pathname={navigationSkeletonPath}
          leaving={snap.navigationSkeletonLeaving}
        />
      )}

      {/* Global Top Progress Bar — shown during route transitions and genuine async work */}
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

      {/* Compact Non-Blocking Working Status Pill — ONLY shown during real loading/conversion */}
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
