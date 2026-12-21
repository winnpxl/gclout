import { connection } from "next/server";
import { todayUTC } from "@/lib/report-data";
import ReportView from "./ReportView";

export default async function ReportPage() {
  await connection();
  return <ReportView snapshot={todayUTC()} />;
}
