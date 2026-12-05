import Link from "next/link";
import { cn } from "@/utils/cn";
import type { LogoProps } from "@/shared/interfaces";
import { LogoSymbol } from "./LogoSymbol";

export function Logo({ href = "/", label, variant = "light", size = 18, className }: LogoProps) {
  return (
    <Link
      href={href}
      dir="ltr"
      aria-label={label}
      className={cn("inline-flex min-h-11 items-center gap-2", variant === "dark" ? "text-white" : "text-ink", className)}
    >
      <LogoSymbol size={size} variant={variant} />
      <span className="latin-display font-semibold" style={{ fontSize: Math.round(size * 0.82) }}>
        Kemetrix
      </span>
    </Link>
  );
}
