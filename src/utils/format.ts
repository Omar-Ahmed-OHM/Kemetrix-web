import { localeConfig } from "@/locales";
import type { Locale } from "@/shared/interfaces";

export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions): string {
  return value.toLocaleString(localeConfig[locale].numberTag, options);
}

export function initialOf(name: string): string {
  return Array.from(name.trim())[0] ?? "";
}
