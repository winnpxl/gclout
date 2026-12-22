import { getDashboardRepository } from "@/lib/repositories/server";
import UsersView from "./UsersView";

export default async function UsersPage() {
  const repository = await getDashboardRepository();
  const [users, countries] = await Promise.all([repository.listUsers(), repository.listCountries()]);
  return <UsersView initialUsers={users} availableCountries={countries} />;
}
