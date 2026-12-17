"use client";

import { Popup } from "@/components/ui/Interactions";
import { roleChangeRequests, verificationRequests } from "@/lib/mock-data";
import { BellIcon } from "@phosphor-icons/react/dist/ssr/Bell";
import Link from "next/link";
import { useState } from "react";

export function Notifications() {
  const [read, setRead] = useState(false);
  const pending = roleChangeRequests.filter(
    (r) => r.status === "Pending",
  ).length;
  const verifications = verificationRequests.filter(
    (r) => r.status === "Pending",
  ).length;
  return (
    <Popup
      label="Notifications"
      trigger={
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border text-gray-500 hover:bg-gray-50"
        >
          <BellIcon size={18} />
          {!read && pending + verifications > 0 && (
            <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-primary" />
          )}
        </button>
      }
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Notifications</h2>
        <button
          type="button"
          onClick={() => setRead(true)}
          className="text-xs text-primary"
        >
          Mark read
        </button>
      </div>
      <div className="space-y-2 text-sm">
        <Link
          href="/dashboard/users/role-requests"
          className="block rounded-lg p-2 hover:bg-gray-50"
        >
          {pending} role change requests awaiting review
        </Link>
        <Link
          href="/dashboard/users/verifications"
          className="block rounded-lg p-2 hover:bg-gray-50"
        >
          {verifications} verification requests awaiting review
        </Link>
      </div>
    </Popup>
  );
}
