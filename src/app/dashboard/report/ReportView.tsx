"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { queuePaths } from "@/lib/report-queues";
import { useOptimistic, useState, useTransition, type ReactNode } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CountryMultiSelect, ExportButton } from "@/components/ui/Interactions";
import {
  change,
  isoDate as iso,
  dateText,
  day,
  number,
  queueNames,
  ranges,
  type Report,
  type ReportQuery,
  type ReportRange,
  type Metric,
} from "@/lib/reports";

const deltaText = (delta: number | null) =>
  delta === null ? "—" : (delta > 0 ? "+" : "") + number(delta) + "%";
const groups: Record<string, Metric[]> = {
  "Platform activity": [
    "Registered users at period end",
    "New registrations",
    "Posts published",
    "Verification requests",
  ],
  "Moderation health": [
    "Reports received",
    "Reports resolved",
    "Avg. resolution (hours)",
    "Open at period end",
  ],
  Advertising: [
    "Ads submitted",
    "Campaigns running",
    "Spend (USD)",
    "Impressions",
    "Clicks",
    "CTR (%)",
  ],
  "Government engagement": [
    "Verified reps onboarded",
    "Unanswered questions",
    "Response rate (%)",
    "Avg. response (hours)",
  ],
};
const lowerIsBetter: Metric[] = [
  "Open at period end",
  "Avg. resolution (hours)",
  "Unanswered questions",
  "Avg. response (hours)",
];
const neutral: Metric[] = ["Reports received", "Spend (USD)", "Impressions"];
function Panel({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-xl border border-border bg-surface p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && (
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      )}
      <div className="mt-5">{children}</div>
    </section>
  );
}
function Bars({ items }: { items: readonly (readonly [string, number])[] }) {
  const max = Math.max(1, ...items.map(([, n]) => n));
  return (
    <dl className="space-y-3">
      {items.map(([name, n]) => (
        <div key={name}>
          <div className="mb-1 flex justify-between text-sm">
            <dt>{name}</dt>
            <dd>{number(n)}</dd>
          </div>
          <div className="h-2 rounded bg-gray-100">
            <div
              className="h-full rounded bg-primary"
              style={{ width: (n / max) * 100 + "%" }}
            />
          </div>
        </div>
      ))}
    </dl>
  );
}
function Grid({
  headers,
  rows,
}: {
  headers: string[];
  rows: (string | number)[][];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead className="text-gray-500">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-2 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-divider">
              {r.map((v, i) => (
                <td key={i} className="px-2 py-3 tabular-nums">
                  {typeof v === "number" ? number(v) : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function BacklogTrend({
  points,
  hourly,
}: {
  points: Report["backlogTrend"];
  hourly: boolean;
}) {
  const label = (value: number) =>
    hourly ? new Date(value).toISOString().slice(11, 16) : dateText(value);
  const peak = points.reduce((highest, point) =>
    point.backlog > highest.backlog ? point : highest,
  );
  return (
    <figure className="mt-5 rounded-lg border border-border bg-surface p-4">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-medium">
          Open reports at {hourly ? "hour" : "day"} end
        </span>
        <span className="text-xs text-gray-600">
          Peak of {number(peak.backlog)} · {label(peak.timestamp)}
          {hourly && " UTC"}
        </span>
      </figcaption>
      <div className="mt-3 h-40 min-w-0">
        <ResponsiveContainer
          width="100%"
          height="100%"
          initialDimension={{ width: 600, height: 160 }}
        >
          <AreaChart
            data={points}
            margin={{ left: 0, right: 12, top: 8, bottom: 0 }}
            accessibilityLayer
          >
            <CartesianGrid vertical={false} stroke="var(--color-border)" />
            <XAxis
              dataKey="timestamp"
              tickFormatter={label}
              minTickGap={45}
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              width={32}
              allowDecimals={false}
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              labelFormatter={(v) => label(Number(v))}
              contentStyle={{
                backgroundColor: "var(--color-surface)",
                borderColor: "var(--color-border)",
              }}
            />
            <Area
              dataKey="backlog"
              name="Open reports"
              type="stepAfter"
              stroke="var(--color-primary)"
              fill="var(--color-primary)"
              fillOpacity={0.12}
              strokeWidth={2}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

interface ReportViewProps {
  countries: string[];
  query: ReportQuery;
  range: ReportRange;
  report: Report;
  previous?: Pick<Report, "metrics" | "regions">;
}

export default function ReportView({ countries, query, range, report, previous }: ReportViewProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [selection, setSelection] = useOptimistic({ countries: query.countries, range });
  const { snapshot, start, end, countries: country } = query;
  const firstDay = snapshot - 729 * day;
  const dates = [iso(start), iso(end)];
  const [draft, setDraft] = useState(dates);
  const [custom, setCustom] = useState(false);
  const previousStart = start - (end - start + day);

  function applyFilters(nextRange: ReportRange, nextCountries: string[], nextDates = dates) {
    const params = new URLSearchParams({ range: nextRange });
    nextCountries.forEach((value) => params.append("country", value));
    if (nextRange === "Custom dates") {
      params.set("start", nextDates[0]);
      params.set("end", nextDates[1]);
    }
    startTransition(() => {
      setSelection({ countries: nextCountries, range: nextRange });
      router.replace(`/dashboard/report?${params}`, { scroll: false });
    });
  }
  const comparison = previous
    ? dateText(previousStart) + " – " + dateText(start - day)
    : "No full prior period available";
  const period = dateText(start) + " – " + dateText(end);
  const delta = (key: Metric) =>
    change(report.metrics[key], previous?.metrics[key]);
  const ranked = Object.values(groups)
    .flat()
    .map((key) => ({ key, d: delta(key) }))
    .filter((x): x is { key: Metric; d: number } => x.d !== null)
    .sort((a, b) => b.d - a.d);
  const up = ranked.find((x) => x.d > 0),
    down = ranked.findLast((x) => x.d < 0);
  const backlogChange =
    report.metrics["Reports received"] - report.metrics["Reports resolved"];
  const closingBacklog = report.metrics["Open at period end"];
  const openingBacklog = closingBacklog - backlogChange;
  const backlogSummary =
    backlogChange === 0
      ? `Review backlog held steady at ${number(closingBacklog)}`
      : `Review backlog ${backlogChange > 0 ? "grew" : "fell"} from ${number(openingBacklog)} to ${number(closingBacklog)}`;
  const highlights = [
    up
      ? `${up.key} rose ${number(up.d)}%.`
      : `${number(report.metrics["Posts published"])} posts published.`,
    down
      ? `${down.key} fell ${number(-down.d)}%.`
      : `${number(report.metrics["New registrations"])} new registrations.`,
    `${number(report.queueCounts["Overdue reviews"])} reviews open longer than 48 hours.`,
  ];
  const regionalRows = report.regions.map((r) => {
    const prev = previous?.regions.find((p) => p.region === r.region);
    return [
      r.region,
      r.country,
      r.posts,
      deltaText(change(r.posts, prev?.posts)),
      r.reports,
      deltaText(change(r.reports, prev?.reports)),
    ];
  });
  const exportRows: {
    Section: string;
    Metric: string;
    Value: string | number;
    Comparison: string;
  }[] = [];
  function add(
    Section: string,
    Metric: string,
    Value: string | number,
    Comparison = "",
  ) {
    exportRows.push({ Section, Metric, Value, Comparison });
  }
  add("Coverage", country.join(", ") || "All countries", period, comparison);
  add("Coverage", "Sample data through", dateText(snapshot));
  add("Period summary", "Review backlog", backlogSummary);
  report.backlogTrend.forEach((point) =>
    add(
      "Backlog trend",
      new Date(point.timestamp).toISOString(),
      point.backlog,
      start === end ? "Hour end" : "Day end",
    ),
  );
  highlights.forEach((h) => add("Period summary", "Highlight", h));
  Object.entries(groups).forEach(([group, keys]) =>
    keys.forEach((k) => add(group, k, report.metrics[k], deltaText(delta(k)))),
  );
  report.content.forEach(([k, n]) => add("Published posts", k, n));
  report.reasons.forEach((r) => add("Report reasons", r.reason, r.reports));
  report.campaigns.forEach((c) => {
    add(c.name, "Impressions", c.impressions);
    add(c.name, "Clicks", c.clicks);
    add(c.name, "CTR (%)", c.ctr);
  });
  regionalRows.forEach(([region, country, posts, p, reports, r]) => {
    add(String(country) + " / " + region, "Posts", posts, String(p));
    add(String(country) + " / " + region, "Reports", reports, String(r));
  });
  queueNames.forEach((name) => {
    add("Needs attention", name, report.queueCounts[name]);
    report.queues[name].forEach((r) =>
      add(name, r.region + " #" + r.id, dateText(r.date), queueDetail(name, r)),
    );
  });
  function stats(title: string) {
    return (
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {groups[title].map((key) => {
          const d = delta(key);
          const color =
            d === null || d === 0 || neutral.includes(key)
              ? "text-gray-500"
              : d < 0 === lowerIsBetter.includes(key)
                ? "text-green-600"
                : "text-red-600";
          return (
            <div key={key}>
              <dt className="text-xs text-gray-500">{key}</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums">
                {number(report.metrics[key])}
              </dd>
              <dd className={"text-xs " + color}>{deltaText(d)}</dd>
            </div>
          );
        })}
      </dl>
    );
  }
  return (
    <main aria-busy={pending} className="space-y-5 px-4 py-6 text-gray-900 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Reports</h1>
          <p className="text-sm text-gray-500">
            Sample data updated {dateText(snapshot)} · UTC
          </p>
        </div>
        <div className="flex gap-2">
          <CountryMultiSelect options={countries} selected={selection.countries} onChange={(values) => applyFilters(selection.range, values)} />
          {report.hasData && (
            <ExportButton
              rows={exportRows}
              filename={"report-" + (country.join("-") || "all") + "-" + dates.join("-")}
            >
              Export report
            </ExportButton>
          )}
        </div>
      </header>
      <div className="flex flex-wrap gap-1">
        {[...Object.keys(ranges), "Custom dates"].map((label) => (
          <button
            key={label}
            aria-pressed={selection.range === label}
            className={
              "rounded-lg px-3 py-2 text-sm " +
              (selection.range === label
                ? "bg-primary text-white"
                : "border border-border bg-surface")
            }
            onClick={() => {
              if (label === "Custom dates") {
                setDraft(dates);
                setCustom(!custom);
                return;
              }
              setCustom(false);
              applyFilters(label as keyof typeof ranges, selection.countries);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {custom && (
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            applyFilters("Custom dates", selection.countries, draft);
            setCustom(false);
          }}
        >
          {["From", "Through"].map((label, i) => (
            <label key={label} className="text-sm">
              {label}
              <input
                className="block rounded border border-border p-2"
                type="date"
                required
                min={i ? draft[0] : "1970-01-01"}
                max={i ? iso(snapshot) : draft[1]}
                value={draft[i]}
                onChange={(e) =>
                  setDraft(draft.map((v, j) => (i === j ? e.target.value : v)))
                }
              />
            </label>
          ))}
          <button className="rounded bg-primary px-3 py-2 text-white">
            Apply dates
          </button>
        </form>
      )}
      {!report.hasData ? (
        <section role="status" className="rounded-xl border border-border p-6">
          <h2 className="font-semibold">No report data for these dates</h2>
          <p className="mt-2 text-sm">
            Sample coverage begins {dateText(firstDay)}. Choose a recent period
            to see activity.
          </p>
          <button
            className="mt-3 text-primary"
            onClick={() => {
              applyFilters("30 days", selection.countries);
            }}
          >
            Show last 30 days
          </button>
        </section>
      ) : (
        <>
          <section className="rounded-xl border border-blue-200 bg-blue-50 p-5">
            <p className="text-sm font-medium">Period summary</p>
            <h2 className="mt-2 text-2xl font-semibold">{backlogSummary}</h2>
            <p className="mt-1 text-sm">
              {number(report.metrics["Reports received"])} reports received ·{" "}
              {number(report.metrics["Reports resolved"])} resolved
            </p>
            <p className="mt-1 text-sm">
              {period} · {country.join(", ") || "All countries"}
            </p>
            <p className="mt-1 text-xs text-gray-600">
              {previous ? "Compared with " : ""}
              {comparison}
            </p>
            <BacklogTrend points={report.backlogTrend} hourly={start === end} />
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {highlights.map((h) => (
                <li
                  className="border-l-2 border-blue-400 pl-3 font-medium"
                  key={h}
                >
                  {h}
                </li>
              ))}
            </ul>
          </section>
          <Panel
            title="Needs attention"
            description={
              "Open queues at the end of " +
              dateText(end) +
              ". Expand a queue to inspect its records."
            }
          >
            <div className="space-y-1">
              {queueNames.map((name) => (
                <details
                  key={name}
                  className="rounded-lg border border-divider p-3"
                >
                  <summary className="cursor-pointer text-sm font-medium">
                    {name}{" "}
                    <span className="ml-2 rounded bg-amber-50 px-2 text-amber-700">
                      {report.queueCounts[name]}
                    </span>
                  </summary>
                  {report.queues[name].length ? (
                    <Grid
                      headers={["Record", "Region", "Opened", "Details"]}
                      rows={report.queues[name].map((r) => [
                        "#" + r.id,
                        r.region,
                        dateText(r.date),
                        queueDetail(name, r),
                      ])}
                    />
                  ) : (
                    <p className="mt-2 text-sm">Queue is clear.</p>
                  )}
                  <Link
                    className="inline-block px-2 py-3 text-sm font-medium text-primary"
                    href={{
                      pathname: queuePaths[name],
                      query: { queue: name, country, date: dates[1] },
                    }}
                  >
                    Open {name.toLowerCase()} queue →
                  </Link>
                </details>
              ))}
            </div>
          </Panel>
          <Panel title="Platform activity">
            {stats("Platform activity")}
            <h3 className="mt-6 mb-3 text-sm font-semibold">
              Published posts by format
            </h3>
            <Bars items={report.content} />
          </Panel>
          <Panel
            title="Moderation health"
            description="Resolution time averages the hours from receipt to closure for reports resolved during the period."
          >
            {stats("Moderation health")}
            <h3 className="mt-6 mb-3 text-sm font-semibold">
              Reports received by reason
            </h3>
            <Bars items={report.reasons.map((r) => [r.reason, r.reports])} />
          </Panel>
          <Panel
            title="Advertising"
            description="Campaigns ranked by click-through rate (clicks divided by impressions)."
          >
            {stats("Advertising")}
            <div className="mt-5">
              <Grid
                headers={["Campaign", "Impressions", "Clicks", "CTR"]}
                rows={report.campaigns.map((c) => [
                  c.name,
                  c.impressions,
                  c.clicks,
                  number(c.ctr) + "%",
                ])}
              />
            </div>
          </Panel>
          <Panel
            title="Government engagement"
            description="Replies to questions received during the period, measured at period end. Response time averages the wait for answered questions."
          >
            {stats("Government engagement")}
          </Panel>
          <Panel
            title="Regional breakdown"
            description="Post and report counts with changes from the preceding period."
          >
            <Grid
              headers={[
                "State or region",
                "Country",
                "Posts",
                "Post change",
                "Reports",
                "Report change",
              ]}
              rows={regionalRows}
            />
          </Panel>
        </>
      )}
    </main>
  );
}
function queueDetail(
  name: string,
  r: Report["queues"]["Flagged ads"][number],
) {
  if (name === "Flagged ads") return r.campaign;
  if (name === "Pending verifications") return "Verification request";
  return number(r.reports) + " reports · " + r.reason;
}
