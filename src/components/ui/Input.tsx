import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-full border border-[#C2D5AA] bg-white px-4 py-2.5 text-sm text-[#0F2E12] placeholder:text-[#728359] shadow-xs outline-none transition-all duration-300 focus:border-[#3F7A2E] focus:ring-2 focus:ring-[#A9C78B]/50 dark:border-[#4b6043] dark:bg-[#0F2E12]/80 dark:text-[#DCEBCA] dark:placeholder:text-[#97A97C] dark:focus:border-[#87ab69]",
        className,
      )}
      {...props}
    />
  );
}
