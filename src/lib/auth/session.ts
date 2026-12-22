import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { authorizeAdmin } from "./access";
import { getAuthAdapter } from "./provider";
import { SESSION_COOKIE } from "./contract";

export const getAdminAccess = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return authorizeAdmin(getAuthAdapter(), token);
});

export async function requireAdmin() {
  const access = await getAdminAccess();
  if (access.status !== "authorized") redirect(`/login?reason=${access.status}`);
  return { ...access, recheckAfterMs: Math.max(0, access.expiresAt - Date.now()) };
}
