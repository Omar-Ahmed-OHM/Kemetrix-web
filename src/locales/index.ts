import type { Dictionary, Locale, LocaleConfig } from "@/shared/interfaces";
import { ar } from "./ar";
import { en } from "./en";

export const LOCALES: readonly Locale[] = ["ar", "en"];

export const DEFAULT_LOCALE: Locale = "ar";

export const dictionaries: Record<Locale, Dictionary> = { ar, en };

export const localeConfig: Record<Locale, LocaleConfig> = {
  ar: { dir: "rtl", numberTag: "ar-EG" },
  en: { dir: "ltr", numberTag: "en-US" },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}
