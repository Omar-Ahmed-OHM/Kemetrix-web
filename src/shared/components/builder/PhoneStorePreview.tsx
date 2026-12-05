"use client";

import { useTranslation } from "@/i18n";
import { describeSelection } from "@/utils/catalog";
import { initialOf } from "@/utils/format";
import type { PhoneStorePreviewProps } from "@/shared/interfaces";
import { PhoneFrame } from "../layout/PhoneFrame";

export function PhoneStorePreview({ selection, className }: PhoneStorePreviewProps) {
  const { t } = useTranslation();
  const { sectorCopy, displayName, accent, productTiles } = describeSelection(selection, t);

  return (
    <PhoneFrame className={className}>
      <div className="theme-light flex min-h-[460px] flex-col bg-canvas text-ink" role="img" aria-label={`${t.builder.wizard.preview}: ${displayName}`}>
        <div className="px-5 pt-11 pb-6 transition-colors duration-300" style={{ background: accent.soft }}>
          <div className="flex items-center gap-3">
            <span
              className="flex size-12 shrink-0 items-center justify-center rounded-[14px] text-xl font-semibold text-white shadow-chip transition-colors duration-300"
              style={{ background: accent.main }}
            >
              {initialOf(displayName)}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-lg font-semibold">{displayName}</span>
              <span className="text-xs text-slate">{sectorCopy.tagline}</span>
            </span>
          </div>
        </div>

        <div className="-mt-3 flex flex-1 flex-col gap-3 rounded-t-[22px] bg-surface px-4 pt-5 pb-4">
          <div className="grid grid-cols-2 gap-3">
            {sectorCopy.products.map((p, i) => (
              <div key={p.name} className="flex flex-col gap-2">
                <span className="aspect-square rounded-[16px]" style={{ background: productTiles[i] }} />
                <span className="line-clamp-2 text-[13px] leading-snug font-semibold">{p.name}</span>
                <span className="flex items-center justify-between text-xs text-slate">
                  {p.price}
                  <span
                    className="flex size-7 items-center justify-center rounded-full text-base transition-colors duration-300"
                    style={{ background: accent.soft, color: accent.main }}
                  >
                    +
                  </span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto rounded-[14px] p-3 text-center text-sm font-medium text-white transition-colors duration-300" style={{ background: accent.main }}>
            {sectorCopy.cta}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
