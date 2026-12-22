"use client";

import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { DotsThreeVerticalIcon } from "@phosphor-icons/react/dist/ssr/DotsThreeVertical";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr/DownloadSimple";
import { EyeIcon } from "@phosphor-icons/react/dist/ssr/Eye";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import * as Dialog from "@radix-ui/react-dialog";
import * as Popover from "@radix-ui/react-popover";
import { useState, type ReactNode } from "react";

export const controlClass =
  "inline-flex min-h-9 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50";

export function Popup({
  trigger,
  children,
  label,
}: {
  trigger: ReactNode;
  children: ReactNode;
  label: string;
}) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label={label}
          align="end"
          sideOffset={6}
          collisionPadding={12}
          onClick={(event) => event.stopPropagation()}
          className="z-[100] w-64 max-w-[calc(100vw-24px)] rounded-xl border border-border bg-surface p-3 text-gray-900 shadow-lg focus:outline-none"
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export function Modal({
  title,
  open,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-black/40" />
        <Dialog.Content
          aria-describedby={undefined}
          onClick={(event) => event.stopPropagation()}
          className="fixed left-1/2 top-1/2 z-[111] max-h-[85vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-surface p-6 text-gray-900 shadow-xl"
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <Dialog.Title className="text-lg font-semibold">
              {title}
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close dialog"
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-50"
            >
              <XIcon size={18} />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function ChoiceDropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <Popup
      label={label}
      trigger={
        <button type="button" className={controlClass}>
          {value || label}
          <CaretDownIcon size={14} />
        </button>
      }
    >
      <label className="block text-xs font-medium text-gray-500">
        {label}
        <select
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-lg border border-control bg-surface p-2 text-sm text-gray-900"
        >
          <option value="">All</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="mt-3 text-sm text-primary"
        >
          Clear selection
        </button>
      )}
    </Popup>
  );
}

export function CountryMultiSelect({
  selected,
  options,
  onChange,
}: {
  selected: string[];
  options: string[];
  onChange: (countries: string[]) => void;
}) {
  const allSelected = selected.length === options.length;
  const label = selected.length === 0 || allSelected ? "All countries" : selected.length === 1 ? selected[0] : `${selected.length} countries`;
  return (
    <Popup label="Select countries" trigger={<button type="button" className={controlClass}>{label}<CaretDownIcon size={14} /></button>}>
      <div className="space-y-2">
        <p className="text-xs font-medium text-gray-500">Countries</p>
        <label className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-50"><input type="checkbox" checked={allSelected} onChange={(e) => onChange(e.target.checked ? options : [])} /> All countries</label>
        {options.map((country) => <label key={country} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-50"><input type="checkbox" checked={selected.includes(country)} onChange={(e) => onChange(e.target.checked ? [...selected, country] : selected.filter((item) => item !== country))} /> {country}</label>)}
        {selected.length > 0 && <button type="button" onClick={() => onChange([])} className="pt-1 text-sm text-primary">{allSelected ? "Reset countries" : "Clear selection"}</button>}
      </div>
    </Popup>
  );
}

export function FilterDropdown({
  fields,
}: {
  fields: {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
  }[];
}) {
  const count = fields.filter((f) => f.value).length;
  return (
    <Popup
      label="Filter records"
      trigger={
        <button type="button" className={controlClass}>
          Filter
          {count > 0 && (
            <span className="rounded-full bg-blue-50 px-1.5 text-xs text-primary">
              {count}
            </span>
          )}
          <CaretDownIcon size={14} />
        </button>
      }
    >
      <div className="space-y-3">
        {fields.map((field) => (
          <label
            key={field.label}
            className="block text-xs font-medium text-gray-500"
          >
            {field.label}
            <select
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-control bg-surface p-2 text-sm text-gray-900"
            >
              <option value="">All</option>
              {field.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <button
        type="button"
        onClick={() => fields.forEach((f) => f.onChange(""))}
        className="mt-4 text-sm text-primary"
      >
        Reset filters
      </button>
    </Popup>
  );
}

export function RecordActions({
  record,
  title,
  actions = [],
}: {
  record: object;
  title: string;
  actions?: { label: string; onSelect: () => void }[];
}) {
  const [open, setOpen] = useState(false);
  const useDirectActions = actions.length === 0;
  const actionButtonClass =
    "rounded-lg p-2 text-gray-500 hover:bg-gray-50 hover:text-gray-700";
  const directAction = (label: string, onSelect: () => void, Icon: typeof EyeIcon) => (
    <button
      key={label}
      type="button"
      aria-label={`${label} for ${title}`}
      title={label}
      onClick={onSelect}
      className={actionButtonClass}
    >
      <Icon size={16} />
    </button>
  );
  return (
    <>
      {useDirectActions ? (
        <div className="flex items-center gap-1">
          {directAction("View details", () => setOpen(true), EyeIcon)}
          <ExportButton
            rows={[record]}
            filename={title}
            aria-label={`Download record for ${title}`}
            className={actionButtonClass}
          >
            <DownloadSimpleIcon size={16} />
          </ExportButton>
        </div>
      ) : (
        <Popup
          label={`Actions for ${title}`}
          trigger={
            <button
              type="button"
              aria-label={`Actions for ${title}`}
              className={actionButtonClass}
            >
              <DotsThreeVerticalIcon size={16} />
            </button>
          }
        >
          <Popover.Close asChild>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-gray-50"
            >
              View details
            </button>
          </Popover.Close>
          <ExportButton
            rows={[record]}
            filename={title}
            className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-gray-50"
          >
            Download record
          </ExportButton>
          {actions.map((action) => (
            <Popover.Close asChild key={action.label}>
              <button
                type="button"
                onClick={action.onSelect}
                className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-gray-50"
              >
                {action.label}
              </button>
            </Popover.Close>
          ))}
        </Popup>
      )}
      <Modal title={title} open={open} onClose={() => setOpen(false)}>
        <dl className="divide-y divide-divider">
          {Object.entries(record)
            .filter(
              ([, value]) => value !== undefined && typeof value !== "object",
            )
            .map(([key, value]) => (
              <div
                key={key}
                className="grid grid-cols-[1fr_2fr] gap-4 py-3 text-sm"
              >
                <dt className="capitalize text-gray-500">
                  {key.replace(/([A-Z])/g, " $1")}
                </dt>
                <dd className="break-words">{String(value)}</dd>
              </div>
            ))}
        </dl>
      </Modal>
    </>
  );
}

export function exportCsv(rows: readonly object[], filename = "export") {
  const keys = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));
  const cell = (value: unknown) => {
    let text =
      value == null
        ? ""
        : typeof value === "object"
          ? JSON.stringify(value)
          : String(value);
    if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  };
  const csv = [
    keys.map(cell).join(","),
    ...rows.map((row) =>
      keys.map((key) => cell((row as Record<string, unknown>)[key])).join(","),
    ),
  ].join("\r\n");
  const url = URL.createObjectURL(
    new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.replace(/[^a-z0-9_-]/gi, "-") + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function useTableSelection(ids: string[]) {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const count = ids.filter((id) => selected.has(id)).length;
  return {
    selected,
    empty: ids.length === 0,
    all: ids.length > 0 && count === ids.length,
    mixed: count > 0 && count < ids.length,
    toggle: (id: string, checked: boolean) =>
      setSelected((previous) => {
        const next = new Set(previous);
        if (checked) next.add(id);
        else next.delete(id);
        return next;
      }),
    toggleAll: (checked: boolean) =>
      setSelected((previous) => {
        const next = new Set(previous);
        ids.forEach((id) => {
          if (checked) next.add(id);
          else next.delete(id);
        });
        return next;
      }),
    clear: () => setSelected(new Set()),
  };
}

export function SelectAll({
  selection,
  label,
}: {
  selection: ReturnType<typeof useTableSelection>;
  label: string;
}) {
  return (
    <input
      type="checkbox"
      aria-label={label}
      disabled={selection.empty}
      checked={selection.all}
      ref={(node) => {
        if (node) node.indeterminate = selection.mixed;
      }}
      onChange={(e) => selection.toggleAll(e.target.checked)}
      className="table-select-checkbox h-4 w-4 rounded border-control accent-primary"
    />
  );
}

export function DetailButton({
  title,
  children,
  content,
  className = controlClass,
}: {
  title: string;
  children: ReactNode;
  content: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <Modal title={title} open={open} onClose={() => setOpen(false)}>
        {content}
      </Modal>
    </>
  );
}

export function ReminderButton() {
  const [reminded, setReminded] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={reminded}
      onClick={() => setReminded((value) => !value)}
      className="shrink-0 whitespace-nowrap rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-medium text-primary hover:bg-blue-100"
    >
      {reminded ? "Reminder set" : "Remind me"}
    </button>
  );
}

export function ExportButton({
  rows,
  filename = "export",
  children = "Export",
  className = controlClass,
  "aria-label": ariaLabel,
}: {
  rows: readonly object[];
  filename?: string;
  children?: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<"csv" | "pdf">("csv");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function download() {
    setBusy(true);
    setError("");
    try {
      if (format === "csv") exportCsv(rows, filename);
      else {
        const { exportPdf } = await import("@/lib/export-pdf");
        await exportPdf(rows, filename);
      }
      setOpen(false);
    } catch {
      setError("The export could not be created. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button
        type="button"
        className={className}
        aria-label={ariaLabel}
        onClick={() => {
          setError("");
          setOpen(true);
        }}
      >
        {children}
      </button>
      <Modal
        title="Export records"
        open={open}
        onClose={() => {
          if (!busy) setOpen(false);
        }}
      >
        <p className="mb-4 text-sm text-gray-500">
          Export {rows.length} record{rows.length === 1 ? "" : "s"} from your
          current selection or filtered results.
        </p>
        <fieldset disabled={busy} className="space-y-3">
          <legend className="mb-2 text-sm font-medium">
            Choose a file format
          </legend>
          {(
            [
              ["csv", "CSV", "Spreadsheet data for Excel or other tools."],
              ["pdf", "PDF", "A formatted document for reading and sharing."],
            ] as const
          ).map(([value, label, description]) => (
            <label
              key={value}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${format === value ? "border-primary bg-blue-50" : "border-border"}`}
            >
              <input
                type="radio"
                name="export-format"
                value={value}
                checked={format === value}
                onChange={() => setFormat(value)}
                className="mt-1 accent-primary"
              />
              <span>
                <span className="block text-sm font-medium">{label}</span>
                <span className="mt-1 block text-xs text-gray-500">
                  {description}
                </span>
              </span>
            </label>
          ))}
        </fieldset>
        {error && (
          <p role="alert" className="mt-3 text-sm text-red-600">
            {error}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={busy}
            className={controlClass}
            onClick={() => setOpen(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy || rows.length === 0}
            onClick={download}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            {busy ? "Preparing…" : `Download ${format.toUpperCase()}`}
          </button>
        </div>
      </Modal>
    </>
  );
}

export function RowSelection({
  selection,
  id,
  label,
}: {
  selection: ReturnType<typeof useTableSelection>;
  id: string;
  label: string;
}) {
  return (
    <input
      type="checkbox"
      aria-label={label}
      checked={selection.selected.has(id)}
      onClick={(event) => event.stopPropagation()}
      onChange={(event) => selection.toggle(id, event.target.checked)}
      className="table-select-checkbox h-4 w-4 rounded border-control accent-primary"
    />
  );
}
