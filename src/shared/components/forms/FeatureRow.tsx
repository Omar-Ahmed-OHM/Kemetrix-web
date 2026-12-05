import { cn } from "@/utils/cn";
import type { FeatureRowProps } from "@/shared/interfaces";

export function FeatureRow({ title, description, selected, onToggle, addedLabel, addLabel, badge }: FeatureRowProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        "lift flex cursor-pointer items-center gap-4 rounded-row border-0 px-4 py-3.5 text-start text-ink",
        selected ? "bg-feature-on shadow-ring-selected" : "bg-surface shadow-ring",
      )}
    >
      <span className="flex flex-1 flex-col gap-[3px]">
        <span className="flex flex-wrap items-center gap-2 text-[15px] font-semibold">
          {title}
          {badge && <span className="rounded-pill bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-text">{badge}</span>}
        </span>
        <span className="text-[13px] text-slate">{description}</span>
      </span>
      <span className="sr-only">{selected ? addedLabel : addLabel}</span>
      <span
        aria-hidden="true"
        className={cn("relative h-[26px] w-[44px] shrink-0 rounded-full transition-colors duration-200", selected ? "bg-indigo" : "bg-checkbox-off")}
      >
        <span
          className={cn(
            "absolute top-[2px] size-[22px] rounded-full bg-white shadow-[0_2px_4px_rgb(0_0_0/0.2)] transition-all duration-200 ease-brand",
            selected ? "start-[20px]" : "start-[2px]",
          )}
        />
      </span>
    </button>
  );
}
