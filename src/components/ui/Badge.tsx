import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "moss" | "leaf" | "sage" | "outline" | "dark";

const toneClasses: Record<BadgeTone, string> = {
  moss: "bg-[#245A1F] text-white dark:bg-[#3F7A2E] dark:text-[#DCEBCA]",
  leaf: "bg-[#ddead1] text-[#245A1F] border border-[#b3cf99] dark:bg-[#245A1F]/50 dark:text-[#CFE1B9] dark:border-[#4b6043]",
  sage: "bg-[#DCEBCA]/80 text-[#4b6043] border border-[#C2D5AA] dark:bg-[#4b6043]/40 dark:text-[#DCEBCA] dark:border-[#606F49]",
  outline: "bg-transparent text-[#4b6043] border border-[#97A97C] dark:text-[#B5C99A] dark:border-[#658354]",
  dark: "bg-[#0F2E12] text-[#CFE1B9] border border-[#245A1F]",
};

export function Badge({
  className,
  tone = "leaf",
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors duration-300",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
