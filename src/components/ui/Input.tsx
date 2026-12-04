import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ className, hasError = false, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          // Mobile-first: min-h-12 + text-base (16px) prevents iOS zoom on focus; scales cleanly on sm+
          "min-h-12 w-full rounded-2xl border bg-[#FAFDF8] px-4 py-3 text-base text-[#0F2E12] placeholder:text-[#728359] shadow-xs outline-none transition-all duration-200 sm:min-h-11 sm:text-sm dark:bg-[#0F2E12]/80 dark:text-[#DCEBCA] dark:placeholder:text-[#97A97C]",
          hasError
            ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200 dark:border-red-400 dark:focus:ring-red-900/50"
            : "border-[#B5C99A] focus:border-[#3F7A2E] focus:bg-white focus:ring-2 focus:ring-[#A9C78B]/55 dark:border-[#4b6043] dark:focus:border-[#87ab69] dark:focus:bg-[#0F2E12]",
          className,
        )}
        {...props}
      />
    );
  },
);
