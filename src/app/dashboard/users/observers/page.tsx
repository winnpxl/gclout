import { getDashboardRepository } from "@/lib/repositories/server";
import ObserversView from "./ObserversView";

export default async function ElectionObserversPage() {
  const repository = await getDashboardRepository();
  return <ObserversView electionObservers={await repository.listObservers()} />;
}
