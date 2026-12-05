"use client";

import { useContext } from "react";
import type { ThemeContextValue } from "@/shared/interfaces";
import { ThemeContext } from "./ThemeProvider";

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
