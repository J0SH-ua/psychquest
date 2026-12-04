import Link from "next/link";
import type { LibraryModule } from "@/lib/data/modules";
import { Badge } from "@/components/ui/Badge";
import { ProgressRing } from "./ProgressRing";

export function ModuleCard({ module }: { module: LibraryModule }) {
  const percent = module.progress?.percent ?? 0;
  const resumeHref = module.progress?.last_section_id
    ? `/study/${module.slug}?s=${module.progress.last_section_id}`
    : `/study/${module.slug}`;

  return (
    <article
      data-sr-item=""
      className="group flex flex-col justify-between rounded-2xl border border-[#c7ddb5] bg-[#FAFDF8] p-5 shadow-news transition-all duration-300 hover:-translate-y-1 hover:border-[#87ab69] dark:border-[#4b6043]/70 dark:bg-[#163019]"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {module.subject && (
              <Badge tone="leaf">{module.subject.name}</Badge>
            )}
            {module.difficulty && (
              <Badge tone="sage" className="capitalize">
                {module.difficulty}
              </Badge>
            )}
          </div>
          <ProgressRing percent={percent} />
        </div>

        <h3 className="mt-3.5 font-serif text-lg font-bold leading-snug text-[#0F2E12] transition-colors group-hover:text-[#245A1F] dark:text-white dark:group-hover:text-[#A9C78B]">
          <Link href={resumeHref}>{module.title}</Link>
        </h3>

        {module.subtitle && (
          <p className="mt-1.5 text-xs leading-relaxed text-[#606F49] dark:text-[#B5C99A]">
            {module.subtitle}
          </p>
        )}

        {module.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {module.tags.slice(0, 3).map((tag) => (
              <span
                key={tag.id}
                className="rounded-md bg-[#ddead1]/70 px-2 py-0.5 text-[11px] font-medium text-[#4b6043] dark:bg-[#245A1F]/50 dark:text-[#CFE1B9]"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#ddead1] dark:border-[#245A1F]">
        <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-[#4b6043] dark:text-[#A6B98B]">
          <span>
            {percent >= 100
              ? "Completed"
              : percent > 0
                ? "In progress"
                : "Not started"}
          </span>
          <span>{percent}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ddead1] dark:bg-[#0F2E12]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#245A1F] to-[#6E9A47] transition-all duration-700"
            style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
          />
        </div>
        <div className="mt-3.5 flex items-center justify-between">
          <span className="text-[11px] text-[#728359] dark:text-[#97A97C]">
            {module.exam_periods.length > 0
              ? module.exam_periods.join(" · ").toUpperCase()
              : "CORE MODULE"}
          </span>
          <Link
            href={resumeHref}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#245A1F] transition-transform duration-300 group-hover:translate-x-0.5 dark:text-[#A9C78B]"
          >
            <span>{percent > 0 && percent < 100 ? "Resume" : "Open Module"}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
