import type { LoginNotice } from "@/lib/auth/contract";
import { redirect } from "next/navigation";
import { getAuthAdapter } from "@/lib/auth/provider";
import { getAdminAccess } from "@/lib/auth/session";
import LoginForm from "./LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string | string[] }>;
}) {
  const access = await getAdminAccess();
  if (access.status === "authorized") redirect("/dashboard");

  const { reason } = await searchParams;
  let notice: LoginNotice | null = access.status === "signed-out" ? null : access.status;
  if (access.status === "signed-out" && (reason === "signed-out" || reason === "expired-session")) {
    notice = reason;
  }
  if (access.status === "expired-session" && reason === "locked-account") notice = reason;
  return <LoginForm notice={notice} hint={getAuthAdapter().loginHint} />;
}
