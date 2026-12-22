import { getDashboardRepository } from "@/lib/repositories/server";
import { requireAdmin } from "@/lib/auth/session";
import MessagesView from "./MessagesView";

export default async function MessagesPage() {
  const repository = await getDashboardRepository();
  const { user } = await requireAdmin();
  const inbox = await repository.getInbox();
  return <MessagesView {...inbox} senderName={user.displayName} />;
}
