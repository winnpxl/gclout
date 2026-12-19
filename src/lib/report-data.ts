// Dated demo records keep filters, comparisons and exports reproducible.
export const day = 86_400_000;
export const todayUTC = () => Math.floor(Date.now() / day) * day;
const places = [
  ["Nigeria", "Lagos"],
  ["Nigeria", "Kano"],
  ["Nigeria", "Rivers"],
  ["Ghana", "Greater Accra"],
  ["Ghana", "Ashanti"],
];
export const countries = [...new Set(places.map(([country]) => country))];
const campaigns = [
  "Community voices",
  "Town hall invitations",
  "Citizen survey",
];
const reasons = ["Spam", "Harassment", "Misleading content"];
export const queueNames = [
  "Unresolved reports",
  "Overdue reviews",
  "Pending verifications",
  "Flagged ads",
] as const;
export type QueueName = (typeof queueNames)[number];
function sampleRecords(snapshot: number) {
  const firstDay = snapshot - 729 * day;
  return Array.from({ length: 730 }, (_, i) =>
    places.map(([country, region], j) => {
      const date = firstDay + i * day;
      const index = date / day;
      const seed = (index * 37 + j * 13) % 97;
      const cycle = Math.round(12 * Math.sin(index / 19 + j));
      const posts = 45 + seed + cycle;
      const petitions = seed % 4,
        chronicles = seed % 3,
        polls = seed % 8;
      const media = Math.floor(posts * 0.31);
      const impressions = posts * (25 + j);
      const delay = (seed % 140) + 1;
      return {
        date,
        country,
        region,
        posts,
        registrations: 12 + (seed % 21) + cycle,
        text: posts - media - petitions - chronicles - polls,
        media,
        petitions,
        chronicles,
        polls,
        impressions,
        clicks: Math.floor((impressions * (1 + (seed % 5))) / 100),
        spend: Math.round(impressions * 0.007 * 100) / 100,
        campaign: campaigns[(index + j) % campaigns.length],
        reason: reasons[seed % reasons.length],
        id: String(index * places.length + j + 1),
        reports: 1 + (seed % 5),
        closed: date + (delay * day) / 24,
        delay,
        verificationEnd: date + ((seed % 4) + 1) * day,
        flagged: seed % 4 === 0,
        flagEnd: date + ((seed % 3) + 1) * day,
        reps: seed % 9 === 0 ? 1 : 0,
        questions: 4 + (seed % 9),
        answers: 3 + (seed % 2),
        replyHours: 2 + (seed % 18),
      };
    }),
  ).flat();
}
type RecordRow = ReturnType<typeof sampleRecords>[number];
export const number = (v: number) =>
  v.toLocaleString("en-US", { maximumFractionDigits: 1 });
export const dateText = (v: number) =>
  new Date(v).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
const sum = (rows: RecordRow[], fn: (r: RecordRow) => number) =>
  rows.reduce((n, r) => n + fn(r), 0);
export function change(value: number, previous?: number) {
  return previous ? (100 * (value - previous)) / previous : null;
}
export function reportFor(
  start: number,
  end: number,
  country: string | string[],
  snapshot: number,
) {
  const records = sampleRecords(snapshot);
  const selectedCountries = Array.isArray(country) ? country : country ? [country] : [];
  const source = records.filter((r) => selectedCountries.length === 0 || selectedCountries.includes(r.country));
  const rows = source.filter((r) => r.date >= start && r.date <= end);
  const cutoff = end + day;
  const closed = source.filter((r) => r.closed >= start && r.closed < cutoff);
  const open = source.filter((r) => r.date <= end && r.closed >= cutoff);
  const seriesStart = Math.max(start, snapshot - 729 * day);
  const interval = end === start ? day / 24 : day;
  const buckets = Array.from(
    { length: Math.max(0, cutoff - seriesStart) / interval },
    (_, i) => ({
      timestamp: seriesStart + i * interval,
      received: 0,
      resolved: 0,
    }),
  );
  for (const row of rows) {
    buckets[Math.floor((row.date - seriesStart) / interval)].received +=
      row.reports;
  }
  for (const row of closed) {
    buckets[Math.floor((row.closed - seriesStart) / interval)].resolved +=
      row.reports;
  }
  let backlog = sum(
    source.filter((r) => r.date < start && r.closed >= start),
    (r) => r.reports,
  );
  const backlogTrend = buckets.map((bucket) => {
    backlog += bucket.received - bucket.resolved;
    return { ...bucket, backlog };
  });
  const queues = {
    "Unresolved reports": open,
    "Overdue reviews": open.filter((r) => cutoff - r.date > 2 * day),
    "Pending verifications": source.filter(
      (r) => r.date <= end && r.verificationEnd >= cutoff,
    ),
    "Flagged ads": source.filter(
      (r) => r.flagged && r.date <= end && r.flagEnd >= cutoff,
    ),
  };
  const countQueue = (name: QueueName) =>
    name === "Overdue reviews" || name === "Unresolved reports"
      ? sum(queues[name], (r) => r.reports)
      : queues[name].length;
  const impressions = sum(rows, (r) => r.impressions),
    clicks = sum(rows, (r) => r.clicks);
  const questions = sum(rows, (r) => r.questions),
    answers = sum(rows, (r) => r.answers);
  const resolved = sum(closed, (r) => r.reports);
  const posts = sum(rows, (r) => r.posts),
    texts = sum(rows, (r) => r.text),
    media = sum(rows, (r) => r.media);
  const metrics = {
    "New registrations": sum(rows, (r) => r.registrations),
    "Posts published": posts,
    "Registered users at period end": sum(
      source.filter((r) => r.date <= end),
      (r) => r.registrations,
    ),
    "Verification requests": rows.length,
    "Ads submitted": sum(rows, (r) => 1 + Number(r.flagged)),
    "Campaigns running": new Set(rows.map((r) => r.campaign)).size,
    "Reports received": sum(rows, (r) => r.reports),
    "Reports resolved": resolved,
    "Avg. resolution (hours)": resolved
      ? sum(closed, (r) => r.delay * r.reports) / resolved
      : 0,
    "Open at period end": countQueue("Unresolved reports"),
    "Spend (USD)": sum(rows, (r) => r.spend),
    Impressions: impressions,
    Clicks: clicks,
    "CTR (%)": impressions ? (100 * clicks) / impressions : 0,
    "Verified reps onboarded": sum(rows, (r) => r.reps),
    "Unanswered questions": questions - answers,
    "Response rate (%)": questions ? (100 * answers) / questions : 0,
    "Avg. response (hours)": answers
      ? sum(rows, (r) => r.answers * r.replyHours) / answers
      : 0,
  };
  return {
    backlogTrend,
    hasData: !!rows.length,
    metrics,
    queues,
    countQueue,
    content: [
      ["Text", texts],
      ["Media", media],
      ["Polls", sum(rows, (r) => r.polls)],
      ["Petitions", sum(rows, (r) => r.petitions)],
      ["Chronicles", sum(rows, (r) => r.chronicles)],
    ] as const,
    reasons: reasons
      .map((reason) => ({
        reason,
        reports: sum(
          rows.filter((r) => r.reason === reason),
          (r) => r.reports,
        ),
      }))
      .sort((a, b) => b.reports - a.reports),
    regions: places
      .filter(([c]) => !country || c === country)
      .map(([country, region]) => {
        const local = rows.filter((r) => r.region === region);
        return {
          country,
          region,
          posts: sum(local, (r) => r.posts),
          reports: sum(local, (r) => r.reports),
        };
      })
      .sort((a, b) => b.posts - a.posts),
    campaigns: campaigns
      .map((name) => {
        const local = rows.filter((r) => r.campaign === name);
        const impressions = sum(local, (r) => r.impressions),
          clicks = sum(local, (r) => r.clicks);
        return {
          name,
          impressions,
          clicks,
          ctr: impressions ? (clicks * 100) / impressions : 0,
        };
      })
      .sort((a, b) => b.ctr - a.ctr),
  };
}
export type Metric = keyof ReturnType<typeof reportFor>["metrics"];
