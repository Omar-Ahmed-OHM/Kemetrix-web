"use client";

import { useTranslation } from "@/i18n";
import { TextField } from "@/shared/components";
import type { SubscribeStepProps } from "@/shared/interfaces";
import { FormSection } from "./FormSection";

export function StoreLinkStep({ form }: SubscribeStepProps) {
  const { t } = useTranslation();
  const s = t.subscribe.store;
  const { values, setField, touch, visibleError, slugStatus, isLocked } = form;

  const hint =
    slugStatus === "available" ? (
      <span className="text-mint-700">{s.available}</span>
    ) : slugStatus === "checking" ? (
      <span className="text-slate">{s.checking}</span>
    ) : undefined;

  const error = slugStatus === "taken" ? s.taken : visibleError("slug");

  return (
    <FormSection title={s.title}>
      <div aria-live="polite">
        <TextField
          label={s.label}
          suffix={s.suffix}
          value={values.slug}
          onChange={(e) => setField("slug", e.target.value)}
          onBlur={() => touch("slug")}
          error={error}
          hint={hint}
          autoCapitalize="none"
          spellCheck={false}
          disabled={isLocked}
          required
        />
      </div>
    </FormSection>
  );
}
