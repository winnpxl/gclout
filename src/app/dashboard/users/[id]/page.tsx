"use client";

import { BillingsTab } from "@/components/dashboard/BillingsTab";
import {
  ApplicationReviewModal,
  DowngradeUserModal,
  ReactivateUserModal,
  RejectApplicationModal,
  SuspendUserModal,
  type ApplicationField,
} from "@/components/dashboard/modals";
import { UserAnalyticsTab } from "@/components/dashboard/UserAnalyticsTab";
import { UserContentTab } from "@/components/dashboard/UserContentTab";
import { applicationStatement, users, type UserStatus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { CaretLeftIcon as ChevronLeft } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { EnvelopeIcon as Mail } from "@phosphor-icons/react/dist/ssr/Envelope";
import Link from "next/link";
import { notFound } from "next/navigation";
import { use, useState } from "react";

const citizenTabs = ["Overview", "Content", "Analytics"];
const advertiserTabs = [
  "Overview",
  "Contents",
  "Submitted contents",
  "Billings",
  "Analytics",
];

function StatusPill({ status }: { status: UserStatus }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
        status === "Active"
          ? "bg-green-50 text-green-600 border border-green-200"
          : "bg-amber-50 text-amber-600 border border-amber-200",
      )}
    >
      {status}
    </span>
  );
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900">{value}</span>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function UserProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const user = users.find((u) => u.id === id);
  const [status, setStatus] = useState<UserStatus | null>(user?.status ?? null);
  const [role, setRole] = useState(user?.role ?? "");
  const [tab, setTab] = useState("Overview");
  const [modal, setModal] = useState<
    "suspend" | "reactivate" | "downgrade" | "application" | "reject" | null
  >(null);
  const [application, setApplication] = useState(user?.pendingApplication);

  if (!user || status === null) {
    notFound();
  }

  const [firstName, ...rest] = user.name.split(" ");
  const lastName = rest.join(" ");
  const p = user.profile;
  const elevated = role === "Elected Rep" || role === "Appointed Rep";
  const isAdvertiser = user.role === "Advertiser";
  const tabs = isAdvertiser ? advertiserTabs : citizenTabs;

  return (
    <main className="px-4 py-6 sm:px-6">
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard/users"
          className="flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600"
        >
          <ChevronLeft size={16} /> Back
        </Link>
        <h1 className="text-base font-semibold text-gray-900">User profile</h1>
      </div>

      {/* Cover banner */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/banner-profile.png"
        alt=""
        className="mt-4 h-40 w-full rounded-xl object-cover sm:h-56"
      />

      {/* Avatar + name + actions */}
      <div className="flex flex-col gap-4 px-2 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="-mt-12 flex min-w-0 flex-wrap items-end gap-x-5 gap-y-3 sm:-mt-16">
          {user.avatar ? (
            <div className="h-24 w-24 shrink-0 overflow-hidden sm:h-36 sm:w-36 rounded-full border-4 border-surface shadow">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.avatar}
                alt={user.name}
                className="h-full w-full origin-top scale-[1.15] object-cover object-top"
              />
            </div>
          ) : (
            <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-surface bg-rose-100 text-2xl sm:h-36 sm:w-36 sm:text-3xl font-semibold text-rose-700 shadow">
              {initials(user.name)}
            </span>
          )}
          <div className="min-w-0 pb-1">
            <h2 className="break-words text-xl font-semibold text-gray-900 sm:text-2xl">
              {user.name}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {isAdvertiser ? (
                <span className="rounded-full border border-red-200 bg-red-50 px-3 py-0.5 text-xs font-medium text-red-500">
                  Advertiser
                </span>
              ) : user.partyMember ? (
                <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-0.5 text-xs font-medium text-purple-700">
                  {user.partyMember}
                </span>
              ) : (
                <span className="rounded-full border border-border bg-surface px-3 py-0.5 text-xs font-medium text-gray-700">
                  {role}
                </span>
              )}
              <StatusPill status={status} />
              <span className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-0.5 text-xs font-medium text-gray-700">
                <span aria-hidden>🇳🇬</span> {p.country}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 md:mt-4">
          <button
            type="button"
            aria-label={`Email ${user.name}`}
            onClick={() => {
              window.location.href = `mailto:${user.email}`;
            }}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-gray-500 hover:bg-gray-50"
          >
            <Mail size={16} />
          </button>
          {status === "Active" ? (
            <button
              type="button"
              onClick={() => setModal("suspend")}
              className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Suspend user
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setModal("reactivate")}
              className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Reactivate user
            </button>
          )}
          {application && !elevated && (
            <button
              type="button"
              onClick={() => setModal("application")}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              View application
            </button>
          )}
          {elevated && (
            <button
              type="button"
              onClick={() => setModal("downgrade")}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Downgrade user
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex gap-6 border-b border-border max-md:overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "-mb-px shrink-0 whitespace-nowrap border-b-2 pb-3 text-sm transition-colors max-md:mb-0",
              tab === t
                ? "border-primary font-medium text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Overview" ? (
        <div className="mt-6 grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          <section className="rounded-xl border border-border bg-surface p-6">
            <h3 className="border-b border-divider pb-4 text-base font-semibold text-gray-900">
              Personal Information
            </h3>
            <div className="mt-2 divide-y divide-gray-50 px-3">
              <InfoRow label="First Name" value={firstName} />
              <InfoRow label="Last Name" value={lastName} />
              <InfoRow label="Email" value={user.email} />
              <InfoRow label="Phone Number" value={user.phone} />
              <InfoRow label="Date of Birth" value={p.dateOfBirth} />
              <InfoRow label="Country" value={p.country} />
              <InfoRow label="Nationality" value={p.nationality} />
              <InfoRow label="State" value={p.state} />
              <InfoRow label="Ward" value={p.ward} />
              <InfoRow label="Status" value={<StatusPill status={status} />} />
            </div>
          </section>

          <section className="rounded-xl border border-border bg-surface p-6">
            <h3 className="border-b border-divider pb-4 text-base font-semibold text-gray-900">
              Other account information
            </h3>
            <div className="mt-2 divide-y divide-gray-50 px-3">
              <InfoRow label="Account type" value={p.accountType} />
              <InfoRow label="Party affiliation" value={p.partyAffiliation} />
              <InfoRow label="Date joined" value={p.dateJoined} />
              <InfoRow label="Joined as" value={p.joinedAs} />
              <InfoRow label="Status" value={<StatusPill status={status} />} />
            </div>
          </section>
        </div>
      ) : tab === "Content" || tab === "Contents" ? (
        <UserContentTab
          author={{
            name: user.name,
            title: `${user.role}, ${p.state} State`,
            avatar: user.avatar,
          }}
        />
      ) : tab === "Submitted contents" ? (
        <UserContentTab
          author={{
            name: user.name,
            title: `${user.role}, ${p.state} State`,
            avatar: user.avatar,
          }}
          heading="Ads pending review"
        />
      ) : tab === "Billings" ? (
        <BillingsTab />
      ) : (
        <UserAnalyticsTab
          author={{
            name: user.name,
            title: `${user.role}, ${p.state} State`,
            avatar: user.avatar,
          }}
        />
      )}

      {modal === "suspend" && (
        <SuspendUserModal
          userName={user.name}
          onClose={() => setModal(null)}
          onConfirm={() => {
            setStatus("Suspended");
            setModal(null);
          }}
        />
      )}
      {modal === "reactivate" && (
        <ReactivateUserModal
          userName={user.name}
          onClose={() => setModal(null)}
          onConfirm={() => {
            setStatus("Active");
            setModal(null);
          }}
        />
      )}
      {modal === "application" && application && (
        <ApplicationReviewModal
          fields={
            [
              { label: "Applicant", value: user.name },
              application.position
                ? { label: "Position", value: application.position }
                : { label: "Requested Role", value: application.requestedRole },
              application.electionYear && {
                label: "Election Year",
                value: application.electionYear,
              },
              application.party && { label: "Party", value: application.party },
              application.membershipId && {
                label: "Membership ID",
                value: application.membershipId,
              },
              { label: "Status", value: "Pending" },
              { label: "Date Applied", value: application.submitted },
            ].filter(Boolean) as ApplicationField[]
          }
          statement={applicationStatement}
          onClose={() => setModal(null)}
          onReject={() => setModal("reject")}
          onUpgrade={() => {
            setRole(application.requestedRole);
            setApplication(undefined);
            setModal(null);
          }}
        />
      )}
      {modal === "reject" && application && (
        <RejectApplicationModal
          applicantName={user.name}
          onClose={() => setModal(null)}
          onConfirm={() => {
            setApplication(undefined);
            setModal(null);
          }}
        />
      )}
      {modal === "downgrade" && (
        <DowngradeUserModal
          userName={user.name}
          currentRole={role}
          onClose={() => setModal(null)}
          onConfirm={() => {
            setRole("Citizen");
            setModal(null);
          }}
        />
      )}
    </main>
  );
}
