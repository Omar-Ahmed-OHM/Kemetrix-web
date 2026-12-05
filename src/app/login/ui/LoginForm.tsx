"use client";

import Link from "next/link";
import { useTranslation } from "@/i18n";
import { ROUTES } from "@/constants/routes";
import { Button, Logo, Spinner, TextField, ThemeToggle } from "@/shared/components";
import { useLoginForm } from "../hooks/useLoginForm";

export function LoginForm() {
  const { t } = useTranslation();
  const l = t.login;
  const { values, status, setField, submit } = useLoginForm();
  const error = status === "error" ? l.error : undefined;

  return (
    <div className="flex min-h-dvh flex-col bg-canvas px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-8 desk:px-10 lg:px-16">
      <div className="flex items-center justify-between">
        <Logo label={t.nav.logoLabel} size={26} />
        <ThemeToggle />
      </div>
      <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-8 sm:py-12">
        <div className="rounded-big bg-surface p-5 shadow-float min-[380px]:p-7 sm:p-9">
          <h1 className="m-0 text-[26px] leading-tight font-semibold min-[380px]:text-[30px] desk:text-[34px]">{l.title}</h1>
          <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-5">
            <TextField
              label={l.identifier}
              ltr
              value={values.identifier}
              onChange={(e) => setField("identifier", e.target.value)}
              autoComplete="username"
              error={error}
              required
            />
            <div className="flex flex-col gap-2">
              <TextField
                label={l.password}
                type="password"
                value={values.password}
                onChange={(e) => setField("password", e.target.value)}
                autoComplete="current-password"
                required
              />
              <Link href="#" className="self-end text-[13px] text-indigo hover:underline">
                {l.forgot}
              </Link>
            </div>
            <Button type="submit" variant="indigo" block disabled={status === "submitting"} className="mt-2">
              {status === "submitting" ? <Spinner /> : l.submit}
            </Button>
            <Link href="#" className="inline-flex min-h-11 items-center justify-center text-sm text-indigo hover:underline">
              {l.otp}
            </Link>
          </form>
        </div>
      </div>
      <p className="m-0 text-center text-sm text-balance text-slate">
        <Link href={ROUTES.build} className="text-indigo hover:underline">
          {l.noStore} {t.common.forwardArrow}
        </Link>
      </p>
    </div>
  );
}
