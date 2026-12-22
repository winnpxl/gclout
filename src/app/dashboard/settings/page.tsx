import { requireAdmin } from "@/lib/auth/session";
import { getDashboardRepository } from "@/lib/repositories/server";
import SettingsView from "./SettingsView";

export default async function SettingsPage() {
  const { user, expiresAt } = await requireAdmin();
  const repository = await getDashboardRepository();
  return <SettingsView user={user} expiresAt={expiresAt} data={await repository.getSettings()} />;
}
