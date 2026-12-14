"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon as ArrowLeft } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ArrowRightIcon as ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ProhibitIcon as Ban } from "@phosphor-icons/react/dist/ssr/Prohibit";
import { CheckCircleIcon as CircleCheck } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { ClipboardTextIcon as ClipboardList } from "@phosphor-icons/react/dist/ssr/ClipboardText";
import { IdentificationCardIcon as IdCard } from "@phosphor-icons/react/dist/ssr/IdentificationCard";
import { FunnelIcon as ListFilter } from "@phosphor-icons/react/dist/ssr/Funnel";
import { DotsThreeVerticalIcon as MoreVertical } from "@phosphor-icons/react/dist/ssr/DotsThreeVertical";
import { MagnifyingGlassIcon as Search } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { UploadSimpleIcon as Upload } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import {
  ApplicationReviewModal,
  RejectApplicationModal,
} from "@/components/dashboard/modals";
import {
  applicationStatement,
  roleChangeRequests,
  type RequestStatus,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusStyles: Record<RequestStatus, string> = {
  Pending: "bg-amber-50 text-amber-600 border border-amber-200",
  Approved: "bg-green-50 text-green-600 border border-green-200",
  Rejected: "bg-red-50 text-red-600 border border-red-200",
};

export default function RoleChangeRequestsPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [requests, setRequests] = useState(roleChangeRequests);
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState<{ id: string; name: string } | null>(
    null
  );
  const [reviewing, setReviewing] = useState<
    (typeof roleChangeRequests)[number] | null
  >(null);

  const q = query.trim().toLowerCase();
  const filtered = q
    ? requests.filter((r) =>
        [r.id, r.name, r.email, r.currentRole, r.requestedRole, r.reason].some(
          (f) => f.toLowerCase().includes(q)
        )
      )
    : requests;

  function setStatus(id: string, status: RequestStatus) {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  }

  return (
    <main className="space-y-6 px-4 py-6 sm:px-6" onClick={() => setMenuFor(null)}>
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
          <button
            type="button"
            className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            Filter <ListFilter size={14} className="text-gray-500" />
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            <Upload size={14} className="text-gray-500" /> Export
          </button>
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
                {["ID", "Name", "Current Role", "Requested Role", "Reason", "Date", "Status", "Actions"].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-500"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-divider">
              {filtered.map((r, i) => (
                <tr
                  key={r.id}
                  onClick={() => setReviewing(r)}
                  className="cursor-pointer hover:bg-gray-50/50"
                >
                  <td className="px-4 py-4 text-sm text-gray-600">{r.id}</td>
                  <td className="px-4 py-4">
                    <div className="text-sm font-medium text-gray-900">{r.name}</div>
                    <div className="text-xs text-gray-500">{r.email}</div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{r.currentRole}</td>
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
                        statusStyles[r.status]
                      )}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td
                    className="px-4 py-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Anchor the menu to the button so it opens next to it even when the table is scrolled sideways. */}
                    <div className="relative inline-block">
                      <button
                        type="button"
                        aria-label={`Actions for ${r.id}`}
                        onClick={() =>
                          setMenuFor(menuFor === r.id ? null : r.id)
                        }
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <MoreVertical size={16} />
                      </button>
                      {menuFor === r.id && (
                        <div
                          className={`absolute right-0 z-10 w-48 rounded-xl border border-border bg-surface py-1.5 shadow-lg ${
                            // Open upwards on the last rows so the menu stays inside the table.
                            i >= filtered.length - 2 && filtered.length > 3
                              ? "bottom-7"
                              : "top-7"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setMenuFor(null);
                              router.push(`/dashboard/users/${r.userId}`);
                            }}
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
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
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <ClipboardList size={16} className="text-gray-500" />{" "}
                            View application
                          </button>
                          {r.status === "Pending" && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  setMenuFor(null);
                                  setStatus(r.id, "Approved");
                                }}
                                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                              >
                                <CircleCheck size={16} className="text-gray-500" />{" "}
                                Approve request
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setMenuFor(null);
                                  setRejecting({ id: r.id, name: r.name });
                                }}
                                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                              >
                                <Ban size={16} className="text-gray-500" /> Reject
                                request
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-10 text-center text-sm text-gray-500"
                  >
                    No requests match &ldquo;{query}&rdquo;
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-divider px-4 py-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50"
          >
            <ArrowLeft size={14} /> Previous
          </button>
          <span className="text-sm text-gray-500">Page 1 of 1</span>
          <button
            type="button"
            className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50"
          >
            Next <ArrowRight size={14} />
          </button>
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
          statement={applicationStatement}
          onClose={() => setReviewing(null)}
          onReject={() => {
            setRejecting({ id: reviewing.id, name: reviewing.name });
            setReviewing(null);
          }}
          onUpgrade={() => {
            setStatus(reviewing.id, "Approved");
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
    </main>
  );
}
