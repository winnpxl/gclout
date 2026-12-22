import { getDashboardRepository } from "@/lib/repositories/server";
import ContentView from "./ContentView";

export default async function ContentManagementPage() {
  const repository = await getDashboardRepository();
  return <ContentView contentItems={await repository.listContent()} />;
}
