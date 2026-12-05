import type { Theme } from "@/shared/interfaces";

export const THEMES: readonly Theme[] = ["light", "dark"];

export const DEFAULT_THEME: Theme = "light";

export const THEME_STORAGE_KEY = "kemetrix:theme";

export function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && (THEMES as readonly string[]).includes(value);
}

export const THEME_INIT_SCRIPT = `(function(){try{var k=${JSON.stringify(THEMES)};var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(k.indexOf(t)<0){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"${DEFAULT_THEME}"}document.documentElement.dataset.theme=t}catch(e){}})();`;
