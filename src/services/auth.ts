import type { LoginResult } from "@/shared/interfaces";
import { delay } from "./http";

export async function login(identifier: string, password: string): Promise<LoginResult> {
  await delay(700);
  return { ok: identifier.trim().length > 0 && password.length >= 8 };
}
