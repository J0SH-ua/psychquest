import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export type SubRouteLink = {
  label: string;
  href: string;
  active?: boolean;
};

export function InDevelopment({
  sectionLabel = "PsychQuest Portal",
  pageTitle,
  routeBadge,
  subRoutes = [],
  compact = false,
}: {
  sectionLabel?: string;
  pageTitle: string;
  routeBadge?: string;
  subRoutes?: SubRouteLink[];
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div
        data-sr="up"
        className="rounded-3xl border border-[#ddead1] bg-[#FCFDFB] p-6 sm:p-10 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#EEF3E9] pb-4">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#606F49]">
            <span>{sectionLabel}</span>
            <span aria-hidden="true">›</span>
            <span className="text-[#0F2E12]">{pageTitle}</span>
          </div>
          {routeBadge && <Badge tone="sage">{routeBadge}</Badge>}
        </div>

        {subRoutes.length > 0 && (
          <nav
            aria-label={`${sectionLabel} sub-navigation`}
            className="mt-4 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {subRoutes.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  item.active
                    ? "bg-[#0F2E12] text-white"
                    : "border border-[#c7ddb5] bg-[#F4F7F1] text-[#245A1F] hover:bg-[#ddead1]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="mx-auto max-w-md py-10 sm:py-12 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b3cf99] bg-[#ddead1] text-[#245A1F]">
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085"
              />
            </svg>
          </div>

          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2E12]">
            In Development
          </h1>
          <div className="mx-auto my-3.5 h-1 w-14 rounded-full bg-[#3F7A2E]" />
          <p className="text-sm sm:text-base text-[#4b6043]">
            Only Dashboard is available for now
          </p>

          <div className="mt-7">
            <Link
              href="/"
              className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#245A1F] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3F7A2E]"
            >
              <span>← Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12 sm:pb-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2E12] via-[#18441B] to-[#4b6043] pb-14 pt-6 text-white sm:pb-22 sm:pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 28%, #A9C78B 0%, transparent 45%), linear-gradient(125deg, rgba(169,199,139,0.16) 0%, transparent 48%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#A9C78B]">
            <Link href="/" className="hover:underline">
              College of Arts &amp; Sciences
            </Link>
            <span aria-hidden="true">›</span>
            <span>{sectionLabel}</span>
            <span aria-hidden="true">›</span>
            <span className="text-[#DCEBCA]">{pageTitle}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {pageTitle}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#CFE1B9]">
                PsychQuest Academic Study Environment
              </p>
            </div>
            {routeBadge && (
              <span className="rounded-full border border-[#87ab69]/50 bg-[#0F2E12]/60 px-3 py-1 text-[11px] font-semibold text-[#DCEBCA]">
                {routeBadge}
              </span>
            )}
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-8 max-w-5xl px-3.5 sm:-mt-12 sm:px-6 lg:px-8">
        <div
          data-sr="up"
          className="rounded-3xl border border-[#ddead1] bg-[#FCFDFB] p-6 sm:p-10 shadow-card"
        >
          {subRoutes.length > 0 && (
            <nav
              aria-label={`${sectionLabel} routes`}
              className="mb-6 flex items-center gap-2 overflow-x-auto border-b border-[#EEF3E9] pb-4"
            >
              {subRoutes.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                    item.active
                      ? "bg-[#0F2E12] text-white"
                      : "border border-[#c7ddb5] bg-[#F4F7F1] text-[#245A1F] hover:bg-[#ddead1]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          <div className="mx-auto max-w-md py-8 sm:py-10 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b3cf99] bg-[#ddead1] text-[#245A1F]">
              <svg
                className="h-7 w-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085"
                />
              </svg>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2E12]">
              In Development
            </h1>
            <div className="mx-auto my-3.5 h-1 w-14 rounded-full bg-[#3F7A2E]" />
            <p className="text-sm sm:text-base text-[#4b6043]">
              Only Dashboard is available for now
            </p>

            <div className="mt-7">
              <Link
                href="/"
                className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#245A1F] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3F7A2E]"
              >
                <span>← Back to Dashboard</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
