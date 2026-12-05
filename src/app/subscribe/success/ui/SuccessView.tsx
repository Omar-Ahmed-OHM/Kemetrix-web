"use client";

import { useTranslation } from "@/i18n";
import { interpolate } from "@/utils/interpolate";
import { ArrowLink, Button, CheckIcon, MatrixPattern } from "@/shared/components";
import { useConfirmedStore } from "../hooks/useConfirmedStore";

const CHECK_TONES = ["bg-indigo", "bg-mint", "bg-amber"];

export function SuccessView() {
  const { t } = useTranslation();
  const s = t.success;
  const { firstName, storeUrl, copied, copyLink } = useConfirmedStore();

  return (
    <main className="relative overflow-hidden bg-canvas px-4 py-16 desk:py-24">
      <MatrixPattern className="absolute top-10 start-6 hidden opacity-60 desk:block" />
      <div className="animate-up relative mx-auto flex max-w-[640px] flex-col items-center text-center">
        <span className="flex size-[72px] items-center justify-center rounded-full bg-mint shadow-[0_12px_30px_-10px_rgb(45_212_191/0.7)]">
          <CheckIcon size={34} color="#1D1D1F" />
        </span>

        <h1 className="m-0 mt-8 text-[40px] leading-[1.15] font-semibold desk:text-[64px]">
          {s.titleLine1}
          <br />
          <span className="text-gradient">{interpolate(s.titleLine2, { name: firstName })}</span>
        </h1>
        <p className="m-0 mt-5 text-lg leading-[1.7] text-slate">{s.body}</p>

        <div className="mt-10 flex w-full flex-col gap-3 rounded-big bg-surface p-4 shadow-float sm:flex-row sm:items-center sm:p-2.5 sm:ps-6">
          <span dir="ltr" className="flex-1 truncate text-start font-latin text-base text-ink sm:text-lg">
            {storeUrl}
          </span>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={copyLink} aria-live="polite" className="flex-1 sm:flex-none">
              {copied ? `${t.common.check} ${t.common.copied}` : t.common.copy}
            </Button>
            <a
              href={`https://${storeUrl}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-[8px] bg-indigo px-4 text-[13px] font-medium text-white transition hover:brightness-110 active:scale-[0.98] sm:flex-none"
            >
              {s.openStore} {t.common.externalArrow}
            </a>
          </div>
        </div>

        <div className="mt-8 flex w-full justify-center">
          <ArrowLink href="#">{s.video}</ArrowLink>
        </div>

        <section aria-labelledby="first-steps" className="on-dark mt-12 w-full rounded-big bg-midnight p-7 text-start text-white shadow-summary">
          <h2 id="first-steps" className="m-0 text-lg font-semibold">
            {s.checklistTitle}
          </h2>
          <ol className="m-0 mt-5 flex list-none flex-col gap-3.5 p-0">
            {s.checklist.map((item, i) => (
              <li key={item} className="flex items-center gap-3 text-base">
                <span aria-hidden="true" className={`size-2.5 rounded-full ${CHECK_TONES[i]}`} />
                {item}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
