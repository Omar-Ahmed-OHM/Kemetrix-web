"use client";

import { useEffect, useState } from "react";
import { checkSlugAvailability } from "@/services/subscription";
import type { SlugStatus } from "@/shared/interfaces";

const MIN_SLUG_LENGTH = 3;

export function useSlugAvailability(slug: string, debounceMs = 400): SlugStatus {
  const [result, setResult] = useState<{ slug: string; available: boolean } | null>(null);

  useEffect(() => {
    if (slug.length < MIN_SLUG_LENGTH) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      const available = await checkSlugAvailability(slug);
      if (!cancelled) setResult({ slug, available });
    }, debounceMs);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [slug, debounceMs]);

  if (slug.length < MIN_SLUG_LENGTH) return "idle";
  if (!result || result.slug !== slug) return "checking";
  return result.available ? "available" : "taken";
}
