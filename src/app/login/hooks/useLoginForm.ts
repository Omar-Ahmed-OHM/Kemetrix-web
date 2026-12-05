"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { login } from "@/services/auth";
import type { LoginFormModel, LoginFormValues, LoginStatus } from "@/shared/interfaces";

function safeNext(): string {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : ROUTES.home;
}

export function useLoginForm(): LoginFormModel {
  const router = useRouter();
  const [values, setValues] = useState<LoginFormValues>({ identifier: "", password: "" });
  const [status, setStatus] = useState<LoginStatus>("idle");

  const setField = (field: keyof LoginFormValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (status === "error") setStatus("idle");
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("submitting");
    const { ok } = await login(values.identifier, values.password);
    if (!ok) {
      setStatus("error");
      return;
    }
    router.push(safeNext());
  };

  return { values, status, setField, submit };
}
