"use client";

import { useTranslation } from "@/i18n";
import { STORE_NAME_MAX } from "@/constants/catalog";
import { ColorSwatch, TextField } from "@/shared/components";
import type { LookStepProps } from "@/shared/interfaces";
import { StepLegend } from "./StepLegend";

export function LookStep({ storeName, storeNamePlaceholder, setStoreName, accentOptions, accentLabel, selectAccent }: LookStepProps) {
  const { t } = useTranslation();
  const b = t.builder;

  return (
    <fieldset className="m-0 border-0 p-0">
      <StepLegend title={b.step3.title} hint={b.step3.hint} />
      <TextField
        label={b.storeNameLabel}
        value={storeName}
        maxLength={STORE_NAME_MAX}
        placeholder={storeNamePlaceholder}
        onChange={(e) => setStoreName(e.target.value)}
        autoComplete="organization"
      />
      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-row bg-canvas p-4">
        <span className="text-sm text-slate" id="accent-label">
          {b.colorLabel} <span className="font-medium text-ink">{accentLabel}</span>
        </span>
        <div role="group" aria-labelledby="accent-label" className="flex gap-3">
          {accentOptions.map((a) => (
            <ColorSwatch key={a.key} color={a.color} label={a.label} selected={a.selected} onSelect={() => selectAccent(a.key)} />
          ))}
        </div>
      </div>
    </fieldset>
  );
}
