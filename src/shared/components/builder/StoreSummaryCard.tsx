"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n";
import { describeSelection } from "@/utils/catalog";
import { interpolate } from "@/utils/interpolate";
import type { StoreSummaryCardProps } from "@/shared/interfaces";
import { StorePreview } from "./StorePreview";

export function StoreSummaryCard({ selection, action, editHref }: StoreSummaryCardProps) {
  const { t, formatNumber } = useTranslation();
  const s = t.builder.summary;
  const { sectorCopy, displayName, accent, featureTitles, count, productTiles } = describeSelection(selection, t);

  return (
    <div className="on-dark rounded-big bg-midnight p-6 text-white shadow-summary">
      <StorePreview displayName={displayName} sectorCopy={sectorCopy} accent={accent} productTiles={productTiles} />

      <div className="mt-6 flex items-baseline justify-between gap-3">
        <span className="flex items-baseline gap-3">
          <span className="text-lg font-semibold">{s.title}</span>
          {editHref && (
            <Link href={editHref} className="text-[13px] text-indigo-300 hover:underline">
              {s.edit}
            </Link>
          )}
        </span>
        <span className="rounded-pill bg-night px-2.5 py-0.5 text-xs text-nav-link-dark">
          {interpolate(t.common.featuresCount, { count: formatNumber(count) })}
        </span>
      </div>

      <ul className="m-0 mt-3.5 flex list-none flex-col gap-2.5 p-0 text-sm">
        <li className="flex items-center gap-2.5">
          <span aria-hidden="true" className="text-mint">✓</span>
          {interpolate(s.basePackage, { sector: sectorCopy.label })}
        </li>
        {featureTitles.map((title) => (
          <li key={title} className="flex items-center gap-2.5 text-nav-link-dark">
            <span aria-hidden="true" className="text-mint">✓</span>
            {title}
          </li>
        ))}
      </ul>

      <p className="m-0 mt-5 rounded-row bg-night px-4 py-3.5 text-sm leading-[1.7] text-nav-link-dark">{s.note}</p>

      <div className="mt-6">{action}</div>

      <p className="m-0 mt-3.5 flex items-center justify-center gap-2 text-[13px] text-haze">
        <span aria-hidden="true" className="size-[7px] rounded-[2px] bg-mint" />
        {s.caption}
      </p>
    </div>
  );
}
