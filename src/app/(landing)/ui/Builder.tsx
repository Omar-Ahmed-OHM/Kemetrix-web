"use client";

import { useTranslation } from "@/i18n";
import { ROUTES } from "@/constants/routes";
import { interpolate } from "@/utils/interpolate";
import { Button, ButtonLink, SectionHeader } from "@/shared/components";
import { useInView } from "@/shared/hooks";
import { useBuilder } from "../hooks/useBuilder";
import { useBuilderWizard } from "../hooks/useBuilderWizard";
import { BuilderAside } from "./builder/BuilderAside";
import { FeatureStep } from "./builder/FeatureStep";
import { LookStep } from "./builder/LookStep";
import { MobileBuilderBar } from "./builder/MobileBuilderBar";
import { SectorStep } from "./builder/SectorStep";
import { WizardStepper } from "./builder/WizardStepper";

export function Builder() {
  const { t, formatNumber } = useTranslation();
  const b = t.builder;
  const vm = useBuilder();
  const { step, topRef, isFirst, isLast, goTo, next, back } = useBuilderWizard();
  const { ref: sectionRef, inView } = useInView<HTMLElement>(0.05);

  const steps = [
    { label: b.wizard.steps[0], meta: vm.sectorLabel },
    { label: b.wizard.steps[1], meta: interpolate(b.wizard.selectedCount, { n: formatNumber(vm.selection.features.length) }) },
    { label: b.wizard.steps[2], meta: vm.accentLabel },
  ];

  return (
    <section ref={sectionRef} id="build" aria-labelledby="build-title" className="bg-canvas px-4 pt-20 pb-28 desk:px-6 desk:py-28">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader id="build-title" eyebrow={b.eyebrow} line1={b.titleLine1} line2={b.titleLine2} className="max-w-[920px]" />

        <div className="mt-12 grid grid-cols-1 items-start gap-8 desk:mt-16 desk:grid-cols-[minmax(0,1fr)_380px] desk:gap-12">
          <div ref={topRef} className="scroll-mt-20 overflow-hidden rounded-big bg-surface shadow-float">
            <div dir="ltr" aria-hidden="true" className="flex h-[38px] items-center gap-2 border-b border-hairline bg-chrome px-3.5">
              <span className="size-3 rounded-full bg-[#FF5F57]" />
              <span className="size-3 rounded-full bg-[#FEBC2E]" />
              <span className="size-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="p-5 sm:p-8 desk:p-10">
              <WizardStepper steps={steps} current={step} onSelect={goTo} />

              <form className="mt-8" onSubmit={(e) => e.preventDefault()}>
                <div key={step} className="animate-up [animation-duration:.45s]">
                  {step === 0 && <SectorStep {...vm} />}
                  {step === 1 && <FeatureStep {...vm} />}
                  {step === 2 && <LookStep {...vm} />}
                </div>

                <div className="mt-10 flex items-center justify-between gap-3 border-t border-hairline pt-6">
                  {isFirst ? (
                    <span />
                  ) : (
                    <Button variant="ghost" onClick={back}>
                      {b.wizard.back}
                    </Button>
                  )}
                  {isLast ? (
                    <ButtonLink href={ROUTES.subscribe} onClick={vm.commit} variant="indigo" className="px-6 py-2.5 text-[15px]">
                      {b.summary.cta}
                    </ButtonLink>
                  ) : (
                    <Button variant="indigo" onClick={next} className="px-6 py-2.5 text-[15px]">
                      {b.wizard.next} <span aria-hidden="true">{t.common.forwardArrow}</span>
                    </Button>
                  )}
                </div>
              </form>
            </div>
          </div>

          <aside className="hidden desk:sticky desk:top-[76px] desk:block" aria-label={b.wizard.preview}>
            <BuilderAside selection={vm.selection} onCommit={vm.commit} />
          </aside>
        </div>
      </div>

      <MobileBuilderBar visible={inView} selection={vm.selection} onCommit={vm.commit} />
    </section>
  );
}
