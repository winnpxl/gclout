import { getDashboardRepository } from "@/lib/repositories/server";
import YourPostsView from "./YourPostsView";

export default async function YourPostsPage() {
  const repository = await getDashboardRepository();
  const publisher = await repository.getPublisher();
  return <YourPostsView {...publisher} />;
}
