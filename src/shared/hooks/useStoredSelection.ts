"use client";

import { useMemo } from "react";
import { STORAGE_KEYS } from "@/constants/storage";
import { parseSelection } from "@/utils/selection";
import { useSessionValue } from "./useSessionValue";

export function useStoredSelection() {
  const raw = useSessionValue(STORAGE_KEYS.selection);
  const selection = useMemo(() => parseSelection(raw), [raw]);
  return { selection, ready: raw !== undefined };
}
