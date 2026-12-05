import { cn } from "@/utils/cn";
import type { BadgeTone, StatusBadgeProps } from "@/shared/interfaces";

const TONES: Record<BadgeTone, string> = {
  amber: "bg-amber-50 text-amber-text",
  indigo: "bg-indigo-50 text-indigo",
  mint: "bg-mint-50 text-mint-700",
  grey: "bg-chip text-slate",
  danger: "bg-danger-50 text-danger",
};

export function StatusBadge({ tone, children, className }: StatusBadgeProps) {
  return (
    <span className={cn("inline-block rounded-pill px-2.5 py-[3px] text-[11px] font-medium whitespace-nowrap", TONES[tone], className)}>
      {children}
    </span>
  );
}
