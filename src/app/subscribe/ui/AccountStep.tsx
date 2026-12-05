"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "@/i18n";
import { ROUTES } from "@/constants/routes";
import { TextField } from "@/shared/components";
import type { SubscribeStepProps } from "@/shared/interfaces";
import { FormSection } from "./FormSection";

export function AccountStep({ form }: SubscribeStepProps) {
  const { t } = useTranslation();
  const a = t.subscribe.account;
  const [showPassword, setShowPassword] = useState(false);
  const { values, setField, touch, visibleError, isLocked } = form;

  return (
    <FormSection title={a.title}>
      <TextField
        label={a.fullName}
        value={values.fullName}
        onChange={(e) => setField("fullName", e.target.value)}
        onBlur={() => touch("fullName")}
        error={visibleError("fullName")}
        autoComplete="name"
        disabled={isLocked}
        required
      />
      <TextField
        label={a.phone}
        prefix={a.phonePrefix}
        type="tel"
        inputMode="tel"
        value={values.phone}
        onChange={(e) => setField("phone", e.target.value)}
        onBlur={() => touch("phone")}
        error={visibleError("phone")}
        autoComplete="tel-national"
        disabled={isLocked}
        required
      />
      <TextField
        label={a.email}
        type="email"
        ltr
        value={values.email}
        onChange={(e) => setField("email", e.target.value)}
        onBlur={() => touch("email")}
        error={visibleError("email")}
        autoComplete="email"
        disabled={isLocked}
        required
      />
      <div className="relative">
        <TextField
          label={a.password}
          type={showPassword ? "text" : "password"}
          value={values.password}
          onChange={(e) => setField("password", e.target.value)}
          onBlur={() => touch("password")}
          error={visibleError("password")}
          autoComplete="new-password"
          disabled={isLocked}
          className="pe-14"
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword((s) => !s)}
          aria-label={showPassword ? a.hidePassword : a.showPassword}
          aria-pressed={showPassword}
          className="absolute end-1 top-[30px] flex size-11 items-center justify-center rounded-full text-slate hover:bg-chip"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
            {showPassword && <path d="M3 3l18 18" />}
          </svg>
        </button>
      </div>
      <Link href={`${ROUTES.login}?next=${ROUTES.subscribe}`} className="text-sm text-indigo hover:underline">
        {a.haveAccount} {t.common.forwardArrow}
      </Link>
    </FormSection>
  );
}
