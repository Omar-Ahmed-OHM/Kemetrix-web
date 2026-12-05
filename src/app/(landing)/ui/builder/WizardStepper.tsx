"use client";

import { useTranslation } from "@/i18n";
import { interpolate } from "@/utils/interpolate";
import { cn } from "@/utils/cn";
import type { WizardStepperProps } from "@/shared/interfaces";

const DONE_TONES = ["bg-indigo text-white", "bg-mint text-midnight", "bg-amber text-midnight"];

export function WizardStepper({ steps, current, onSelect }: WizardStepperProps) {
  const { t, formatNumber } = useTranslation();
  const progress = ((current + 1) / steps.length) * 100;

  return (
    <div>
      <p className="m-0 mb-3 text-[13px] text-slate" aria-live="polite">
        {interpolate(t.builder.wizard.progress, { n: formatNumber(current + 1), total: formatNumber(steps.length) })}
      </p>
      <ol className="m-0 grid list-none grid-cols-3 gap-1 rounded-[14px] bg-chip p-1">
        {steps.map((s, i) => {
          const active = i === current;
          const reached = i <= current;
          return (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex min-h-11 w-full flex-col items-center gap-1.5 rounded-[10px] px-2 py-2 text-center transition-all duration-200 sm:flex-row sm:gap-2.5 sm:px-3 sm:text-start",
                  active ? "bg-surface shadow-chip" : "hover:bg-surface/60",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold transition-colors",
                    reached ? DONE_TONES[i] : "bg-surface text-slate shadow-ring",
                  )}
                >
                  {formatNumber(i + 1)}
                </span>
                <span className="flex min-w-0 max-w-full flex-col">
                  <span className={cn("truncate text-sm font-semibold", active ? "text-ink" : "text-slate")}>{s.label}</span>
                  {s.meta && <span className="hidden truncate text-xs text-slate sm:block">{s.meta}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-chip" aria-hidden="true">
        <div className="h-full rounded-full bg-indigo transition-[width] duration-500 ease-brand" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
