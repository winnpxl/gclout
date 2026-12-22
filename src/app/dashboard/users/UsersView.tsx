"use client";
import {
  useTableSelection,
  SelectAll,
  RowSelection,
} from "@/components/ui/Interactions";
import {
  CountryMultiSelect,
  FilterDropdown,
  ExportButton,
} from "@/components/ui/Interactions";

import {
  ReactivateUserModal,
  SuspendUserModal,
} from "@/components/dashboard/modals";
import type { AdminUser, UserStatus } from "@/lib/repositories/models";
import { cn } from "@/lib/utils";
import { DotsThreeVerticalIcon as MoreVertical } from "@phosphor-icons/react/dist/ssr/DotsThreeVertical";
import { MagnifyingGlassIcon as Search } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { UploadSimpleIcon as Upload } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import Link from "next/link";
import { useState } from "react";

const statusStyles: Record<UserStatus, string> = {
  Active: "bg-green-50 text-green-600 border border-green-200",
  Suspended: "bg-amber-50 text-amber-600 border border-amber-200",
};

const avatarColors = [
  "bg-blue-100 text-blue-700",
  "bg-purple-100 text-purple-700",
  "bg-rose-100 text-rose-700",
  "bg-teal-100 text-teal-700",
  "bg-amber-100 text-amber-700",
];

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

type ModalState =
  | { type: "suspend"; email: string; name: string }
  | { type: "reactivate"; email: string; name: string }
  | null;

export default function UsersView({ initialUsers, availableCountries }: { initialUsers: AdminUser[]; availableCountries: string[] }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [countryFilter, setCountryFilter] = useState<string[]>([]);
  const [userList, setUserList] = useState(initialUsers);
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>(null);

  const q = query.trim().toLowerCase();
  const searchResults = q
    ? userList.filter((u) =>
        [u.name, u.email, u.phone, u.role].some((f) =>
          f.toLowerCase().includes(q),
        ),
      )
    : userList;
  const filtered = searchResults.filter(
    (r) =>
      (!statusFilter || r.status === statusFilter) &&
      (!roleFilter || r.role === roleFilter) &&
      (countryFilter.length === 0 || countryFilter.includes(r.profile?.country ?? "Nigeria")),
  );

  function setStatus(email: string, status: UserStatus) {
    setUserList((prev) =>
      prev.map((u) => (u.email === email ? { ...u, status } : u)),
    );
  }

  const selection = useTableSelection(filtered.map((user) => user.email));
  return (
    <main
      className="space-y-6 px-4 py-6 sm:px-6"
      onClick={() => setMenuFor(null)}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">All users</h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage existing user accounts and permissions.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CountryMultiSelect selected={countryFilter} options={availableCountries} onChange={setCountryFilter} />
          <FilterDropdown
            fields={[
              {
                label: "Status",
                value: statusFilter,
                options: ["Active", "Suspended"],
                onChange: setStatusFilter,
              },
              {
                label: "Role",
                value: roleFilter,
                options: Array.from(new Set(userList.map((u) => u.role))),
                onChange: setRoleFilter,
              },
            ]}
          />
          <ExportButton
            rows={filtered.filter(
              (r) =>
                !filtered.some((item) => selection.selected.has(item.email)) ||
                selection.selected.has(r.email),
            )}
            filename={"users"}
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
          <table aria-label="All users" className="w-full">
            <thead className="border-b border-divider bg-gray-50/50">
              <tr>
                <th scope="col" className="selection-cell w-10 px-4 py-3">
                  <SelectAll selection={selection} label="Select all records" />
                </th>
                {[
                  "Name",
                  "Email",
                  "Phone Number",
                  "Role",
                  "Status",
                  "Last login",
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
              {filtered.map((user, i) => (
                <tr key={user.email} className="hover:bg-gray-50/50">
                  <td className="selection-cell w-10 px-4 py-3">
                    <RowSelection
                      selection={selection}
                      id={user.email}
                      label={"Select " + user.email}
                    />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                          avatarColors[i % avatarColors.length],
                        )}
                      >
                        {initials(user.name)}
                      </span>
                      <span className="text-sm font-medium text-gray-900">
                        {user.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {user.email}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {user.phone}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {user.role}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
                        statusStyles[user.status],
                      )}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {user.lastLogin}
                  </td>
                  <td
                    className={cn(
                      "relative px-4 py-4",
                      menuFor === user.email && "z-50",
                    )}
                  >
                    <button
                      type="button"
                      aria-label={`Actions for ${user.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenuFor(menuFor === user.email ? null : user.email);
                      }}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <MoreVertical size={14} />
                    </button>
                    {menuFor === user.email && (
                      <div
                        className={`absolute right-4 z-10 w-44 rounded-lg border border-border bg-surface py-1 shadow-lg ${
                          // Open upwards on the last rows so the menu stays inside the table.
                          i >= filtered.length - 2 && filtered.length > 3
                            ? "bottom-10"
                            : "top-10"
                        }`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Link
                          href={`/dashboard/users/${user.id}`}
                          className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                        >
                          View details
                        </Link>
                        {user.status === "Active" ? (
                          <button
                            type="button"
                            onClick={() => {
                              setMenuFor(null);
                              setModal({
                                type: "suspend",
                                email: user.email,
                                name: user.name,
                              });
                            }}
                            className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                          >
                            Suspend user
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setMenuFor(null);
                              setModal({
                                type: "reactivate",
                                email: user.email,
                                name: user.name,
                              });
                            }}
                            className="block w-full px-4 py-2 text-left text-sm text-primary hover:bg-blue-50"
                          >
                            Reactivate user
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-10 text-center text-sm text-gray-500"
                  >
                    No users match &ldquo;{query}&rdquo;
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

      {modal?.type === "suspend" && (
        <SuspendUserModal
          userName={modal.name}
          onClose={() => setModal(null)}
          onConfirm={() => {
            setStatus(modal.email, "Suspended");
            setModal(null);
          }}
        />
      )}
      {modal?.type === "reactivate" && (
        <ReactivateUserModal
          userName={modal.name}
          onClose={() => setModal(null)}
          onConfirm={() => {
            setStatus(modal.email, "Active");
            setModal(null);
          }}
        />
      )}
    </main>
  );
}
