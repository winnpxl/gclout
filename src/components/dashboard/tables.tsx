"use client";
import {
  useTableSelection,
  SelectAll,
  RowSelection,
} from "@/components/ui/Interactions";
import { RecordActions } from "@/components/ui/Interactions";
import type { CampaignStatus, OverviewData, ReviewPriority, ReviewStatus } from "@/lib/repositories/models";
import { cn } from "@/lib/utils";

const statusStyles: Record<ReviewStatus | CampaignStatus, string> = {
  Escalated: "bg-red-50 text-red-600",
  "Under review": "bg-blue-50 text-primary",
  Pending: "bg-amber-50 text-amber-600",
  Active: "bg-green-50 text-green-600",
  Completed: "bg-gray-100 text-gray-600",
};

const priorityStyles: Record<ReviewPriority, string> = {
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-600",
  Low: "bg-gray-100 text-gray-600",
};

function Pill({ text, className }: { text: string; className: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
        className,
      )}
    >
      {text}
    </span>
  );
}

function Pagination() {
  return (
    <div className="px-4 py-3 text-xs text-gray-500">
      Showing all records · Page 1 of 1
    </div>
  );
}

const th = "px-4 py-3 text-left text-xs font-medium text-gray-500";
const td = "px-4 py-3 text-sm text-gray-700";

export function AwaitingReviewTable({ awaitingReview }: Pick<OverviewData, "awaitingReview">) {
  const selection = useTableSelection(awaitingReview.map((row) => row.id));
  return (
    <div className="rounded-xl border border-border bg-surface">
      <h3 className="px-4 pt-4 pb-2 text-sm font-semibold text-gray-900">
        Awaiting Review
      </h3>
      <div className="max-xl:overflow-x-auto">
        <table className="w-full">
          <thead className="border-y border-divider">
            <tr>
              <th scope="col" className="selection-cell w-10 px-4 py-3">
                <SelectAll selection={selection} label="Select all records" />
              </th>
              <th className={th}>ID</th>
              <th className={th}>Author</th>
              <th className={th}>Type</th>
              <th className={th}>Reason</th>
              <th className={th}>Status</th>
              <th className={th}>Priority</th>
              <th className={th}>Timestamp</th>
              <th className={th} />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {awaitingReview.map((row) => (
              <tr key={row.id}>
                <td className="selection-cell w-10 px-4 py-3">
                  <RowSelection
                    selection={selection}
                    id={row.id}
                    label={"Select " + row.id}
                  />
                </td>
                <td className={td}>{row.id}</td>
                <td className={td}>{row.author}</td>
                <td className={td}>
                  <Pill text={row.type} className="bg-gray-100 text-gray-600" />
                </td>
                <td className={td}>{row.reason}</td>
                <td className={td}>
                  <Pill
                    text={row.status}
                    className={statusStyles[row.status]}
                  />
                </td>
                <td className={td}>
                  <Pill
                    text={row.priority}
                    className={priorityStyles[row.priority]}
                  />
                </td>
                <td className={td}>{row.timestamp}</td>
                <td className={td}>
                  <RecordActions record={row} title={row.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination />
    </div>
  );
}

export function TopCampaignsTable({ topCampaigns }: Pick<OverviewData, "topCampaigns">) {
  const selection = useTableSelection(topCampaigns.map((row) => row.campaign));
  return (
    <div className="rounded-xl border border-border bg-surface">
      <h3 className="px-4 pt-4 pb-2 text-sm font-semibold text-gray-900">
        Top Performing Campaigns
      </h3>
      <div className="max-xl:overflow-x-auto">
        <table className="w-full">
          <thead className="border-y border-divider">
            <tr>
              <th scope="col" className="selection-cell w-10 px-4 py-3">
                <SelectAll selection={selection} label="Select all records" />
              </th>
              <th className={th}>Campaign</th>
              <th className={th}>Type</th>
              <th className={th}>Status</th>
              <th className={th}>Reach</th>
              <th className={th}>Engagement</th>
              <th className={th}>Clicks</th>
              <th className={th}>ROI</th>
              <th className={th} />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {topCampaigns.map((row) => (
              <tr key={row.campaign}>
                <td className="selection-cell w-10 px-4 py-3">
                  <RowSelection
                    selection={selection}
                    id={row.campaign}
                    label={"Select " + row.campaign}
                  />
                </td>
                <td className={td}>{row.campaign}</td>
                <td className={td}>
                  <Pill text={row.type} className="bg-gray-100 text-gray-600" />
                </td>
                <td className={td}>
                  <Pill
                    text={row.status}
                    className={statusStyles[row.status]}
                  />
                </td>
                <td className={td}>{row.reach}</td>
                <td className={td}>
                  <div className="text-xs text-gray-700">{row.engagement}%</div>
                  <div className="mt-1 h-1 w-20 rounded-full bg-gray-100">
                    <div
                      className="h-1 rounded-full bg-primary"
                      style={{ width: `${Math.min(row.engagement * 5, 100)}%` }}
                    />
                  </div>
                </td>
                <td className={td}>{row.clicks}</td>
                <td className={td}>{row.roi}</td>
                <td className={td}>
                  <RecordActions record={row} title={row.campaign} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination />
    </div>
  );
}
