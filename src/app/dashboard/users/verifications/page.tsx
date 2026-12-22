import { getDashboardRepository } from "@/lib/repositories/server";
import VerificationsView from "./VerificationsView";

export default async function VerificationRequestsPage() {
  const repository = await getDashboardRepository();
  const queue = await repository.listVerificationRequests();
  return <VerificationsView {...queue} />;
}
