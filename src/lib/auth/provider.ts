import "server-only";
import type { AuthAdapter } from "./contract";
import { createDevelopmentAuth } from "./development";

const unavailable: AuthAdapter = {
  async signIn() { return { ok: false, reason: "unavailable" }; },
  async signOut() {},
  async getCurrentUser() { return { status: "unavailable" }; },
  async getAdminMembership() { return null; },
};

export function getAuthAdapter(): AuthAdapter {
  if (process.env.NODE_ENV !== "development") return unavailable;
  // Keep the local session store across Next.js development module reloads.
  const runtime = globalThis as typeof globalThis & { gcloutDevelopmentAuth?: AuthAdapter };
  return runtime.gcloutDevelopmentAuth ??= createDevelopmentAuth();
}
