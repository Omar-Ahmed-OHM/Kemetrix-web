"use client";

import { useTranslation } from "@/i18n";
import type { HowStepStyle, StepCardTone } from "@/shared/interfaces";

const STEP_STYLES: HowStepStyle[] = [
  { numeral: "01", tone: "indigo" },
  { numeral: "02", tone: "mint" },
  { numeral: "03", tone: "amber" },
];

const TILE: Record<StepCardTone, string> = {
  indigo: "bg-indigo text-white",
  mint: "bg-mint text-midnight",
  amber: "bg-amber text-midnight",
};

export function StepsStrip() {
  const { t } = useTranslation();
  const h = t.how;

  return (
    <section id="how" aria-labelledby="how-title" className="bg-surface px-4 py-20 desk:px-6 desk:py-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 desk:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] desk:gap-16">
        <div>
          <p className="m-0 mb-3 text-[15px] font-semibold text-mint-700">{h.eyebrow}</p>
          <h2 id="how-title" className="m-0 text-[32px] leading-[1.2] font-semibold desk:text-[40px]">
            {h.titleLine1}
            <br />
            <span className="text-haze">{h.titleLine2}</span>
          </h2>
        </div>

        <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3">
          {h.steps.map((step, i) => {
            const s = STEP_STYLES[i];
            return (
              <li key={s.numeral} className="lift relative flex flex-col gap-5 rounded-card bg-canvas p-6 shadow-ring">
                <span
                  aria-hidden="true"
                  dir="ltr"
                  className={`flex size-11 items-center justify-center rounded-[12px] font-latin text-[15px] shadow-chip ${TILE[s.tone]}`}
                >
                  {s.numeral}
                </span>
                <div>
                  <h3 className="m-0 text-xl font-semibold">{step.title}</h3>
                  <p className="m-0 mt-2 text-[15px] leading-[1.7] text-slate">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
