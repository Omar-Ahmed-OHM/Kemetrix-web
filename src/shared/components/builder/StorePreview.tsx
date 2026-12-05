"use client";

import { useTranslation } from "@/i18n";
import { initialOf } from "@/utils/format";
import { interpolate } from "@/utils/interpolate";
import type { StorePreviewProps } from "@/shared/interfaces";

export function StorePreview({ displayName, sectorCopy, accent, productTiles }: StorePreviewProps) {
  const { t } = useTranslation();
  return (
    <div className="theme-light overflow-hidden rounded-[16px] bg-surface text-ink">
      <div className="flex items-center gap-3 p-4 transition-colors duration-300" style={{ background: accent.soft }}>
        <span
          aria-hidden="true"
          className="flex size-[42px] shrink-0 items-center justify-center rounded-[12px] text-lg font-semibold text-white shadow-chip"
          style={{ background: accent.main }}
        >
          {initialOf(displayName)}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-base font-semibold">{displayName}</span>
          <span className="text-xs text-slate">{sectorCopy.tagline}</span>
        </span>
      </div>
      <div className="px-4 pt-1.5 pb-3.5">
        {sectorCopy.products.map((p, i) => (
          <div key={p.name} className="flex items-center gap-3 border-b border-row-divider py-2.5">
            <span aria-hidden="true" className="size-10 shrink-0 rounded-small" style={{ background: productTiles[i] }} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[13px] font-semibold">{p.name}</span>
              <span className="text-xs text-slate">{p.price}</span>
            </span>
            <span
              role="img"
              aria-label={interpolate(t.builder.summary.addProduct, { product: p.name })}
              className="flex size-[26px] items-center justify-center rounded-full text-base"
              style={{ background: accent.soft, color: accent.main }}
            >
              +
            </span>
          </div>
        ))}
        <div className="mt-3 rounded-small p-[11px] text-center text-[13px] font-medium text-white" style={{ background: accent.main }}>
          {sectorCopy.cta}
        </div>
      </div>
    </div>
  );
}
