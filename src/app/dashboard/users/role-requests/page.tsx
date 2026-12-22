import { getDashboardRepository } from "@/lib/repositories/server";
import RoleRequestsView from "./RoleRequestsView";

export default async function RoleChangeRequestsPage() {
  const repository = await getDashboardRepository();
  const queue = await repository.listRoleRequests();
  return <RoleRequestsView {...queue} />;
}
