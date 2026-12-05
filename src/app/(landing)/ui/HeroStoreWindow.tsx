"use client";

import { useTranslation } from "@/i18n";
import { describeSelection } from "@/utils/catalog";
import { initialOf } from "@/utils/format";
import { BrowserFrame } from "@/shared/components";
import type { HeroStoreWindowProps } from "@/shared/interfaces";

export function HeroStoreWindow({ selection }: HeroStoreWindowProps) {
  const { t } = useTranslation();
  const { sectorCopy, displayName, accent, productTiles, featureTitles } = describeSelection(selection, t);

  return (
    <div className="text-start" inert>
      <BrowserFrame url={t.hero.previewUrl}>
        <div className="theme-light bg-canvas text-ink">
          <div className="flex items-center justify-between gap-4 px-3 py-4 sm:px-8 sm:py-5" style={{ background: accent.soft }}>
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-[12px] text-lg font-semibold text-white shadow-chip"
                style={{ background: accent.main }}
              >
                {initialOf(displayName)}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-lg font-semibold">{displayName}</span>
                <span className="truncate text-xs text-slate">{sectorCopy.tagline}</span>
              </span>
            </div>
            <span className="hidden shrink-0 rounded-pill px-4 py-2 text-[13px] font-medium text-white sm:inline" style={{ background: accent.main }}>
              {sectorCopy.cta}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 px-3 pt-5 sm:gap-4 sm:px-8 sm:pt-6">
            {sectorCopy.products.map((p, i) => (
              <div key={p.name} className="flex min-w-0 flex-col gap-2.5 rounded-[14px] bg-surface p-2.5 shadow-ring sm:p-3">
                <span className="aspect-[16/9] rounded-[10px]" style={{ background: productTiles[i] }} />
                <span className="flex items-center justify-between gap-2">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{p.name}</span>
                    <span className="block text-xs text-slate">{p.price}</span>
                  </span>
                  <span
                    className="flex size-7 shrink-0 items-center justify-center rounded-full text-base sm:size-8 sm:text-lg"
                    style={{ background: accent.soft, color: accent.main }}
                  >
                    +
                  </span>
                </span>
              </div>
            ))}
          </div>

          <ul className="m-0 flex list-none flex-wrap gap-2 px-3 pt-5 pb-8 sm:px-8 sm:pb-10">
            {featureTitles.map((title) => (
              <li key={title} className="rounded-pill bg-surface px-3 py-1.5 text-xs text-slate shadow-ring">
                <span className="text-mint-700">{t.common.check}</span> {title}
              </li>
            ))}
          </ul>
        </div>
      </BrowserFrame>
    </div>
  );
}
