import "server-only";
import { requireAdmin } from "../auth/session";
import { mockDashboardRepository } from "./mock";

export async function getDashboardRepository() {
  await requireAdmin();
  return mockDashboardRepository;
}
