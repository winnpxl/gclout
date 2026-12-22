import { getDashboardRepository } from "@/lib/repositories/server";
import OverviewView from "./OverviewView";

export default async function DashboardPage() {
  const repository = await getDashboardRepository();
  const [data, availableCountries] = await Promise.all([repository.getOverview(), repository.listCountries()]);
  return <OverviewView data={data} availableCountries={availableCountries} />;
}
