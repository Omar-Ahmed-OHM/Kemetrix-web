"use client";

import { useTranslation } from "@/i18n";

export function Faq() {
  const { t } = useTranslation();

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-canvas px-4 py-20 desk:px-6 desk:py-28">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 desk:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] desk:gap-16">
        <h2 id="faq-title" className="m-0 text-[32px] leading-[1.2] font-semibold desk:sticky desk:top-24 desk:self-start desk:text-[44px]">
          {t.faq.title}
        </h2>
        <div className="rounded-big bg-surface px-5 shadow-ring desk:px-7">
          {t.faq.items.map((item) => (
            <details key={item.q} className="border-b border-hairline py-5 last:border-b-0">
              <summary className="flex min-h-11 items-center justify-between gap-4 text-[17px] font-medium desk:text-lg">
                {item.q}
                <span aria-hidden="true" className="faq-chevron flex size-8 shrink-0 items-center justify-center rounded-full bg-chip text-slate transition-transform duration-200">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </summary>
              <p className="m-0 mt-3 text-[15px] leading-[1.75] text-slate desk:text-base">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
