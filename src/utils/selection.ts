import { STORAGE_KEYS } from "@/constants/storage";
import { isAccentKey, isSectorId } from "@/constants/catalog";
import type { StoreSelection } from "@/shared/interfaces";

export function saveSelection(selection: StoreSelection): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(STORAGE_KEYS.selection, JSON.stringify(selection));
}

export function parseSelection(raw: string | null | undefined): StoreSelection | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StoreSelection>;
    if (!isSectorId(parsed.sector)) return null;
    return {
      sector: parsed.sector,
      features: Array.isArray(parsed.features) ? parsed.features : [],
      storeName: typeof parsed.storeName === "string" ? parsed.storeName : "",
      accent: isAccentKey(parsed.accent) ? parsed.accent : null,
    };
  } catch {
    return null;
  }
}
