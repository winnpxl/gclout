import type { AdminAccess, AuthAdapter, Credentials, LoginNotice } from "./contract";

export async function authorizeAdmin(adapter: AuthAdapter, token?: string): Promise<AdminAccess> {
  const session = await adapter.getCurrentUser(token);
  if (session.status !== "authenticated") return session;

  const membership = await adapter.getAdminMembership(session.user.id);
  if (!membership?.active || membership.userId !== session.user.id || membership.role !== "admin") {
    return { status: "forbidden" };
  }
  return { ...session, status: "authorized", membership };
}

export async function startAdminSession(
  adapter: AuthAdapter,
  credentials: Credentials,
): Promise<{ ok: true; sessionToken: string } | { ok: false; reason: LoginNotice }> {
  const result = await adapter.signIn(credentials);
  if (!result.ok) return result;

  const access = await authorizeAdmin(adapter, result.sessionToken);
  if (access.status === "authorized") return result;
  await adapter.signOut(result.sessionToken);
  return { ok: false, reason: access.status };
}
