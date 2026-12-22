import "server-only";
import { randomUUID } from "node:crypto";
import { ADMIN_NAME } from "@/lib/admin-profile";
import type { AuthAdapter, AuthUser } from "./contract";

const credentials = { email: "test@gclout.com", password: "test" };
const user: AuthUser = { id: "dev-admin", displayName: ADMIN_NAME, email: credentials.email };
const sessionLifetime = 60 * 60 * 1000;

export function createDevelopmentAuth(
  accountState = () => process.env.GCLOUT_DEV_ACCOUNT_STATE ?? "active",
  now = Date.now,
): AuthAdapter {
  // Local development has one server process. Restarting it revokes all its sessions.
  const sessions = new Map<string, number>();

  return {
    loginHint: credentials,
    async signIn({ email, password }) {
      if (email.trim().toLowerCase() !== credentials.email || password !== credentials.password) {
        return { ok: false, reason: "invalid-credentials" };
      }
      if (accountState() === "locked") return { ok: false, reason: "locked-account" };

      const issuedAt = now();
      for (const [token, expiresAt] of sessions) {
        if (expiresAt <= issuedAt) sessions.delete(token);
      }
      const sessionToken = randomUUID();
      sessions.set(sessionToken, issuedAt + sessionLifetime);
      return { ok: true, sessionToken };
    },
    async signOut(token) {
      if (token) sessions.delete(token);
    },
    async getCurrentUser(token) {
      if (!token) return { status: "signed-out" };
      const expiresAt = sessions.get(token);
      if (!expiresAt || now() >= expiresAt) {
        sessions.delete(token);
        return { status: "expired-session" };
      }
      if (accountState() === "locked") {
        sessions.delete(token);
        return { status: "locked-account" };
      }
      return { status: "authenticated", user, expiresAt };
    },
    async getAdminMembership(userId) {
      if (userId !== user.id || accountState() !== "active") return null;
      return { userId, role: "admin", active: true };
    },
  };
}
