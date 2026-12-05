"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/i18n";
import { DEFAULT_SECTOR, DEFAULT_SELECTED } from "@/constants/catalog";
import { ROUTES } from "@/constants/routes";
import { STORAGE_KEYS } from "@/constants/storage";
import { createSubscription } from "@/services/subscription";
import { useStoredSelection } from "@/shared/hooks";
import { chosenFeatureIds } from "@/utils/catalog";
import { sanitizeSlug, slugify } from "@/utils/slugify";
import { isEgyptianMobile, isEmail, isFilled, isStrongEnoughPassword } from "@/utils/validation";
import type {
  ConfirmedAccount,
  FieldErrors,
  SubscribeField,
  SubscribeFormModel,
  SubscribeFormValues,
  StoreSelection,
  SubmitStatus,
} from "@/shared/interfaces";
import { useSlugAvailability } from "./useSlugAvailability";

const EMPTY: SubscribeFormValues = {
  fullName: "",
  phone: "",
  email: "",
  password: "",
  slug: "",
  paymentMethod: null,
  acceptedTerms: false,
};

const FALLBACK_SELECTION: StoreSelection = {
  sector: DEFAULT_SECTOR,
  features: chosenFeatureIds(DEFAULT_SECTOR, DEFAULT_SELECTED),
  storeName: "",
  accent: null,
};

export function useSubscribeForm(): SubscribeFormModel {
  const { t } = useTranslation();
  const router = useRouter();
  const { selection: stored, ready } = useStoredSelection();
  const selection = stored ?? FALLBACK_SELECTION;

  const [values, setValues] = useState<SubscribeFormValues>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<SubscribeField, boolean>>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const slugEdited = useRef(false);
  const slugStatus = useSlugAvailability(values.slug);

  useEffect(() => {
    if (!ready || slugEdited.current) return;
    const source = selection.storeName.trim() || t.sectors[selection.sector].sampleStore;
    setValues((v) => ({ ...v, slug: slugify(source) }));
  }, [ready, selection.storeName, selection.sector, t]);

  const errors: FieldErrors = useMemo(() => {
    const e = t.subscribe.errors;
    const out: FieldErrors = {};
    if (!isFilled(values.fullName)) out.fullName = e.required;
    if (!isEgyptianMobile(values.phone)) out.phone = isFilled(values.phone) ? e.phone : e.required;
    if (!isEmail(values.email)) out.email = isFilled(values.email) ? e.email : e.required;
    if (!isStrongEnoughPassword(values.password)) out.password = e.password;
    if (values.slug.length < 3) out.slug = e.required;
    else if (slugStatus === "taken") out.slug = t.subscribe.store.taken;
    if (!values.paymentMethod) out.paymentMethod = e.required;
    if (!values.acceptedTerms) out.acceptedTerms = e.required;
    return out;
  }, [values, slugStatus, t]);

  const isValid = Object.keys(errors).length === 0 && slugStatus === "available";

  const setField = useCallback(<K extends SubscribeField>(field: K, value: SubscribeFormValues[K]) => {
    if (field === "slug") slugEdited.current = true;
    setValues((v) => ({ ...v, [field]: field === "slug" ? sanitizeSlug(String(value)) : value }));
    setStatus((s) => (s === "failed" ? "idle" : s));
  }, []);

  const touch = useCallback((field: SubscribeField) => setTouched((tc) => ({ ...tc, [field]: true })), []);

  const visibleError = (field: SubscribeField) => (touched[field] ? errors[field] : undefined);

  const submit = useCallback(
    async (event: FormEvent) => {
      event.preventDefault();
      if (!isValid || !values.paymentMethod) {
        setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])));
        return;
      }
      setStatus("submitting");
      const result = await createSubscription({
        fullName: values.fullName.trim(),
        phone: values.phone,
        email: values.email.trim(),
        password: values.password,
        slug: values.slug,
        paymentMethod: values.paymentMethod,
        selection,
      });
      if (!result.ok || !result.storeUrl) {
        setStatus("failed");
        return;
      }
      const account: ConfirmedAccount = { fullName: values.fullName.trim(), storeUrl: result.storeUrl };
      window.sessionStorage.setItem(STORAGE_KEYS.account, JSON.stringify(account));
      router.push(ROUTES.subscribeSuccess);
    },
    [isValid, values, selection, router],
  );

  return {
    values,
    selection,
    slugStatus,
    status,
    isValid,
    isLocked: status === "submitting",
    setField,
    touch,
    visibleError,
    submit,
  };
}

