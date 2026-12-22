"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { startAdminSession } from "./access";
import { SESSION_COOKIE, type LoginNotice } from "./contract";
import { getAuthAdapter } from "./provider";

export async function signIn(_previous: LoginNotice | null, form: FormData): Promise<LoginNotice> {
  const email = form.get("email");
  const password = form.get("password");
  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    return "invalid-credentials";
  }
  const adapter = getAuthAdapter();
  const result = await startAdminSession(adapter, { email, password });
  if (!result.ok) return result.reason;

  const store = await cookies();
  const previous = store.get(SESSION_COOKIE)?.value;
  if (previous && previous !== result.sessionToken) await adapter.signOut(previous);
  store.set(SESSION_COOKIE, result.sessionToken, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" || (await headers()).get("x-forwarded-proto") === "https",
  });
  redirect("/dashboard");
}

export async function signOut() {
  const store = await cookies();
  await getAuthAdapter().signOut(store.get(SESSION_COOKIE)?.value);
  store.delete(SESSION_COOKIE);
  redirect("/login?reason=signed-out");
}
