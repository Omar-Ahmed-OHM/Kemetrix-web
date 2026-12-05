"use client";

import { useCallback, useRef, useState } from "react";
import type { BuilderWizard } from "@/shared/interfaces";

export const WIZARD_STEPS = 3;

export function useBuilderWizard(): BuilderWizard {
  const [step, setStep] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((next: number) => {
    setStep(Math.max(0, Math.min(WIZARD_STEPS - 1, next)));
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) {
      el.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, []);

  return {
    step,
    topRef,
    isFirst: step === 0,
    isLast: step === WIZARD_STEPS - 1,
    goTo,
    next: () => goTo(step + 1),
    back: () => goTo(step - 1),
  };
}
