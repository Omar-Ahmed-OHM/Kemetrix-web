"use client";

import { createContext, useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import { DEFAULT_LOCALE, dictionaries, isLocale, localeConfig, LOCALES } from "@/locales";
import { STORAGE_KEYS } from "@/constants/storage";
import { formatNumber } from "@/utils/format";
import type { I18nContextValue, Locale, ProviderProps } from "@/shared/interfaces";

export const I18nContext = createContext<I18nContextValue | null>(null);

const LOCALE_EVENT = "kemetrix:locale";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCALE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCALE_EVENT, onChange);
  };
}

function readLocale(): Locale {
  const saved = window.localStorage.getItem(STORAGE_KEYS.locale);
  return isLocale(saved) ? saved : DEFAULT_LOCALE;
}

function serverLocale(): Locale {
  return DEFAULT_LOCALE;
}

export function I18nProvider({ children }: ProviderProps) {
  const locale = useSyncExternalStore(subscribe, readLocale, serverLocale);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = localeConfig[locale].dir;
    document.title = dictionaries[locale].meta.title;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    window.localStorage.setItem(STORAGE_KEYS.locale, next);
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: localeConfig[locale].dir,
      t: dictionaries[locale],
      setLocale,
      toggleLocale: () => setLocale(LOCALES[(LOCALES.indexOf(locale) + 1) % LOCALES.length]),
      formatNumber: (n, options) => formatNumber(n, locale, options),
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
