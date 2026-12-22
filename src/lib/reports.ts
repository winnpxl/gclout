export const day = 86_400_000;
export const todayUTC = () => Math.floor(Date.now() / day) * day;

export const queueNames = [
  "Unresolved reports",
  "Overdue reviews",
  "Pending verifications",
  "Flagged ads",
] as const;
export type QueueName = (typeof queueNames)[number];

export const number = (v: number) =>
  v.toLocaleString("en-US", { maximumFractionDigits: 1 });
export const dateText = (v: number) =>
  new Date(v).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export function change(value: number, previous?: number) {
  return previous ? (100 * (value - previous)) / previous : null;
}

export const ranges = {
  "24 hours": 1, "7 days": 7, "30 days": 30, "12 months": 365, "All time": 730,
} as const;

export type ReportRange = keyof typeof ranges | "Custom dates";
export const isoDate = (date: number) => new Date(date).toISOString().slice(0, 10);

export interface ReportQuery {
  start: number;
  end: number;
  countries: string[];
  snapshot: number;
}

export interface QueueRecord {
  id: string;
  date: number;
  country: string;
  region: string;
  reason: string;
  reports: number;
  campaign: string;
}

export type Metric =
  | "New registrations" | "Posts published" | "Registered users at period end" | "Verification requests"
  | "Ads submitted" | "Campaigns running" | "Reports received" | "Reports resolved"
  | "Avg. resolution (hours)" | "Open at period end" | "Spend (USD)" | "Impressions" | "Clicks"
  | "CTR (%)" | "Verified reps onboarded" | "Unanswered questions" | "Response rate (%)" | "Avg. response (hours)";

export interface Report {
  hasData: boolean;
  backlogTrend: { timestamp: number; received: number; resolved: number; backlog: number }[];
  metrics: Record<Metric, number>;
  queues: Record<QueueName, QueueRecord[]>;
  queueCounts: Record<QueueName, number>;
  content: ReadonlyArray<readonly [string, number]>;
  reasons: { reason: string; reports: number }[];
  regions: { country: string; region: string; posts: number; reports: number }[];
  campaigns: { name: string; impressions: number; clicks: number; ctr: number }[];
}

export type ReportSearchParams = Record<string, string | string[] | undefined>;

export function readReportFilters(params: ReportSearchParams, availableCountries: string[], snapshot: number) {
  const selected = Array.isArray(params.country) ? params.country : [params.country];
  const countries = availableCountries.filter((country) => selected.includes(country));
  const validDay = (input: string | string[] | undefined) => {
    if (typeof input !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(input)) return NaN;
    const date = Date.parse(input);
    return Number.isFinite(date) && isoDate(date) === input ? date : NaN;
  };
  if (params.range === "Custom dates") {
    const start = validDay(params.start);
    const end = validDay(params.end);
    if (start >= 0 && start <= end && end <= snapshot) {
      return { range: "Custom dates" as const, start, end, countries };
    }
  }
  const range = typeof params.range === "string" && Object.hasOwn(ranges, params.range)
    ? params.range as keyof typeof ranges : "30 days";
  return { range, start: snapshot - (ranges[range] - 1) * day, end: snapshot, countries };
}
