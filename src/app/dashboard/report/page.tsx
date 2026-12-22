import { getDashboardRepository } from "@/lib/repositories/server";
import { day, readReportFilters, todayUTC, type ReportSearchParams } from "@/lib/reports";
import ReportView from "./ReportView";

export default async function ReportPage({ searchParams }: { searchParams: Promise<ReportSearchParams> }) {
  const repository = await getDashboardRepository();
  const countries = await repository.listCountries();
  const snapshot = todayUTC();
  const { range, ...filters } = readReportFilters(await searchParams, countries, snapshot);
  const query = { ...filters, snapshot };
  const previousStart = filters.start - (filters.end - filters.start + day);
  const [report, previous] = await Promise.all([
    repository.getReport(query),
    previousStart >= snapshot - 729 * day
      ? repository.getReport({ ...query, start: previousStart, end: filters.start - day })
      : undefined,
  ]);
  return (
    <ReportView
      countries={countries}
      query={query}
      range={range}
      report={report}
      previous={previous && { metrics: previous.metrics, regions: previous.regions }}
    />
  );
}
