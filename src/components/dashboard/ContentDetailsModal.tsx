"use client";
import { DetailButton } from "@/components/ui/Interactions";

import type { ContentItem } from "@/lib/repositories/models";
import { ArchiveIcon as Archive } from "@phosphor-icons/react/dist/ssr/Archive";
import { EyeIcon as Eye } from "@phosphor-icons/react/dist/ssr/Eye";
import { PenIcon as PenLine } from "@phosphor-icons/react/dist/ssr/Pen";
import { ShieldWarningIcon as ShieldAlert } from "@phosphor-icons/react/dist/ssr/ShieldWarning";
import { WarningOctagonIcon as Warning } from "@phosphor-icons/react/dist/ssr/WarningOctagon";
import { TrashIcon as Trash2 } from "@phosphor-icons/react/dist/ssr/Trash";
import { XIcon as X } from "@phosphor-icons/react/dist/ssr/X";
import { useState } from "react";

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border p-3">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="mt-1 text-lg font-semibold text-gray-900">{value}</div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900">{value}</span>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-6 text-sm font-semibold text-gray-900">{children}</h3>
  );
}

interface ContentDetailsModalProps {
  item: ContentItem;
  onClose: () => void;
  onTakedown: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ContentDetailsModal({
  item,
  onClose,
  onTakedown,
  onDelete,
}: ContentDetailsModalProps) {
  const [commenting, setCommenting] = useState(false);
  const [comment, setComment] = useState("");
  const [pendingAction, setPendingAction] = useState<"takedown" | "delete" | null>(null);
  const a = item.analytics;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-10"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-surface shadow-xl"
      >
        <div className="flex items-center justify-between px-5 py-4">
          <h2 className="text-sm font-semibold text-gray-900">
            Content details
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
          {/* Content preview by post type */}
          {item.kind === "petition" && (
            <>
              <h3 className="text-base font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{item.body}</p>
              {item.hasCover && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src="/images/petition-cover.png"
                  alt=""
                  className="mt-4 h-56 w-full rounded-xl object-cover"
                />
              )}
            </>
          )}

          {item.kind === "text" && (
            <p className="text-sm leading-relaxed text-gray-800">{item.body}</p>
          )}

          {item.kind === "media" && (
            <>
              <p className="text-sm leading-relaxed text-gray-800">
                {item.body}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {Array.from({ length: item.images ?? 0 }).map((_, i) => (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    key={i}
                    src={`/images/post-${(i % 4) + 1}.png`}
                    alt=""
                    className="h-32 w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            </>
          )}

          {item.kind === "poll" && (
            <>
              <p className="text-sm font-medium leading-relaxed text-gray-900">
                {item.body}
              </p>
              <div className="mt-4 space-y-2">
                {item.pollOptions?.map((opt) => (
                  <div
                    key={opt.label}
                    className="relative overflow-hidden rounded-lg border border-border px-3 py-2.5"
                  >
                    <span
                      className="absolute inset-y-0 left-0 bg-blue-100"
                      style={{ width: `${opt.pct}%` }}
                    />
                    <span className="relative flex items-center justify-between text-sm">
                      <span className="text-gray-800">{opt.label}</span>
                      <span className="text-gray-600">{opt.pct}%</span>
                    </span>
                  </div>
                ))}
              </div>

              <SectionTitle>Poll Analytics</SectionTitle>
              <div className="mt-2 divide-y divide-gray-50">
                <MetaRow
                  label="Total votes"
                  value={item.pollTotalVotes ?? "—"}
                />
                {item.pollOptions?.map((opt, i) => (
                  <MetaRow
                    key={opt.label}
                    label={`Option ${i + 1} vote count`}
                    value={opt.votes}
                  />
                ))}
              </div>
            </>
          )}

          {/* Post analytics */}
          <SectionTitle>Post analytics</SectionTitle>
          <div className="mt-2 grid grid-cols-3 gap-3">
            <StatCard label="Likes" value={a.likes} />
            <StatCard label="Reposts" value={a.reposts} />
            <StatCard label="Comments" value={a.comments} />
            <StatCard label="Shares (external)" value={a.shares} />
            <StatCard label="Details expanded" value={a.detailsExpanded} />
            <StatCard label="Signatures" value={a.signatures} />
          </div>

          {/* Metadata */}
          <SectionTitle>Metadata</SectionTitle>
          <div className="mt-2 divide-y divide-gray-50">
            <MetaRow label="User" value={item.author} />
            <MetaRow label="Post type" value={item.type} />
            <MetaRow label="Submitted on" value={item.submittedOn} />
          </div>

          {/* Reports */}
          <SectionTitle>Reports</SectionTitle>
          {item.reports.length === 0 ? (
            <p className="mt-1 text-sm italic text-gray-400">No reports</p>
          ) : (
            <div className="mt-2 space-y-2">
              {item.reports.map((r, i) => (
                <div
                  key={i}
                  className="flex items-start justify-between text-sm text-gray-600"
                >
                  <span>
                    {r.reporter} <span className="font-semibold">reported</span>{" "}
                    this post for {r.reason}
                  </span>
                  <span className="shrink-0 pl-3 text-xs text-gray-400">
                    {r.date}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Moderation history */}
          <div className="mt-6 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">
              Moderation history
            </h3>
            <button
              type="button"
              onClick={() => setCommenting((v) => !v)}
              className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-200"
            >
              <PenLine size={13} /> Moderation comment
            </button>
          </div>
          {commenting ? (
            <div className="mt-2">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={2}
                placeholder="Add a moderation note..."
                className="w-full rounded-lg border border-border px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          ) : (
            <p className="mt-1 text-sm italic text-gray-400">
              No item to display
            </p>
          )}

          {/* Actions */}
          <h3 className="mt-6 border-t border-divider pt-4 text-sm font-semibold text-gray-900">
            Actions
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
            <DetailButton
              title="Appeal"
              className="flex items-center gap-2 text-sm text-gray-700"
              content={
                <p className="text-sm text-gray-600">
                  No appeal has been submitted for {item.title}.
                </p>
              }
            >
              <Eye size={15} /> View appeal
            </DetailButton>
            <button
              type="button"
              onClick={() => setPendingAction("takedown")}
              className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900"
            >
              <Archive size={15} /> Takedown post
            </button>
            <DetailButton
              title="Warning to author"
              className="flex items-center gap-2 text-sm text-amber-600"
              content={
                <div className="space-y-3 text-sm text-gray-600">
                  <p>
                    Review the content and contact {item.author} through
                    Messages. Warning delivery is not connected to a
                    notification service.
                  </p>
                  <a href="/dashboard/messages" className="text-primary">
                    Open messages
                  </a>
                </div>
              }
            >
              <ShieldAlert size={15} /> Send warning
            </DetailButton>
            <button
              type="button"
              onClick={() => setPendingAction("delete")}
              className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700"
            >
              <Trash2 size={15} /> Delete permanently
            </button>
          </div>
        </div>
      </div>
      {pendingAction && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setPendingAction(null)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="content-action-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-gray-900 shadow-xl"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <Warning size={22} />
            </div>
            <h2 id="content-action-title" className="mt-4 text-lg font-semibold">
              {pendingAction === "delete" ? "Delete this content permanently?" : "Take down this post?"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              {pendingAction === "delete"
                ? "This permanently removes the content from the management list and cannot be undone. Confirm that you have reviewed the reports and moderation history."
                : "This will close the post and remove it from active content. The action should be used only after reviewing the reports and moderation history."}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setPendingAction(null)} className="rounded-lg border border-control px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  if (pendingAction === "delete") onDelete(item.id);
                  else onTakedown(item.id);
                  setPendingAction(null);
                }}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                {pendingAction === "delete" ? "Delete permanently" : "Confirm takedown"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
