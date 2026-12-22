import { getDashboardRepository } from "@/lib/repositories/server";
import HelpView from "./HelpView";

export default async function HelpPage() {
  const repository = await getDashboardRepository();
  return <HelpView helpCategories={await repository.listHelpCategories()} />;
}
