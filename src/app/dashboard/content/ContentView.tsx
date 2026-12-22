"use client";
import { FilterDropdown } from "@/components/ui/Interactions";

import { ContentDetailsModal } from "@/components/dashboard/ContentDetailsModal";
import type { ContentItem } from "@/lib/repositories/models";
import { cn } from "@/lib/utils";
import { MagnifyingGlassIcon as Search } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { useState } from "react";

const statusStyles: Record<string, string> = {
  Active: "bg-green-50 text-green-600 border border-green-200",
  "Under review": "bg-amber-50 text-amber-600 border border-amber-200",
  Closed: "bg-gray-100 text-gray-600 border border-border",
};

function SearchBar({
  types,
  query,
  onChange,
  className,
  type,
  setType,
  status,
  setStatus,
}: {
  types: string[];
  type: string;
  setType: (v: string) => void;
  status: string;
  setStatus: (v: string) => void;
  query: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative flex-1">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="search"
          className="w-full rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <FilterDropdown
        fields={[
          {
            label: "Content type",
            value: type,
            onChange: setType,
            options: types,
          },
          {
            label: "Status",
            value: status,
            onChange: setStatus,
            options: ["Active", "Under review", "Closed"],
          },
        ]}
      />
    </div>
  );
}

export default function ContentView({ contentItems }: { contentItems: ContentItem[] }) {
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(contentItems);
  const types = Array.from(new Set(items.map((item) => item.type)));
  const [selected, setSelected] = useState<ContentItem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  // Tolerate simple plurals: "petitions" should match "Petition".
  const term = q.replace(/s$/, "");
  const searched = q
    ? items.filter((r) =>
        [r.title, r.description, r.author, r.type, r.id, r.keywords].some((f) =>
          f.toLowerCase().includes(term),
        ),
      )
    : items;
  const results = searched.filter(
    (i) => (!type || i.type === type) && (!status || i.status === status),
  );

  return (
    <main className="px-6 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Content Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Search and moderate user-generated content, petitions, ads, and more.
        </p>
      </div>

      {!q && !type && !status ? (
        <div className="flex flex-col items-center pt-24">
          <p className="text-sm text-gray-500">
            Start by searching for a post/petition
          </p>
          <SearchBar
            types={types}
            type={type}
            setType={setType}
            status={status}
            setStatus={setStatus}
            query={query}
            onChange={setQuery}
            className="mt-4 w-full max-w-xl"
          />
        </div>
      ) : (
        <>
          <SearchBar
            types={types}
            type={type}
            setType={setType}
            status={status}
            setStatus={setStatus}
            query={query}
            onChange={setQuery}
            className="max-w-xl"
          />

          <h2 className="text-sm font-medium text-gray-700">
            &lsquo;{query}&rsquo; search result
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {results.map((r) => (
              <div
                key={r.id}
                className="flex flex-col rounded-xl border border-border bg-surface p-4"
              >
                <h3 className="text-sm font-semibold text-gray-900">
                  {r.title}
                </h3>
                <p className="mt-1 text-xs text-gray-500">{r.description}</p>

                <div className="mt-3 flex-1 divide-y divide-gray-50 rounded-lg bg-gray-50 px-3">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-xs text-gray-500">User</span>
                    <span className="text-xs font-medium text-gray-900">
                      {r.author}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-xs text-gray-500">Type</span>
                    <span className="text-xs font-medium text-gray-900">
                      {r.type}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-xs text-gray-500">
                      {r.metricLabel}
                    </span>
                    <span className="text-xs font-medium text-gray-900">
                      {r.metricValue}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-xs text-gray-500">Status</span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs font-medium",
                        statusStyles[r.status],
                      )}
                    >
                      {r.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-xs text-gray-500">Date created</span>
                    <span className="text-xs font-medium text-gray-900">
                      {r.date}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(r)}
                  className="mt-4 w-full rounded-lg bg-primary py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Manage content
                </button>
              </div>
            ))}
          </div>

          {results.length === 0 && (
            <div className="rounded-xl border border-border bg-surface py-16 text-center text-sm text-gray-500">
              No content matches &ldquo;{query}&rdquo;
            </div>
          )}
        </>
      )}

      {selected && (
        <ContentDetailsModal
          item={selected}
          onClose={() => setSelected(null)}
          onTakedown={(id) => {
            setItems((prev) =>
              prev.map((i) =>
                i.id === id ? { ...i, status: "Closed" as const } : i,
              ),
            );
            setSelected(null);
            setNotice("Post taken down successfully.");
            window.setTimeout(() => setNotice(null), 3500);
          }}
          onDelete={(id) => {
            setItems((prev) => prev.filter((i) => i.id !== id));
            setSelected(null);
            setNotice("Content deleted permanently.");
            window.setTimeout(() => setNotice(null), 3500);
          }}
        />
      )}
      {notice && (
        <div role="status" className="fixed bottom-6 right-6 z-[120] flex max-w-sm items-center gap-3 rounded-xl border border-green-200 bg-surface px-4 py-3 text-sm font-medium text-gray-900 shadow-xl">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">✓</span>
          {notice}
        </div>
      )}
    </main>
  );
}
