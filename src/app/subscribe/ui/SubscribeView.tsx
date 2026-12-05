"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n";
import { ROUTES } from "@/constants/routes";
import { Button, Checkbox, Spinner, StoreSummaryCard } from "@/shared/components";
import { useSubscribeForm } from "../hooks/useSubscribeForm";
import { AccountStep } from "./AccountStep";
import { PaymentStep } from "./PaymentStep";
import { StoreLinkStep } from "./StoreLinkStep";

const FORM_ID = "subscribe-form";

export function SubscribeView() {
  const { t } = useTranslation();
  const s = t.subscribe;
  const form = useSubscribeForm();
  const [termsBefore, termsAfter] = s.terms.split("{terms}");

  return (
    <main className="bg-canvas px-4 pt-12 pb-[140px] sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <Link href={ROUTES.build} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-indigo hover:underline">
          <span aria-hidden="true" className="inline-block rotate-180">{t.common.forwardArrow}</span>
          {s.back}
        </Link>

        <h1 className="m-0 mt-6 text-4xl leading-[1.2] font-semibold desk:text-5xl">
          {s.titleLine1}
          <br />
          <span className="text-haze">{s.titleLine2}</span>
        </h1>

        <div className="mt-12 flex flex-wrap items-start gap-8 desk:gap-12">
          <form id={FORM_ID} noValidate onSubmit={form.submit} aria-busy={form.isLocked} className="flex min-w-0 flex-[1_1_560px] flex-col gap-5">
            <AccountStep form={form} />
            <StoreLinkStep form={form} />
            <PaymentStep form={form} />

            <Checkbox
              checked={form.values.acceptedTerms}
              onChange={(e) => form.setField("acceptedTerms", e.target.checked)}
              disabled={form.isLocked}
              className="px-2"
            >
              {termsBefore}
              <Link href="#" className="text-indigo underline">{s.termsLink}</Link>
              {termsAfter}
            </Checkbox>

            {form.status === "failed" && (
              <p role="alert" className="m-0 rounded-row bg-danger-50 px-5 py-4 text-sm text-ink">
                {s.paymentFailed}
              </p>
            )}
          </form>

          <aside className="min-w-0 flex-[0_1_400px] desk:sticky desk:top-6" aria-label={t.builder.summary.title}>
            <StoreSummaryCard
              selection={form.selection}
              editHref={ROUTES.build}
              action={
                <Button type="submit" form={FORM_ID} block disabled={!form.isValid || form.isLocked}>
                  {form.isLocked ? (
                    <>
                      <Spinner /> {s.submitting}
                    </>
                  ) : (
                    s.submit
                  )}
                </Button>
              }
            />
            <p className="sr-only" aria-live="polite">
              {form.isLocked ? s.submitting : ""}
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
