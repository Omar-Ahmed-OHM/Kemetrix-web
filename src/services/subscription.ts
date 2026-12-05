import type { CreateSubscriptionPayload, CreateSubscriptionResult } from "@/shared/interfaces";
import { delay } from "./http";

const TAKEN_SLUGS = new Set(["kemetrix", "admin", "store", "test", "shop"]);

export async function checkSlugAvailability(slug: string): Promise<boolean> {
  await delay(350);
  return !TAKEN_SLUGS.has(slug);
}

export async function createSubscription(payload: CreateSubscriptionPayload): Promise<CreateSubscriptionResult> {
  await delay(1200);
  if (payload.email.includes("fail")) return { ok: false };
  return { ok: true, storeUrl: `${payload.slug}.kemetrix.store` };
}
