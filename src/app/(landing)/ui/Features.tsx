"use client";

import { useTranslation } from "@/i18n";
import { DEMO_FORECAST } from "@/mocks/overview";
import { SectionHeader, StatusBadge } from "@/shared/components";
import { DELIVERY_ICONS } from "./DeliveryIcons";
import { ForecastChart } from "./visuals/ForecastChart";
import { ReportCard } from "./visuals/ReportCard";

const AVATAR_TONES = ["bg-indigo-50 text-indigo", "bg-amber-50 text-amber-text", "bg-chip text-slate"];

export function Features() {
  const { t } = useTranslation();
  const p = t.power;
  const d = t.delivery;

  return (
    <section id="power" aria-labelledby="power-title" className="bg-surface px-4 py-20 desk:px-6 desk:py-28">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader id="power-title" eyebrow={p.eyebrow} line1={p.titleLine1} line2={p.titleLine2} />

        <div className="mt-12 grid grid-cols-1 gap-4 desk:mt-16 desk:grid-cols-3 desk:gap-5">
          <article className="on-dark flex flex-col gap-8 rounded-big bg-midnight p-7 text-white shadow-summary desk:col-span-2 desk:p-10">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="max-w-[420px]">
                <h3 className="m-0 text-2xl font-semibold desk:text-[28px]">{p.forecast.title}</h3>
                <p className="m-0 mt-3 text-base leading-[1.7] text-haze desk:text-[17px]">{p.forecast.body}</p>
              </div>
              <div className="rounded-row bg-night px-5 py-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]">
                <div className="text-xs text-haze">{p.forecast.badgeLabel}</div>
                <div className="mt-1 text-[30px] font-semibold text-mint">{p.forecast.badgeValue}</div>
              </div>
            </div>
            <ForecastChart months={p.forecast.months} values={DEMO_FORECAST} label={p.forecast.chartLabel} height={180} />
          </article>

          <article className="flex flex-col gap-6 rounded-big bg-canvas p-7 shadow-ring desk:p-8">
            <div>
              <h3 className="m-0 text-2xl font-semibold">{p.staff.title}</h3>
              <p className="m-0 mt-2.5 text-base leading-[1.7] text-slate">{p.staff.body}</p>
            </div>
            <ul className="m-0 mt-auto list-none rounded-[16px] bg-surface px-4 py-1.5 shadow-ring">
              {p.staff.rows.map((row, i) => (
                <li key={row.name} className="flex items-center gap-3 border-b border-row-divider py-3 last:border-b-0">
                  <span aria-hidden="true" className={`flex size-9 items-center justify-center rounded-full font-semibold ${AVATAR_TONES[i]}`}>
                    {row.initial}
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className="text-sm font-semibold">{row.name}</span>
                    <span className="text-xs text-slate">{row.meta}</span>
                  </span>
                  <StatusBadge tone={row.present ? "mint" : "grey"}>{row.status}</StatusBadge>
                </li>
              ))}
            </ul>
          </article>

          <article className="flex flex-col gap-6 rounded-big bg-indigo-50 p-7 desk:p-8">
            <div>
              <h3 className="m-0 text-2xl font-semibold">{p.monthly.title}</h3>
              <p className="m-0 mt-2.5 text-base leading-[1.7] text-slate">{p.monthly.body}</p>
            </div>
            <div className="mt-auto">
              <ReportCard title={p.monthly.reportTitle} badge={p.monthly.reportBadge} findings={p.monthly.findings} footer={p.monthly.footer} />
            </div>
          </article>

          <article id="delivery" aria-labelledby="delivery-title" className="on-dark wallpaper scroll-mt-16 rounded-big p-7 text-white shadow-summary desk:col-span-2 desk:p-10">
            <p className="m-0 mb-2 text-[15px] font-semibold text-mint">{d.eyebrow}</p>
            <h3 id="delivery-title" className="m-0 text-2xl leading-[1.3] font-semibold desk:text-[32px]">
              {d.titleLine1} <span className="text-white/70">{d.titleLine2}</span>
            </h3>
            <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-x-8 gap-y-6 p-0 sm:grid-cols-2">
              {d.tiles.map((tile, i) => (
                <li key={tile.title} className="flex gap-4">
                  <span className="glass-dark flex size-12 shrink-0 items-center justify-center rounded-[14px] [&_svg]:size-7">{DELIVERY_ICONS[i]}</span>
                  <span>
                    <span className="block text-base font-semibold">{tile.title}</span>
                    <span className="mt-1 block text-sm leading-[1.65] text-white/75">{tile.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
