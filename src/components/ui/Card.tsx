import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#c7ddb5]/80 bg-white text-[#0F2E12] shadow-card transition-colors duration-500 dark:border-[#4b6043]/60 dark:bg-[#132A15] dark:text-[#DCEBCA]",
        className,
      )}
      {...props}
    />
  );
}
