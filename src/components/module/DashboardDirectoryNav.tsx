"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronRight,
  Layers,
  Library,
  List,
  Timer,
  Trophy,
} from "lucide-react";

export type DashboardDirectoryItem = {
  num: string;
  id: string;
  shortTitle: string;
  title: string;
  meta: string;
  href: string;
};

function DirectoryIcon({ num, active }: { num: string; active: boolean }) {
  const iconProps = {
    className: `h-4 w-4 shrink-0 transition-transform duration-200 ${
      active ? "scale-105 text-[#245A1F]" : "text-[#3F7A2E]"
    }`,
    strokeWidth: 1.9,
    "aria-hidden": true as const,
  };
  switch (num) {
    case "01":
      return <BookOpen {...iconProps} />;
    case "02":
      return <Layers {...iconProps} />;
    case "03":
      return <Timer {...iconProps} />;
    case "04":
      return <Trophy {...iconProps} />;
    default:
      return <Library {...iconProps} />;
  }
}

export function DashboardDirectoryNav({
  items,
  overallProgress,
}: {
  items: DashboardDirectoryItem[];
  overallProgress: number;
}) {
  const [entered, setEntered] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const listRef = useRef<HTMLUListElement | null>(null);
  const glidePillRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hoverEnterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverLeaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Staggered post-load entrance (matches Profile UserMenu staggered reveal)
  useEffect(() => {
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Sync activeIdx with Scroll-Spy (`data-active="true"` mutated by scroll-reveal.ts)
  useEffect(() => {
    const ul = listRef.current;
    if (!ul || typeof MutationObserver === "undefined") return;

    const syncFromDom = () => {
      const idx = itemRefs.current.findIndex(
        (el) => el?.dataset.active === "true",
      );
      if (idx >= 0) {
        setActiveIdx((prev) => (prev === idx ? prev : idx));
      }
    };

    syncFromDom();
    const mo = new MutationObserver(syncFromDom);
    mo.observe(ul, {
      attributes: true,
      subtree: true,
      attributeFilter: ["data-active"],
    });
    return () => mo.disconnect();
  }, [items.length]);

  useEffect(() => {
    return () => {
      if (hoverEnterTimerRef.current) clearTimeout(hoverEnterTimerRef.current);
      if (hoverLeaveTimerRef.current) clearTimeout(hoverLeaveTimerRef.current);
    };
  }, []);

  const targetIdx = hoverIdx !== null ? hoverIdx : activeIdx;

  // Hardware-accelerated gliding highlight pill (zero cascading React renders)
  useLayoutEffect(() => {
    const pill = glidePillRef.current;
    if (!pill) return;
    const el = itemRefs.current[targetIdx];
    if (!el) {
      pill.style.opacity = "0";
      return;
    }
    pill.style.opacity = "1";
    pill.style.transform = `translate3d(0, ${el.offsetTop}px, 0)`;
    pill.style.height = `${el.offsetHeight}px`;
  }, [targetIdx, entered, items.length]);

  const handleItemEnter = (idx: number) => {
    if (hoverLeaveTimerRef.current) {
      clearTimeout(hoverLeaveTimerRef.current);
      hoverLeaveTimerRef.current = null;
    }
    if (hoverEnterTimerRef.current) clearTimeout(hoverEnterTimerRef.current);
    // Subtle 35ms intentional hover delay (prevents accidental flicker on diagonal cursor sweep)
    hoverEnterTimerRef.current = setTimeout(() => {
      setHoverIdx(idx);
    }, 35);
  };

  const handleListLeave = () => {
    if (hoverEnterTimerRef.current) {
      clearTimeout(hoverEnterTimerRef.current);
      hoverEnterTimerRef.current = null;
    }
    if (hoverLeaveTimerRef.current) clearTimeout(hoverLeaveTimerRef.current);
    // Gentle 135ms delayed hover settle back to active scroll-spy item
    hoverLeaveTimerRef.current = setTimeout(() => {
      setHoverIdx(null);
    }, 135);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#ddead1] bg-white shadow-card">
      <div className="flex items-center gap-2.5 bg-[#0F2E12] px-5 py-4 text-white">
        <List
          className="h-4 w-4 text-[#A9C78B]"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span className="text-sm font-semibold">In this dashboard</span>
      </div>

      <ul
        ref={listRef}
        onMouseLeave={handleListLeave}
        className="relative space-y-0.5 p-2"
      >
        {/* Gliding highlight pill (shared interaction with Profile UserMenu) */}
        <span
          ref={glidePillRef}
          aria-hidden="true"
          style={{ opacity: 0, height: 0 }}
          className="pointer-events-none absolute inset-x-2 top-0 rounded-xl border border-[#c7ddb5]/80 bg-[#EEF3E9] transition-[transform,height,opacity] duration-220 ease-[var(--pq-ease-out)]"
        />

        {items.map((item, idx) => {
          const isHighlighted = targetIdx === idx;
          const isSpyActive = activeIdx === idx;
          return (
            <li key={item.num} className="relative z-10">
              <a
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                href={item.href}
                data-sr-spy-link={item.id}
                data-active={idx === 0 ? "true" : "false"}
                onMouseEnter={() => handleItemEnter(idx)}
                onFocus={() => setHoverIdx(idx)}
                onBlur={handleListLeave}
                style={{
                  transitionDelay: entered ? `${20 + idx * 28}ms` : "0ms",
                }}
                className={`pq-sidenav-item group flex min-h-10 items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-sm ${
                  entered
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1.5 opacity-0"
                } ${
                  isSpyActive
                    ? "font-semibold text-[#0F2E12]"
                    : isHighlighted
                      ? "font-medium text-[#0F2E12]"
                      : "text-[#4b6043]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="text-xs font-bold text-[#3F7A2E]">
                    {item.num}
                  </span>
                  <DirectoryIcon num={item.num} active={isHighlighted} />
                  <span className="truncate">{item.title}</span>
                </span>

                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#606F49]">
                  <span>{item.meta}</span>
                  <ChevronRight
                    className={`h-3.5 w-3.5 text-[#728359] transition-all duration-200 ${
                      isHighlighted
                        ? "translate-x-0.5 opacity-100"
                        : "opacity-0 group-hover:opacity-70"
                    }`}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-[#EEF3E9] bg-[#F8FAF6] px-5 py-4">
        <div className="flex items-center justify-between text-xs font-medium text-[#606F49]">
          <span className="font-semibold text-[#0F2E12]">Your progress</span>
          <Link
            href="/account/progress"
            className="font-semibold text-[#245A1F] hover:underline"
          >
            View history
          </Link>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#ddead1]">
          <div
            className="h-full rounded-full bg-[#3F7A2E] transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <p className="mt-1.5 text-right text-[11px] font-medium text-[#606F49]">
          {overallProgress}% complete
        </p>
      </div>
    </div>
  );
}
