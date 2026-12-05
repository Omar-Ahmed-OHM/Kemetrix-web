import type { FormEvent } from "react";

export interface LoginFormValues {
  identifier: string;
  password: string;
}

export type LoginStatus = "idle" | "submitting" | "error";

export interface LoginFormModel {
  values: LoginFormValues;
  status: LoginStatus;
  setField: (field: keyof LoginFormValues, value: string) => void;
  submit: (event: FormEvent) => Promise<void>;
}

export interface LoginResult {
  ok: boolean;
}
