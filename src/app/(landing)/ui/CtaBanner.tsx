"use client";

import { useTranslation } from "@/i18n";
import { ROUTES } from "@/constants/routes";
import { ArrowLink, ButtonLink, LogoSymbol, MatrixPattern } from "@/shared/components";

export function CtaBanner() {
  const { t } = useTranslation();
  const c = t.finalCta;

  return (
    <section id="start" aria-labelledby="start-title" className="bg-surface px-4 py-16 desk:px-6 desk:py-24">
      <div className="on-dark wallpaper relative mx-auto flex max-w-[1200px] flex-col gap-8 overflow-hidden rounded-[32px] p-8 text-white shadow-summary desk:flex-row desk:items-end desk:justify-between desk:p-16">
        <MatrixPattern tone="dark" className="absolute -bottom-4 end-6 opacity-60" />
        <div className="relative max-w-[620px]">
          <span className="glass-dark inline-flex rounded-[16px] p-3">
            <LogoSymbol size={36} variant="dark" />
          </span>
          <h2 id="start-title" className="m-0 mt-6 text-[36px] leading-[1.15] font-semibold desk:text-[56px]">
            {c.titleLine1}
            <br />
            <span className="text-mint">{c.titleLine2}</span>
          </h2>
          <p className="m-0 mt-4 text-lg leading-[1.7] text-white/75">{c.body}</p>
        </div>
        <div className="relative flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7 desk:flex-col desk:items-end">
          <ButtonLink href={ROUTES.build} className="w-full sm:w-auto">
            {c.primary}
          </ButtonLink>
          <ArrowLink href="#" tone="dark" className="text-white">
            {c.secondary}
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
