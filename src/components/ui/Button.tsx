import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "subtle";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#245A1F] text-white border border-[#245A1F] hover:bg-[#3F7A2E] hover:border-[#3F7A2E] dark:bg-[#6E9A47] dark:border-[#6E9A47] dark:text-[#0F2E12] dark:hover:bg-[#A9C78B] shadow-sm",
  secondary:
    "bg-[#0F2E12] text-white border border-[#0F2E12] hover:bg-[#245A1F] dark:bg-[#245A1F] dark:border-[#3F7A2E] dark:hover:bg-[#3F7A2E]",
  outline:
    "bg-transparent text-[#245A1F] border-2 border-[#3F7A2E] hover:bg-[#245A1F] hover:text-white dark:text-[#A9C78B] dark:border-[#849669] dark:hover:bg-[#245A1F] dark:hover:text-white",
  subtle:
    "bg-[#ddead1] text-[#0F2E12] border border-[#c7ddb5] hover:bg-[#c7ddb5] dark:bg-[#245A1F]/40 dark:text-[#DCEBCA] dark:border-[#4b6043] dark:hover:bg-[#245A1F]/70",
  ghost:
    "bg-transparent text-[#0F2E12] hover:bg-[#ddead1]/70 dark:text-[#DCEBCA] dark:hover:bg-[#245A1F]/40",
};

const sizeClasses: Record<Size, string> = {
  sm: "min-h-10 px-3.5 py-2 text-xs rounded-full",
  md: "min-h-12 sm:min-h-11 px-5 py-2.5 text-sm rounded-full",
  lg: "min-h-12 px-7 py-3 text-base sm:text-sm rounded-full",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 active:scale-[0.99] cursor-pointer disabled:opacity-55 disabled:pointer-events-none",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
