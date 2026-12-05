import type { FormEvent } from "react";
import type { StoreSelection } from "./selection";

export type PaymentMethod = "card" | "fawry" | "instapay";

export interface SubscribeFormValues {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  slug: string;
  paymentMethod: PaymentMethod | null;
  acceptedTerms: boolean;
}

export type SubscribeField = keyof SubscribeFormValues;

export type FieldErrors = Partial<Record<SubscribeField, string>>;

export type SlugStatus = "idle" | "checking" | "available" | "taken";

export type SubmitStatus = "idle" | "submitting" | "failed";

export interface SubscribeFormModel {
  values: SubscribeFormValues;
  selection: StoreSelection;
  slugStatus: SlugStatus;
  status: SubmitStatus;
  isValid: boolean;
  isLocked: boolean;
  setField: <K extends SubscribeField>(field: K, value: SubscribeFormValues[K]) => void;
  touch: (field: SubscribeField) => void;
  visibleError: (field: SubscribeField) => string | undefined;
  submit: (event: FormEvent) => Promise<void>;
}

export interface ConfirmedAccount {
  fullName: string;
  storeUrl: string;
}

export interface SuccessViewModel {
  firstName: string;
  storeUrl: string;
  copied: boolean;
  copyLink: () => void;
}

export interface CreateSubscriptionPayload {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  slug: string;
  paymentMethod: PaymentMethod;
  selection: StoreSelection;
}

export interface CreateSubscriptionResult {
  ok: boolean;
  storeUrl?: string;
}
