"use client";

import { useTranslation } from "@/i18n";
import { interpolate } from "@/utils/interpolate";
import { OptionCard } from "@/shared/components";
import type { SectorStepProps } from "@/shared/interfaces";
import { StepLegend } from "./StepLegend";

export function SectorStep({ sectorOptions, sectorLabel, includedChips, selectSector }: SectorStepProps) {
  const { t } = useTranslation();
  const b = t.builder;

  return (
    <fieldset className="m-0 border-0 p-0">
      <StepLegend title={b.step1.title} hint={b.step1.hint} />
      <div className="grid grid-cols-2 gap-3">
        {sectorOptions.map((o) => (
          <OptionCard
            key={o.id}
            glyph={o.glyph}
            title={o.label}
            description={o.description}
            selected={o.selected}
            onSelect={() => selectSector(o.id)}
          />
        ))}
      </div>
      <div className="mt-4 rounded-row bg-canvas px-5 py-4">
        <p className="m-0 mb-2.5 text-[13px] font-semibold">{interpolate(b.includedIn, { sector: sectorLabel })}</p>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {includedChips.map((chip) => (
            <li key={chip} className="rounded-pill bg-mint-50 px-3 py-1.5 text-[13px] text-mint-700">
              {t.common.check} {chip}
            </li>
          ))}
        </ul>
      </div>
    </fieldset>
  );
}
