import type { ar } from "@/locales/ar";

export type Locale = "ar" | "en";

export type Dictionary = typeof ar;

export type TextDirection = "rtl" | "ltr";

export interface LocaleConfig {
  dir: TextDirection;
  numberTag: string;
}

export interface I18nContextValue {
  locale: Locale;
  dir: TextDirection;
  t: Dictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
}
