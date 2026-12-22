"use client";
import {
  useTableSelection,
  SelectAll,
  RowSelection,
} from "@/components/ui/Interactions";
import {
  ChoiceDropdown,
  FilterDropdown,
  RecordActions,
  ExportButton,
} from "@/components/ui/Interactions";

import type { AccreditationStatus, Observer } from "@/lib/repositories/models";
import { cn } from "@/lib/utils";
import { MagnifyingGlassIcon as Search } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { UploadSimpleIcon as Upload } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import { useState } from "react";

const statusStyles: Record<AccreditationStatus, string> = {
  Accredited: "bg-green-50 text-green-600 border border-green-200",
  Pending: "bg-amber-50 text-amber-600 border border-amber-200",
  Revoked: "bg-red-50 text-red-600 border border-red-200",
};

export default function ObserversView({ electionObservers }: { electionObservers: Observer[] }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [stateFilter, setStateFilter] = useState("");

  const q = query.trim().toLowerCase();
  const searchResults = q
    ? electionObservers.filter((o) =>
        [o.id, o.name, o.organization, o.email, o.state, o.election].some((f) =>
          f.toLowerCase().includes(q),
        ),
      )
    : electionObservers;
  const filtered = searchResults.filter(
    (r) =>
      (!statusFilter || r.status === statusFilter) &&
      (!stateFilter || r.state === stateFilter),
  );

  const selection = useTableSelection(filtered.map((o) => o.id));
  return (
    <main className="space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Election observers
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage accredited observer organizations and their representatives.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ChoiceDropdown
            label="Choose state"
            value={stateFilter}
            options={Array.from(new Set(electionObservers.map((o) => o.state)))}
            onChange={setStateFilter}
          />
          <FilterDropdown
            fields={[
              {
                label: "Accreditation",
                value: statusFilter,
                options: ["Accredited", "Pending", "Revoked"],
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
            filename={"observers"}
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
                  "Organization",
                  "State",
                  "Election",
                  "Accreditation",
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
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50/50">
                  <td className="selection-cell w-10 px-4 py-3">
                    <RowSelection
                      selection={selection}
                      id={o.id}
                      label={"Select " + o.id}
                    />
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{o.id}</td>
                  <td className="px-4 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {o.name}
                    </div>
                    <div className="text-xs text-gray-500">{o.email}</div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {o.organization}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{o.state}</td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {o.election}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
                        statusStyles[o.status],
                      )}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <RecordActions record={o} title={o.name} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-10 text-center text-sm text-gray-500"
                  >
                    No observers match &ldquo;{query}&rdquo;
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
    </main>
  );
}
