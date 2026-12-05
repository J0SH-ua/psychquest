"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  ChevronRight,
  CircleUser,
  KeyRound,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useOptimisticPathname } from "@/components/ui/NavigationFeedback";
import { STUDENT_ACCOUNT_LINKS } from "@/lib/nav-data";
import {
  getPreviewProfileOverrides,
  PROFILE_UPDATED_EVENT,
  type PreviewProfileOverrides,
} from "@/lib/preview-store";
import type { Profile } from "@/types/db";
import { SignOutButton } from "./SignOutButton";

function AccountLinkIcon({ href }: { href: string }) {
  const iconProps = {
    className: "h-4 w-4 shrink-0 text-[#3F7A2E]",
    strokeWidth: 1.9,
    "aria-hidden": true as const,
  };
  if (href === "/account/progress") return <BarChart3 {...iconProps} />;
  if (href === "/account/security") return <KeyRound {...iconProps} />;
  return <User {...iconProps} />;
}

export function UserMenu({
  profile,
  isPreviewMode = false,
}: {
  profile: Profile;
  isPreviewMode?: boolean;
}) {
  const pathname = usePathname() || "/";
  const { effectivePathname } = useOptimisticPathname(pathname);
  const isInsideAccountOrAdmin =
    effectivePathname.startsWith("/account") ||
    effectivePathname.startsWith("/admin");

  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [livePatch, setLivePatch] = useState<PreviewProfileOverrides>({});

  // Sync live avatar_url / display_name / username changes onto the Profile button immediately
  useEffect(() => {
    const syncInitial = () => {
      if (isPreviewMode) {
        setLivePatch(getPreviewProfileOverrides());
      }
    };
    syncInitial();

    const onProfileUpdated = (event: Event) => {
      const custom = event as CustomEvent<PreviewProfileOverrides>;
      if (custom.detail) {
        setLivePatch((prev) => ({ ...prev, ...custom.detail }));
      } else if (isPreviewMode) {
        setLivePatch(getPreviewProfileOverrides());
      }
    };

    const onStorage = () => {
      if (isPreviewMode) {
        setLivePatch(getPreviewProfileOverrides());
      }
    };

    window.addEventListener(PROFILE_UPDATED_EVENT, onProfileUpdated);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PROFILE_UPDATED_EVENT, onProfileUpdated);
      window.removeEventListener("storage", onStorage);
    };
  }, [isPreviewMode]);

  const effectiveDisplayName =
    livePatch.display_name ?? profile.display_name;
  const effectiveUsername = livePatch.username ?? profile.username;
  const effectiveAvatarUrl =
    livePatch.avatar_url !== undefined
      ? livePatch.avatar_url
      : profile.avatar_url;

  const triggerRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const glidePillRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHoverIdx(null);
    setMounted(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
  }, []);

  const closeMenu = useCallback(() => {
    setVisible(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setMounted(false);
      setHoverIdx(null);
    }, 240);
  }, []);

  const toggleMenu = useCallback(() => {
    if (mounted && visible) {
      closeMenu();
    } else {
      openMenu();
    }
  }, [mounted, visible, closeMenu, openMenu]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        sheetRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      closeMenu();
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [mounted, closeMenu]);

  // Gliding hover pill on desktop menu (direct DOM sync — zero extra renders)
  useLayoutEffect(() => {
    const pill = glidePillRef.current;
    if (!pill) return;
    if (!mounted || hoverIdx === null) {
      pill.style.opacity = "0";
      return;
    }
    const el = itemRefs.current[hoverIdx];
    if (!el) {
      pill.style.opacity = "0";
      return;
    }
    pill.style.opacity = "1";
    pill.style.transform = `translate3d(0, ${el.offsetTop}px, 0)`;
    pill.style.height = `${el.offsetHeight}px`;
  }, [hoverIdx, mounted]);

  const isAdmin = profile.role === "admin";
  const roleLabel = isAdmin ? "Admin" : "Student";

  const mobileSheet =
    mounted && typeof document !== "undefined"
      ? createPortal(
          <div className="sm:hidden">
            {/* Full-viewport mobile backdrop with smooth linear gradient & progressive blur ([8:36] Overlays) */}
            <div
              aria-hidden="true"
              onClick={closeMenu}
              className={`pq-overlay-scrim fixed inset-0 z-[90] transition-opacity duration-200 ${
                visible ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Portaled Mobile Slide-Up Account Sheet */}
            <div
              ref={sheetRef}
              role="menu"
              aria-label="Account menu"
              className={`pq-scroll-y fixed inset-x-0 bottom-0 z-[95] max-h-[85dvh] rounded-t-3xl border-t border-[#ddead1] bg-white px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3 text-[#0F2E12] shadow-overlay transition-all duration-260 ease-[var(--pq-ease-out)] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              }`}
            >
              {/* Mobile grab handle */}
              <div className="mb-2.5 flex items-center justify-center">
                <span className="h-1 w-10 rounded-full bg-[#c7ddb5]" />
              </div>

              {/* Profile Summary */}
              <div className="flex items-center gap-3 rounded-xl bg-[#F4F7F1] px-3.5 py-3">
                {effectiveAvatarUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={effectiveAvatarUrl}
                    alt={effectiveDisplayName}
                    className="h-10 w-10 shrink-0 rounded-full border border-[#c7ddb5] object-cover"
                  />
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#245A1F] text-[#DCEBCA]">
                    <CircleUser
                      className="h-5 w-5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm font-semibold leading-snug text-[#0F2E12]">
                    {effectiveDisplayName}
                  </p>
                  <p className="break-words text-xs leading-snug text-[#606F49]">
                    @{effectiveUsername} / {roleLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close account menu"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#ddead1] bg-white text-[#4b6043] transition-colors hover:bg-[#F4F7F1] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Account Navigation Links */}
              <div className="mt-2.5 space-y-1">
                {STUDENT_ACCOUNT_LINKS.map((link, idx) => {
                  const linkActive = effectivePathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={linkActive ? "page" : undefined}
                      onClick={closeMenu}
                      style={{
                        transitionDelay: visible ? `${35 + idx * 30}ms` : "0ms",
                      }}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-all duration-220 ease-[var(--pq-ease-out)] ${
                        visible
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      } ${
                        linkActive
                          ? "bg-[#245A1F] font-semibold text-white"
                          : "font-medium text-[#0F2E12] active:bg-[#ddead1] hover:bg-[#F4F7F1]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <AccountLinkIcon href={link.href} />
                        <span>{link.name}</span>
                      </span>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 ${
                          linkActive ? "text-[#DCEBCA]" : "text-[#728359]"
                        }`}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}

                {/* Strictly rendered ONLY for verified admins */}
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={closeMenu}
                    style={{
                      transitionDelay: visible
                        ? `${35 + STUDENT_ACCOUNT_LINKS.length * 30}ms`
                        : "0ms",
                    }}
                    className={`flex min-h-11 items-center justify-between rounded-xl bg-[#EEF3E9] px-3.5 py-2.5 text-sm font-semibold text-[#245A1F] transition-all duration-220 ease-[var(--pq-ease-out)] active:bg-[#ddead1] hover:bg-[#ddead1]/80 ${
                      visible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2 opacity-0"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <ShieldCheck
                        className="h-4 w-4 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>Admin Console</span>
                    </span>
                    <span className="rounded-full bg-[#245A1F] px-2 py-0.5 text-[10px] font-semibold text-white">
                      Admin
                    </span>
                  </Link>
                )}
              </div>

              {/* Session / Sign Out Actions (Always visible on mobile, including in preview mode) */}
              <div className="mt-3 space-y-2 border-t border-[#EEF3E9] pt-3">
                {isPreviewMode && (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/login"
                      onClick={closeMenu}
                      className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[#c7ddb5] bg-[#F4F7F1] px-3 py-2 text-xs font-semibold text-[#245A1F] transition-colors hover:bg-[#ddead1]"
                    >
                      <span>Sign In</span>
                    </Link>
                    <Link
                      href="/signup"
                      onClick={closeMenu}
                      className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#245A1F] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3F7A2E]"
                    >
                      <span>Register</span>
                    </Link>
                  </div>
                )}

                <SignOutButton
                  isPreviewMode={isPreviewMode}
                  onSignedOut={closeMenu}
                  variant="menu"
                />
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div ref={triggerRef} className="relative">
      <button
        type="button"
        onClick={toggleMenu}
        aria-expanded={visible}
        aria-haspopup="menu"
        aria-label={`Account menu for ${effectiveDisplayName}`}
        className={`flex min-h-9 min-w-9 items-center justify-center gap-1.5 rounded-xl border px-2 py-1 text-left text-white transition-all duration-200 ease-[var(--pq-ease-out)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9C78B] sm:min-h-10 sm:gap-2 sm:px-2.5 cursor-pointer ${
          isInsideAccountOrAdmin
            ? "border-[#A9C78B]/60 bg-[#245A1F] shadow-2xs"
            : "border-white/12 bg-[#163B19] hover:bg-[#1B461B]"
        }`}
      >
        {effectiveAvatarUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={effectiveAvatarUrl}
            alt=""
            className="h-6 w-6 shrink-0 rounded-full border border-white/25 object-cover"
          />
        ) : (
          <CircleUser
            className="h-[18px] w-[18px] shrink-0 text-[#DCEBCA]"
            strokeWidth={1.9}
            aria-hidden="true"
          />
        )}
        <span className="hidden leading-tight sm:block">
          <span className="block max-w-[132px] truncate text-xs font-semibold text-white">
            {effectiveDisplayName}
          </span>
          <span className="block text-[11px] text-[#B5C99A]">{roleLabel}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2}
          className={`h-3.5 w-3.5 shrink-0 text-[#B5C99A] transition-transform duration-250 ease-[var(--pq-ease-out)] ${
            visible ? "rotate-180 text-[#DCEBCA]" : ""
          }`}
        />
      </button>

      {/* Mobile Sheet via Portal */}
      {mobileSheet}

      {/* Desktop (sm+) Animated Staggered + Glide Popover */}
      {mounted && (
        <div
          ref={popoverRef}
          role="menu"
          aria-label="Account menu"
          onMouseLeave={() => setHoverIdx(null)}
          className={`hidden sm:block sm:absolute sm:right-0 sm:top-full sm:z-[80] sm:mt-2 sm:w-64 sm:origin-top-right sm:rounded-2xl sm:border sm:border-[#c7ddb5] sm:bg-white sm:p-2 sm:text-[#0F2E12] sm:shadow-overlay sm:transition-all sm:duration-220 sm:ease-[var(--pq-ease-out)] ${
            visible
              ? "sm:translate-y-0 sm:scale-100 sm:opacity-100"
              : "sm:-translate-y-1.5 sm:scale-[0.96] sm:opacity-0"
          }`}
        >
          <div className="flex items-center gap-2.5 border-b border-[#EEF3E9] px-3 py-2.5">
            {effectiveAvatarUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={effectiveAvatarUrl}
                alt={effectiveDisplayName}
                className="h-8 w-8 shrink-0 rounded-full border border-[#c7ddb5] object-cover"
              />
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF3E9] text-[#245A1F]">
                <CircleUser
                  className="h-4 w-4"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="break-words text-sm font-semibold leading-snug text-[#0F2E12]">
                {effectiveDisplayName}
              </p>
              <p className="break-words text-xs leading-snug text-[#606F49]">
                @{effectiveUsername} / {roleLabel}
              </p>
            </div>
          </div>

          <div className="relative mt-1 space-y-0.5 py-1">
            {/* Gliding highlight pill */}
            <span
              ref={glidePillRef}
              aria-hidden="true"
              style={{ opacity: 0, height: 0 }}
              className="pointer-events-none absolute inset-x-0 top-0 rounded-xl bg-[#EEF3E9] transition-[transform,height,opacity] duration-200 ease-[var(--pq-ease-out)]"
            />

            {STUDENT_ACCOUNT_LINKS.map((link, idx) => {
              const linkActive = effectivePathname === link.href;
              return (
                <Link
                  key={link.href}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  href={link.href}
                  aria-current={linkActive ? "page" : undefined}
                  onMouseEnter={() => setHoverIdx(idx)}
                  onClick={closeMenu}
                  style={{
                    transitionDelay: visible ? `${20 + idx * 24}ms` : "0ms",
                  }}
                  className={`relative z-10 flex min-h-10 items-center justify-between rounded-xl px-3 py-2 text-sm transition-all duration-200 ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1 opacity-0"
                  } ${
                    linkActive
                      ? "bg-[#245A1F] font-semibold text-white"
                      : "font-medium text-[#0F2E12]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <AccountLinkIcon href={link.href} />
                    <span>{link.name}</span>
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 ${
                      linkActive ? "text-[#DCEBCA]" : "text-[#728359]"
                    }`}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}

            {isAdmin && (
              <Link
                ref={(el) => {
                  itemRefs.current[STUDENT_ACCOUNT_LINKS.length] = el;
                }}
                href="/admin"
                onMouseEnter={() => setHoverIdx(STUDENT_ACCOUNT_LINKS.length)}
                onClick={closeMenu}
                style={{
                  transitionDelay: visible
                    ? `${20 + STUDENT_ACCOUNT_LINKS.length * 24}ms`
                    : "0ms",
                }}
                className={`relative z-10 flex min-h-10 items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-[#245A1F] transition-all duration-200 ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1 opacity-0"
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Admin Console</span>
                </span>
                <span className="rounded-full bg-[#245A1F] px-2 py-0.5 text-[10px] font-semibold text-white">
                  Admin
                </span>
              </Link>
            )}
          </div>

          <div className="mt-1 space-y-1 border-t border-[#EEF3E9] pt-1.5">
            {isPreviewMode && (
              <>
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="flex min-h-9 items-center justify-between rounded-xl px-3 py-1.5 text-xs font-semibold text-[#245A1F] transition-colors hover:bg-[#EEF3E9]"
                >
                  <span>Sign In</span>
                  <ArrowRight
                    className="h-3.5 w-3.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMenu}
                  className="flex min-h-9 items-center justify-between rounded-xl px-3 py-1.5 text-xs font-semibold text-[#245A1F] transition-colors hover:bg-[#EEF3E9]"
                >
                  <span>Register</span>
                  <ArrowRight
                    className="h-3.5 w-3.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
              </>
            )}

            <SignOutButton
              isPreviewMode={isPreviewMode}
              onSignedOut={closeMenu}
              variant="menu"
            />
          </div>
        </div>
      )}
    </div>
  );
}
