import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "dock";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

const variants: Record<Variant, string> = {
  primary:
    "min-h-11 px-6 rounded-full bg-fg text-bg font-medium tracking-tight shadow-soft",
  secondary:
    "min-h-11 px-5 rounded-full bg-surface text-fg border border-border font-medium",
  ghost: "min-h-11 px-3 rounded-full text-fg/90 hover:bg-surface-2/80",
  dock: "flex flex-col items-center justify-center gap-1 min-h-14 rounded-[18px] text-cream/90 hover:bg-surface-2/70",
};

export function Button({ variant = "primary", className, type = "button", ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-[transform,background-color,opacity] duration-150 ease-out",
        "active:enabled:scale-[0.96] disabled:opacity-40 disabled:pointer-events-none",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
