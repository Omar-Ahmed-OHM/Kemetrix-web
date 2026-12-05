"use client";

import { useTranslation } from "@/i18n";
import { DEFAULT_SECTOR, DEFAULT_SELECTED } from "@/constants/catalog";
import { ROUTES } from "@/constants/routes";
import { chosenFeatureIds } from "@/utils/catalog";
import { ArrowLink, ButtonLink, MatrixPattern, PhoneStorePreview } from "@/shared/components";
import type { StoreSelection } from "@/shared/interfaces";
import { HeroStoreWindow } from "./HeroStoreWindow";

const STEP_DOTS = ["bg-indigo", "bg-mint", "bg-amber"];

const DEMO_SELECTION: StoreSelection = {
  sector: DEFAULT_SECTOR,
  features: chosenFeatureIds(DEFAULT_SECTOR, DEFAULT_SELECTED),
  storeName: "",
  accent: null,
};

export function Hero() {
  const { t } = useTranslation();
  const h = t.hero;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-canvas px-4 pt-16 desk:px-6 desk:pt-24">
      <MatrixPattern className="absolute -top-2 start-4 hidden opacity-60 desk:block" />
      <MatrixPattern className="absolute top-40 end-6 hidden rotate-180 opacity-60 desk:block" />

      <div className="relative mx-auto max-w-[920px] text-center">
        <p className="animate-up glass m-0 mx-auto inline-flex max-w-full items-center gap-2 rounded-2xl px-4 py-2 text-[13px] text-slate shadow-ring sm:rounded-pill">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-mint" />
          {h.badge}
        </p>

        <h1 id="hero-title" className="animate-up delay-1 m-0 mt-7 text-[44px] leading-[1.1] font-semibold text-ink desk:text-[88px]">
          {h.titleLine1}
          <br />
          <span className="text-gradient">{h.titleLine2}</span>
        </h1>

        <p className="animate-up delay-2 mx-auto mt-6 mb-0 max-w-[620px] text-lg leading-[1.7] text-slate desk:text-xl">{h.lead}</p>

        <div className="animate-up delay-2 mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-7">
          <ButtonLink href={ROUTES.build} variant="indigo" className="w-full sm:w-auto">
            {h.ctaPrimary}
          </ButtonLink>
          <ArrowLink href={ROUTES.how}>{h.ctaSecondary}</ArrowLink>
        </div>

        <ol className="animate-up delay-2 m-0 mt-8 flex list-none flex-wrap justify-center gap-x-6 gap-y-2 p-0 text-sm text-slate">
          {h.steps.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span aria-hidden="true" className={`size-2 rounded-full ${STEP_DOTS[i]}`} />
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="animate-up delay-3 wallpaper relative mx-auto mt-14 max-w-[1200px] overflow-hidden rounded-t-[28px] px-3 pt-8 desk:mt-20 desk:px-14 desk:pt-12">
        <p className="glass-dark relative m-0 mx-auto mb-6 flex w-fit items-center gap-2 rounded-pill px-3.5 py-1.5 text-[13px] text-white/85 desk:mb-8">
          <span aria-hidden="true" className="size-[7px] rounded-full bg-mint" />
          {h.previewCaption}
        </p>
        <div className="relative mx-auto max-w-[1000px] desk:pe-[150px]">
          <HeroStoreWindow selection={DEMO_SELECTION} />
          <div className="absolute end-[-20px] bottom-10 hidden w-[250px] desk:block" inert>
            <PhoneStorePreview selection={DEMO_SELECTION} />
          </div>
        </div>
      </div>
    </section>
  );
}
