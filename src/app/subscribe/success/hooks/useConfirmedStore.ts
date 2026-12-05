"use client";

import { useMemo } from "react";
import { useTranslation } from "@/i18n";
import { STORAGE_KEYS } from "@/constants/storage";
import { useCopyToClipboard, useSessionValue } from "@/shared/hooks";
import type { ConfirmedAccount, SuccessViewModel } from "@/shared/interfaces";

function parseAccount(raw: string | null | undefined): ConfirmedAccount | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ConfirmedAccount;
  } catch {
    return null;
  }
}

export function useConfirmedStore(): SuccessViewModel {
  const { t } = useTranslation();
  const raw = useSessionValue(STORAGE_KEYS.account);
  const account = useMemo(() => parseAccount(raw), [raw]);
  const { copied, copy } = useCopyToClipboard();

  const firstName = (account?.fullName ?? t.success.demoName).split(/\s+/)[0];
  const storeUrl = account?.storeUrl ?? "my-store.kemetrix.store";

  return { firstName, storeUrl, copied, copyLink: () => copy(`https://${storeUrl}`) };
}
