"use client";

import { useTranslation } from "@/i18n";
import { interpolate } from "@/utils/interpolate";
import { FeatureRow } from "@/shared/components";
import type { FeatureListProps, FeatureStepProps } from "@/shared/interfaces";
import { StepLegend } from "./StepLegend";

function FeatureList({ rows, onToggle }: FeatureListProps) {
  const { t } = useTranslation();
  const b = t.builder;
  return (
    <div className="flex flex-col gap-2.5">
      {rows.map((r) => (
        <FeatureRow
          key={r.id}
          title={r.title}
          description={r.description}
          selected={r.selected}
          badge={r.hot ? b.hot : undefined}
          addedLabel={b.added}
          addLabel={b.add}
          onToggle={() => onToggle(r.id)}
        />
      ))}
    </div>
  );
}

export function FeatureStep({ sectorRows, commonRows, sectorLabel, toggleFeature }: FeatureStepProps) {
  const { t } = useTranslation();
  const b = t.builder;

  return (
    <fieldset className="m-0 border-0 p-0">
      <StepLegend title={b.step2.title} hint={b.step2.hint} />
      <p className="m-0 mb-3 text-[13px] font-semibold tracking-wide text-slate">{interpolate(b.sectorOnly, { sector: sectorLabel })}</p>
      <FeatureList rows={sectorRows} onToggle={toggleFeature} />
      <p className="m-0 mt-7 mb-3 text-[13px] font-semibold tracking-wide text-slate">{b.forAll}</p>
      <FeatureList rows={commonRows} onToggle={toggleFeature} />
    </fieldset>
  );
}
