import Link from "next/link";
import { cn } from "@/utils/cn";
import type { ButtonLinkProps, ButtonProps, ButtonVariant } from "@/shared/interfaces";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-mint text-midnight text-[16px] font-semibold px-7 py-3.5 rounded-pill shadow-chip hover:brightness-105",
  indigo:
    "bg-indigo text-white text-[16px] font-semibold px-7 py-3.5 rounded-pill shadow-[0_1px_2px_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.18)] hover:brightness-110",
  primaryLight: "bg-indigo text-white text-[13px] font-medium px-4 py-2 rounded-[8px] hover:brightness-110",
  pill: "bg-indigo text-white text-xs font-medium px-3.5 py-1.5 rounded-pill hover:brightness-110",
  ghost: "bg-chip text-ink text-[13px] font-medium px-4 py-2 rounded-[8px] hover:bg-mist",
  danger: "text-danger text-sm font-medium px-2 py-2 hover:underline",
};

const BASE =
  "inline-flex min-h-11 select-none items-center justify-center gap-2 text-center transition duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100";

export function Button({ variant = "primary", block, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={cn(BASE, VARIANTS[variant], block && "w-full", className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({ variant = "primary", block, className, children, href, ...rest }: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(BASE, VARIANTS[variant], block && "w-full", className)} {...rest}>
      {children}
    </Link>
  );
}
