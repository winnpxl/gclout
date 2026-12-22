import { getDashboardRepository } from "@/lib/repositories/server";
import { notFound } from "next/navigation";
import UserProfileView from "./UserProfileView";

export default async function UserProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const repository = await getDashboardRepository();
  const { id } = await params;
  const details = await repository.getUserDetails(id);
  if (!details) notFound();
  return <UserProfileView {...details} />;
}
