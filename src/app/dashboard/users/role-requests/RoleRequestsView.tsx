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
import type { RequestStatus, ReviewQueue, RoleRequest } from "@/lib/repositories/models";
import { cn } from "@/lib/utils";
import { CheckCircleIcon as CircleCheck } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { ClipboardTextIcon as ClipboardList } from "@phosphor-icons/react/dist/ssr/ClipboardText";
import { DotsThreeVerticalIcon as MoreVertical } from "@phosphor-icons/react/dist/ssr/DotsThreeVertical";
import { IdentificationCardIcon as IdCard } from "@phosphor-icons/react/dist/ssr/IdentificationCard";
import { MagnifyingGlassIcon as Search } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { ProhibitIcon as Ban } from "@phosphor-icons/react/dist/ssr/Prohibit";
import { UploadSimpleIcon as Upload } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import { useRouter } from "next/navigation";
import * as Popover from "@radix-ui/react-popover";
import { useState } from "react";

const statusStyles: Record<RequestStatus, string> = {
  Pending: "bg-amber-50 text-amber-600 border border-amber-200",
  Approved: "bg-green-50 text-green-600 border border-green-200",
  Rejected: "bg-red-50 text-red-600 border border-red-200",
};

export default function RoleRequestsView({ requests: initialRequests, statements }: ReviewQueue<RoleRequest>) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [requests, setRequests] = useState(initialRequests);
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [reviewing, setReviewing] = useState<
    RoleRequest | null
  >(null);
  const [approving, setApproving] = useState<{ id: string; name: string } | null>(null);

  const q = query.trim().toLowerCase();
  const searchResults = q
    ? requests.filter((r) =>
        [r.id, r.name, r.email, r.currentRole, r.requestedRole, r.reason].some(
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
    <main
      className="space-y-6 px-4 py-6 sm:px-6"
      onClick={() => setMenuFor(null)}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Role change requests
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review and approve requests from users to change their account role.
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
            filename={"role-requests"}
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
          className="w-full rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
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
                  "Name",
                  "Current Role",
                  "Requested Role",
                  "Reason",
                  "Date",
                  "Status",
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
                    {r.currentRole}
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">
                    {r.requestedRole}
                  </td>
                  <td className="max-w-56 px-4 py-4 text-sm text-gray-600">
                    {r.reason}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{r.date}</td>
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
                  <td
                    className="px-4 py-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Popover.Root
                      open={menuFor === r.id}
                      onOpenChange={(open) => setMenuFor(open ? r.id : null)}
                    >
                      <Popover.Trigger asChild>
                      <button
                        type="button"
                        aria-label={`Actions for ${r.id}`}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <MoreVertical size={16} />
                      </button>
                      </Popover.Trigger>
                      <Popover.Portal>
                        <Popover.Content
                          align="end"
                          sideOffset={6}
                          collisionPadding={12}
                          onClick={(e) => e.stopPropagation()}
                          className="z-[120] w-52 rounded-xl border border-border bg-surface p-1.5 text-gray-900 shadow-xl outline-none"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setMenuFor(null);
                              router.push(`/dashboard/users/${r.userId}`);
                            }}
                            className="flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <IdCard size={16} className="text-gray-500" /> View
                            profile
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setMenuFor(null);
                              setReviewing(r);
                            }}
                            className="flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <ClipboardList
                              size={16}
                              className="text-gray-500"
                            />{" "}
                            View application
                          </button>
                          {r.status === "Pending" && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  setMenuFor(null);
                                  setApproving({ id: r.id, name: r.name });
                                }}
                                className="flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                              >
                                <CircleCheck
                                  size={16}
                                  className="text-gray-500"
                                />{" "}
                                Approve request
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setMenuFor(null);
                                  setRejecting({ id: r.id, name: r.name });
                                }}
                                className="flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                              >
                                <Ban size={16} className="text-gray-500" />{" "}
                                Reject request
                              </button>
                            </>
                          )}
                        </Popover.Content>
                      </Popover.Portal>
                    </Popover.Root>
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
          fields={[
            { label: "Applicant", value: reviewing.name },
            { label: "Requested Role", value: reviewing.requestedRole },
            { label: "Current Role", value: reviewing.currentRole },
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
          title="Approve role change?"
          description={`This will change ${approving.name}'s account role and grant the requested permissions. Confirm that the application and supporting documents have been reviewed.`}
          confirmLabel="Approve request"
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
