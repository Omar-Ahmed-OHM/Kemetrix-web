"use client";

import { useTranslation } from "@/i18n";
import { ROUTES } from "@/constants/routes";
import { describeSelection } from "@/utils/catalog";
import { interpolate } from "@/utils/interpolate";
import { ButtonLink, PhoneStorePreview } from "@/shared/components";
import type { BuilderAsideProps } from "@/shared/interfaces";

export function BuilderAside({ selection, onCommit }: BuilderAsideProps) {
  const { t, formatNumber } = useTranslation();
  const s = t.builder.summary;
  const { sectorCopy, featureTitles, count } = describeSelection(selection, t);

  return (
    <div className="on-dark rounded-big bg-midnight p-6 text-white shadow-summary">
      <p className="m-0 mb-5 flex w-fit items-center gap-2 rounded-pill bg-night px-3 py-1 text-[13px] text-nav-link-dark">
        <span aria-hidden="true" className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex size-2 rounded-full bg-mint" />
        </span>
        {t.builder.wizard.livePreview}
      </p>

      <PhoneStorePreview selection={selection} className="mx-auto w-[248px]" />

      <details className="group mt-6 border-t border-line-dark pt-5">
        <summary className="flex min-h-11 items-center justify-between gap-3">
          <span className="text-lg font-semibold">{s.title}</span>
          <span className="flex items-center gap-2 text-[13px] text-haze">
            {interpolate(t.common.featuresCount, { count: formatNumber(count) })}
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-open:rotate-180">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </summary>
        <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-sm">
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
      </details>

      <ButtonLink href={ROUTES.subscribe} onClick={onCommit} block className="mt-5">
        {s.cta}
      </ButtonLink>
      <p className="m-0 mt-3 text-center text-xs leading-[1.6] text-haze">{s.caption}</p>
    </div>
  );
}
