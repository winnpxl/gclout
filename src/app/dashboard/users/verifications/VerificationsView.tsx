"use client";
import {
  useTableSelection,
  SelectAll,
  RowSelection,
} from "@/components/ui/Interactions";
import { FilterDropdown, ExportButton } from "@/components/ui/Interactions";

import {
  ApplicationReviewModal,
  RejectApplicationModal,
  ConfirmActionModal,
} from "@/components/dashboard/modals";
import type { RequestStatus, ReviewQueue, VerificationRequest } from "@/lib/repositories/models";
import { cn } from "@/lib/utils";
import { CheckIcon as Check } from "@phosphor-icons/react/dist/ssr/Check";
import { MagnifyingGlassIcon as Search } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { UploadSimpleIcon as Upload } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import { XIcon as X } from "@phosphor-icons/react/dist/ssr/X";
import { useState } from "react";

const statusStyles: Record<RequestStatus, string> = {
  Pending: "bg-amber-50 text-amber-600 border border-amber-200",
  Approved: "bg-green-50 text-green-600 border border-green-200",
  Rejected: "bg-red-50 text-red-600 border border-red-200",
};

export default function VerificationsView({ requests: initialRequests, statements }: ReviewQueue<VerificationRequest>) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [requests, setRequests] = useState(initialRequests);
  const [reviewing, setReviewing] = useState<VerificationRequest | null>(null);
  const [rejecting, setRejecting] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [approving, setApproving] = useState<{ id: string; name: string } | null>(null);

  const q = query.trim().toLowerCase();
  const searchResults = q
    ? requests.filter((r) =>
        [r.id, r.name, r.email, r.party, r.membershipId, r.requestedRole].some(
          (f) => f.toLowerCase().includes(q),
        ),
      )
    : requests;
  const filtered = searchResults.filter(
    (r) => !statusFilter || r.status === statusFilter,
  );

  function setStatus(id: string, status: RequestStatus) {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    );
  }

  const selection = useTableSelection(filtered.map((r) => r.id));
  return (
    <main className="space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Verification Requests
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review party membership verification requests and take action.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FilterDropdown
            fields={[
              {
                label: "Status",
                value: statusFilter,
                options: ["Pending", "Approved", "Rejected"],
                onChange: setStatusFilter,
              },
            ]}
          />
          <ExportButton
            rows={filtered.filter(
              (r) =>
                !filtered.some((item) => selection.selected.has(item.id)) ||
                selection.selected.has(r.id),
            )}
            filename={"verifications"}
            className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            <Upload size={14} className="text-gray-500" />
            Export
          </ExportButton>
        </div>
      </div>

      <div className="relative w-full sm:w-72">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search"
          className="w-full rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="rounded-xl border border-border bg-surface">
        {/* Scrolls sideways when the screen is too narrow for every column. */}
        <div className="max-xl:overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-divider bg-gray-50/50">
              <tr>
                <th scope="col" className="selection-cell w-10 px-4 py-3">
                  <SelectAll selection={selection} label="Select all records" />
                </th>
                {[
                  "ID",
                  "Applicant",
                  "Requested Role",
                  "Party",
                  "Membership ID",
                  "Status",
                  "Date Applied",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-divider">
              {filtered.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => setReviewing(r)}
                  className="cursor-pointer hover:bg-gray-50/50"
                >
                  <td className="selection-cell w-10 px-4 py-3">
                    <RowSelection
                      selection={selection}
                      id={r.id}
                      label={"Select " + r.id}
                    />
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{r.id}</td>
                  <td className="px-4 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {r.name}
                    </div>
                    <div className="text-xs text-gray-500">{r.email}</div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {r.requestedRole}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{r.party}</td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {r.membershipId}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
                        statusStyles[r.status],
                      )}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{r.date}</td>
                  <td className="px-4 py-4">
                    {r.status === "Pending" ? (
                      <div
                        className="flex items-center gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setApproving({ id: r.id, name: r.name })}
                          aria-label={`Approve ${r.id}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-green-200 bg-green-50 text-green-600 hover:bg-green-100"
                        >
                          <Check size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setRejecting({ id: r.id, name: r.name })
                          }
                          aria-label={`Reject ${r.id}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-red-200 bg-red-50 text-red-500 hover:bg-red-100"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-10 text-center text-sm text-gray-500"
                  >
                    No requests match &ldquo;{query}&rdquo;
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 text-sm text-gray-500">
          {filtered.length} record{filtered.length === 1 ? "" : "s"} · Page 1 of
          1
        </div>
      </div>

      {reviewing && (
        <ApplicationReviewModal
          title="Verification Request Details"
          fields={[
            { label: "Applicant", value: reviewing.name },
            { label: "Requested Role", value: reviewing.requestedRole },
            { label: "Party", value: reviewing.party },
            { label: "Membership ID", value: reviewing.membershipId },
            { label: "Status", value: reviewing.status },
            { label: "Date Applied", value: reviewing.date },
          ]}
          statement={statements[reviewing.id]}
          onClose={() => setReviewing(null)}
          onReject={() => {
            setRejecting({ id: reviewing.id, name: reviewing.name });
            setReviewing(null);
          }}
          onUpgrade={() => {
            setApproving({ id: reviewing.id, name: reviewing.name });
            setReviewing(null);
          }}
        />
      )}
      {rejecting && (
        <RejectApplicationModal
          applicantName={rejecting.name}
          onClose={() => setRejecting(null)}
          onConfirm={() => {
            setStatus(rejecting.id, "Rejected");
            setRejecting(null);
          }}
        />
      )}
      {approving && (
        <ConfirmActionModal
          title="Approve verification request?"
          description={`Approving ${approving.name}'s verification request will grant verified status. Confirm that the submitted identity and supporting documents have been reviewed.`}
          confirmLabel="Approve verification"
          onClose={() => setApproving(null)}
          onConfirm={() => {
            setStatus(approving.id, "Approved");
            setApproving(null);
          }}
        />
      )}
    </main>
  );
}
