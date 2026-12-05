"use client";

import { useTranslation } from "@/i18n";
import { OptionCard } from "@/shared/components";
import type { PaymentMethod, SubscribeStepProps } from "@/shared/interfaces";
import { FormSection } from "./FormSection";

const METHODS: Array<{ id: PaymentMethod; glyph: string }> = [
  { id: "card", glyph: "▭" },
  { id: "fawry", glyph: "F" },
  { id: "instapay", glyph: "I" },
];

export function PaymentStep({ form }: SubscribeStepProps) {
  const { t } = useTranslation();
  const p = t.subscribe.payment;
  const { values, setField, visibleError } = form;
  const labels: Record<PaymentMethod, string> = { card: p.card, fawry: p.fawry, instapay: p.instapay };
  const error = visibleError("paymentMethod");

  return (
    <FormSection title={p.title}>
      <div role="radiogroup" aria-label={p.title} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {METHODS.map((m) => (
          <OptionCard
            key={m.id}
            role="radio"
            glyph={m.glyph}
            title={labels[m.id]}
            selected={values.paymentMethod === m.id}
            onSelect={() => setField("paymentMethod", m.id)}
          />
        ))}
      </div>
      {error && <p className="m-0 text-[13px] text-danger">{error}</p>}
      {values.paymentMethod === "card" && (
        <div id="hosted-card-fields" className="rounded-input border border-dashed border-mist bg-canvas p-5 text-sm text-slate">
          {p.cardFieldsNote}
        </div>
      )}
    </FormSection>
  );
}
