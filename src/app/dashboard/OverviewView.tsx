"use client";
import { CountryMultiSelect, ExportButton } from "@/components/ui/Interactions";

import { DateRangePicker } from "@/components/dashboard/DateRangePicker";
import { StatCard } from "@/components/dashboard/StatCard";
import {
  ContentDistributionChart,
  UserGrowthChart,
} from "@/components/dashboard/charts";
import {
  AwaitingReviewTable,
  TopCampaignsTable,
} from "@/components/dashboard/tables";
import type { OverviewData } from "@/lib/repositories/models";
import { cn } from "@/lib/utils";
import { UploadSimpleIcon as Upload } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import Link from "next/link";
import { useState } from "react";

const ranges = ["12 months", "30 days", "7 days", "24 hours"] as const;

function fmt(d: Date) {
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function OverviewView({ data, availableCountries }: { data: OverviewData; availableCountries: string[] }) {
  const { stats, userGrowth, contentDistribution, awaitingReview, topCampaigns } = data;
  const [countries, setCountries] = useState<string[]>([]);
  const [range, setRange] = useState<(typeof ranges)[number]>("30 days");
  const [dateLabel, setDateLabel] = useState("Select dates");

  return (
    <main className="space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Overview</h1>
          <p className="mt-1 text-sm text-gray-500">
            Measure your advertising ROI and track and report website traffic.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CountryMultiSelect selected={countries} options={availableCountries} onChange={setCountries} />
          <ExportButton
            rows={stats}
            filename={"dashboard"}
            className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            <Upload size={14} className="text-gray-500" />
            Export
          </ExportButton>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex max-w-full overflow-x-auto rounded-md border border-border bg-surface">
          {ranges.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={cn(
                "shrink-0 whitespace-nowrap px-3 py-1.5 text-sm border-r border-border last:border-r-0",
                range === r
                  ? "bg-gray-50 font-medium text-gray-900"
                  : "text-gray-600 hover:bg-gray-50",
              )}
            >
              {r}
            </button>
          ))}
        </div>
        <DateRangePicker
          label={dateLabel}
          onApply={(s, e) => setDateLabel(`${fmt(s)} – ${fmt(e)}`)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) =>
          s.label === "Verification Requests" ? (
            <Link
              key={s.label}
              href="/dashboard/users/verifications"
              className="rounded-xl transition-shadow hover:shadow-md"
            >
              <StatCard {...s} />
            </Link>
          ) : (
            <StatCard key={s.label} {...s} />
          ),
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <UserGrowthChart userGrowth={userGrowth} />
        <ContentDistributionChart contentDistribution={contentDistribution} />
      </div>

      <AwaitingReviewTable awaitingReview={awaitingReview} />
      <TopCampaignsTable topCampaigns={topCampaigns} />
    </main>
  );
}
