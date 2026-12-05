"use client";

import React, {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  Settings,
  SlidersHorizontal,
  Tags,
  Timer,
  Trash2,
  Users,
} from "lucide-react";
import { ADMIN_SIDEBAR_LINKS } from "@/lib/nav-data";

function AdminNavIcon({
  href,
  active,
  highlighted,
}: {
  href: string;
  active: boolean;
  highlighted?: boolean;
}) {
  const iconProps = {
    className: `h-4 w-4 shrink-0 transition-transform duration-200 ${
      active
        ? "scale-105 text-[#A9C78B] lg:text-[#245A1F]"
        : highlighted
          ? "scale-105 text-[#245A1F]"
          : "text-[#3F7A2E]"
    }`,
    strokeWidth: 1.9,
    "aria-hidden": true as const,
  };
  switch (href) {
    case "/admin":
      return <LayoutDashboard {...iconProps} />;
    case "/admin/modules":
      return <BookOpen {...iconProps} />;
    case "/admin/labels":
      return <Tags {...iconProps} />;
    case "/admin/challenges":
      return <Timer {...iconProps} />;
    case "/admin/users":
      return <Users {...iconProps} />;
    case "/admin/trash":
      return <Trash2 {...iconProps} />;
    case "/admin/settings":
      return <Settings {...iconProps} />;
    default:
      return <ClipboardList {...iconProps} />;
  }
}

function AdminSidebarInner({ pathname }: { pathname: string }) {
  const [entered, setEntered] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const glidePillRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hoverEnterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverLeaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeIdx = useMemo(() => {
    const found = ADMIN_SIDEBAR_LINKS.findIndex((item) =>
      item.exact
        ? pathname === item.href
        : pathname === item.href || pathname.startsWith(`${item.href}/`),
    );
    return found >= 0 ? found : 0;
  }, [pathname]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    return () => {
      if (hoverEnterTimerRef.current) clearTimeout(hoverEnterTimerRef.current);
      if (hoverLeaveTimerRef.current) clearTimeout(hoverLeaveTimerRef.current);
    };
  }, []);

  const targetIdx = hoverIdx !== null ? hoverIdx : activeIdx;

  // Hardware-accelerated gliding highlight pill (matches Profile UserMenu)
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
  }, [targetIdx, entered]);

  const handleItemEnter = (idx: number) => {
    if (hoverLeaveTimerRef.current) {
      clearTimeout(hoverLeaveTimerRef.current);
      hoverLeaveTimerRef.current = null;
    }
    if (hoverEnterTimerRef.current) clearTimeout(hoverEnterTimerRef.current);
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
    hoverLeaveTimerRef.current = setTimeout(() => {
      setHoverIdx(null);
    }, 135);
  };

  return (
    <>
      {/* Mobile-first Scroll-Snap pill bar with custom botanical scrollbar (< lg) */}
      <nav
        aria-label="Admin sections"
        className="pq-scroll-x pq-snap-x mb-4 flex w-full max-w-full min-w-0 items-center gap-2 rounded-2xl border border-[#ddead1] bg-white px-3 pb-2.5 pt-2 shadow-news lg:hidden"
      >
        {ADMIN_SIDEBAR_LINKS.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`pq-snap-item inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#0F2E12] text-white"
                  : "border border-[#ddead1] bg-[#F4F7F1] text-[#245A1F] active:bg-[#ddead1]"
              }`}
            >
              <AdminNavIcon href={item.href} active={active} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Desktop (lg+) floating "Admin Console" card with Profile-menu gliding & delayed hover */}
      <aside
        data-sr="left"
        className="hidden overflow-hidden rounded-2xl border border-[#ddead1] bg-white shadow-card lg:block"
      >
        <div className="flex items-center gap-2.5 bg-[#0F2E12] px-5 py-4 text-white">
          <SlidersHorizontal
            className="h-4 w-4 text-[#A9C78B]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="text-sm font-semibold">Admin Console</span>
        </div>

        <ul
          onMouseLeave={handleListLeave}
          className="relative space-y-0.5 p-2"
        >
          {/* Gliding highlight pill */}
          <span
            ref={glidePillRef}
            aria-hidden="true"
            style={{ opacity: 0, height: 0 }}
            className="pointer-events-none absolute inset-x-2 top-0 rounded-xl border border-[#b3cf99]/80 bg-[#EEF3E9] transition-[transform,height,opacity] duration-220 ease-[var(--pq-ease-out)]"
          />

          {ADMIN_SIDEBAR_LINKS.map((item, idx) => {
            const active = idx === activeIdx;
            const isHighlighted = idx === targetIdx;
            return (
              <li key={item.href} className="relative z-10">
                <Link
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  href={item.href}
                  onMouseEnter={() => handleItemEnter(idx)}
                  onFocus={() => setHoverIdx(idx)}
                  onBlur={handleListLeave}
                  style={{
                    transitionDelay: entered ? `${20 + idx * 26}ms` : "0ms",
                  }}
                  className={`pq-sidenav-item group flex min-h-10 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm ${
                    entered
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1.5 opacity-0"
                  } ${
                    active
                      ? "font-semibold text-[#0F2E12]"
                      : isHighlighted
                        ? "font-medium text-[#0F2E12]"
                        : "text-[#4b6043]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <AdminNavIcon
                      href={item.href}
                      active={active}
                      highlighted={isHighlighted}
                    />
                    <span>{item.name}</span>
                  </span>

                  <ChevronRight
                    className={`h-4 w-4 shrink-0 text-[#728359] transition-all duration-200 ${
                      isHighlighted
                        ? "translate-x-0.5 opacity-100"
                        : "opacity-0 group-hover:opacity-70"
                    }`}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-[#EEF3E9] bg-[#F8FAF6] px-4 py-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#245A1F] transition-colors hover:text-[#3F7A2E]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>Switch to Student Portal</span>
          </Link>
        </div>
      </aside>
    </>
  );
}

function AdminSidebarWithPath() {
  const pathname = usePathname() || "/admin";
  return <AdminSidebarInner pathname={pathname} />;
}

export function AdminSidebar() {
  return (
    <Suspense fallback={<AdminSidebarInner pathname="/admin" />}>
      <AdminSidebarWithPath />
    </Suspense>
  );
}
