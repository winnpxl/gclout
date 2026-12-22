import Link from "next/link";
import { notFound } from "next/navigation";
import {
  dateText,
  day,
  queueNames,
  todayUTC,
} from "@/lib/reports";
import { getDashboardRepository } from "@/lib/repositories/server";
import { queuePaths } from "@/lib/report-queues";

export type QueueProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export async function ReportQueue({
  searchParams,
  path,
}: QueueProps & { path: string }) {
  const repository = await getDashboardRepository();
  const countries = await repository.listCountries();
  const params = await searchParams;
  const name = queueNames.find(
    (n) => queuePaths[n] === path && (!params.queue || n === params.queue),
  );
  const country = Array.isArray(params.country) ? params.country : params.country ? [params.country] : [];
  const snapshot = todayUTC();
  const end =
    params.date === undefined
      ? snapshot
      : typeof params.date === "string"
        ? Date.parse(params.date)
        : NaN;
  if (
    !name ||
    country.some((value) => !countries.includes(value)) ||
    !Number.isFinite(end) ||
    end % day !== 0 ||
    end > snapshot ||
    end < snapshot - 729 * day
  )
    notFound();
  const report = await repository.getReport({ start: end, end, countries: country, snapshot });
  const rows = report.queues[name];
  return (
    <main className="space-y-4 p-4 sm:p-6">
      <Link className="text-sm text-primary" href="/dashboard/report">
        ← Reports
      </Link>
      <h1 className="text-2xl font-semibold">{name}</h1>
      <p className="text-sm text-gray-500">
        Sample queue · {country.join(", ") || "All countries"} · {dateText(end)} UTC
      </p>
      {rows.length ? (
        <ul className="divide-y divide-divider rounded-xl border border-border bg-surface">
          {rows.map((r) => (
            <li key={r.id} className="p-4">
              <strong>
                {name === "Flagged ads"
                  ? r.campaign
                  : name === "Pending verifications"
                    ? "Verification request"
                    : r.reason + " · " + r.reports + " reports"}
              </strong>
              <p className="mt-1 text-sm text-gray-600">
                #{r.id} · {r.region}, {r.country} · Opened {dateText(r.date)}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p role="status">Queue is clear for this selection.</p>
      )}
    </main>
  );
}
