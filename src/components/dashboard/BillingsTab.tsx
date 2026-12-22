"use client";
import {
  FilterDropdown,
  RecordActions,
  SelectAll,
  ExportButton,
  useTableSelection,
} from "@/components/ui/Interactions";

import type { BillingPaymentStatus, BillingRecord, BillingReviewStatus } from "@/lib/repositories/models";
import { cn } from "@/lib/utils";
import { ArrowsClockwiseIcon as RefreshCw } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { CheckIcon as Check } from "@phosphor-icons/react/dist/ssr/Check";
import { MagnifyingGlassIcon as Search } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { UploadSimpleIcon as Upload } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import { useState } from "react";

const reviewStyles: Record<BillingReviewStatus, string> = {
  Approved: "bg-green-50 text-green-600 border border-green-200",
  Pending: "bg-amber-50 text-amber-600 border border-amber-200",
  Rejected: "bg-red-50 text-red-500 border border-red-200",
};

function PaymentPill({ status }: { status: BillingPaymentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        status === "Paid"
          ? "bg-green-50 text-green-600 border border-green-200"
          : "bg-gray-100 text-gray-600 border border-border",
      )}
    >
      {status === "Paid" ? <Check size={11} /> : <RefreshCw size={11} />}
      {status}
    </span>
  );
}

export function BillingsTab({ billingRecords }: { billingRecords: BillingRecord[] }) {
  const [query, setQuery] = useState("");
  const [reviewFilter, setReviewFilter] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("");

  const q = query.trim().toLowerCase();
  const searched = q
    ? billingRecords.filter((r) =>
        [
          r.id,
          r.contentType,
          r.duration,
          r.amount,
          r.reviewStatus,
          r.paymentStatus,
          r.date,
        ].some((f) => f.toLowerCase().includes(q)),
      )
    : billingRecords;
  const rows = searched.filter(
    (r) =>
      (!reviewFilter || r.reviewStatus === reviewFilter) &&
      (!paymentFilter || r.paymentStatus === paymentFilter),
  );

  const selection = useTableSelection(rows.map((r) => `${r.id}-${r.date}`));
  return (
    <div className="mt-6 rounded-xl border border-border bg-surface p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-900">
            Billing management
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Manage the billing and payment details of this user.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search"
              className="w-56 rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <FilterDropdown
            fields={[
              {
                label: "Review status",
                value: reviewFilter,
                options: ["Approved", "Pending", "Rejected"],
                onChange: setReviewFilter,
              },
              {
                label: "Payment status",
                value: paymentFilter,
                options: Array.from(
                  new Set(billingRecords.map((r) => r.paymentStatus)),
                ),
                onChange: setPaymentFilter,
              },
            ]}
          />
          <ExportButton
            rows={rows.filter(
              (r) =>
                !rows.some((row) =>
                  selection.selected.has(`${row.id}-${row.date}`),
                ) || selection.selected.has(`${r.id}-${r.date}`),
            )}
            filename={"billing-records"}
            className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            <Upload size={14} className="text-gray-500" />
            Export all
          </ExportButton>
        </div>
      </div>

      <table className="mt-4 w-full">
        <thead className="border-y border-divider bg-gray-50/50">
          <tr>
            <th className="selection-cell w-10 px-4 py-3">
              <SelectAll
                label="Select all billing records"
                selection={selection}
              />
            </th>
            {[
              "ID",
              "Content Type",
              "Campaign Duration",
              "Amount",
              "Review Status",
              "Status",
              "Date",
              "",
            ].map((h, i) => (
              <th
                key={i}
                className="px-4 py-3 text-left text-xs font-medium text-gray-500"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-divider">
          {rows.map((r, i) => (
            <tr key={`${r.id}-${i}`} className="hover:bg-gray-50/50">
              <td className="selection-cell px-4 py-4">
                <input
                  type="checkbox"
                  aria-label={`Select ${r.id}`}
                  checked={selection.selected.has(`${r.id}-${r.date}`)}
                  onChange={(e) =>
                    selection.toggle(`${r.id}-${r.date}`, e.target.checked)
                  }
                  className="table-select-checkbox h-4 w-4 rounded border-control text-primary focus:ring-primary"
                />
              </td>
              <td className="px-4 py-4 text-sm font-medium text-gray-900">
                {r.id}
              </td>
              <td className="px-4 py-4 text-sm text-gray-600">
                {r.contentType}
              </td>
              <td className="px-4 py-4 text-sm text-gray-600">{r.duration}</td>
              <td className="px-4 py-4 text-sm text-gray-600">{r.amount}</td>
              <td className="px-4 py-4">
                <span
                  className={cn(
                    "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
                    reviewStyles[r.reviewStatus],
                  )}
                >
                  {r.reviewStatus}
                </span>
              </td>
              <td className="px-4 py-4">
                <PaymentPill status={r.paymentStatus} />
              </td>
              <td className="px-4 py-4 text-sm text-gray-600">{r.date}</td>
              <td className="px-4 py-4">
                <RecordActions record={r} title={r.id} />
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td
                colSpan={9}
                className="px-4 py-10 text-center text-sm text-gray-500"
              >
                No billing records match &ldquo;{query}&rdquo;
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
