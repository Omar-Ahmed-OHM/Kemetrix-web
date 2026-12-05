import { cn } from "@/utils/cn";
import type { OptionCardProps } from "@/shared/interfaces";

export function OptionCard({ glyph, title, description, selected, onSelect, role }: OptionCardProps) {
  return (
    <button
      type="button"
      role={role}
      aria-pressed={role ? undefined : selected}
      aria-checked={role ? selected : undefined}
      onClick={onSelect}
      className={cn(
        "lift flex cursor-pointer flex-col gap-3 rounded-option border-0 bg-surface p-5 text-start text-ink",
        selected ? "shadow-ring-selected" : "shadow-ring",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-11 items-center justify-center rounded-[12px] text-xl font-semibold transition-colors",
          selected ? "bg-indigo text-white shadow-chip" : "bg-indigo-50 text-indigo",
        )}
      >
        {glyph}
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-[17px] font-semibold">{title}</span>
        {description && <span className="text-[13px] text-slate">{description}</span>}
      </span>
    </button>
  );
}
