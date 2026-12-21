"use client";
import {
  FilterDropdown,
  RecordActions,
  SelectAll,
  ExportButton,
  useTableSelection,
  RowSelection,
} from "@/components/ui/Interactions";

import { useTheme, type Theme } from "@/components/theme/ThemeProvider";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { ArrowsClockwiseIcon as RefreshCw } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { CaretDownIcon as ChevronDown } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CheckIcon as Check } from "@phosphor-icons/react/dist/ssr/Check";
import { CloudArrowUpIcon as UploadCloud } from "@phosphor-icons/react/dist/ssr/CloudArrowUp";
import { EnvelopeIcon as Mail } from "@phosphor-icons/react/dist/ssr/Envelope";
import { EyeIcon as Eye } from "@phosphor-icons/react/dist/ssr/Eye";
import { EyeSlashIcon as EyeOff } from "@phosphor-icons/react/dist/ssr/EyeSlash";
import { GlobeIcon as Globe } from "@phosphor-icons/react/dist/ssr/Globe";
import { InfoIcon as Info } from "@phosphor-icons/react/dist/ssr/Info";
import { MagnifyingGlassIcon as Search } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { MonitorIcon as Monitor } from "@phosphor-icons/react/dist/ssr/Monitor";
import { MoonIcon as Moon } from "@phosphor-icons/react/dist/ssr/Moon";
import { PencilSimpleIcon as Pencil } from "@phosphor-icons/react/dist/ssr/PencilSimple";
import { ProhibitIcon as Ban } from "@phosphor-icons/react/dist/ssr/Prohibit";
import { SunIcon as Sun } from "@phosphor-icons/react/dist/ssr/Sun";
import { TrashIcon as Trash2 } from "@phosphor-icons/react/dist/ssr/Trash";
import { UploadSimpleIcon as Upload } from "@phosphor-icons/react/dist/ssr/UploadSimple";
import { XIcon as X } from "@phosphor-icons/react/dist/ssr/X";
import { useRef, useState } from "react";

const tabs = [
  "Profile",
  "General",
  "Role management",
  "Team",
  "Notifications",
  "Billings",
  "Security",
] as const;

const fieldInput =
  "w-full rounded-lg border border-border bg-surface shadow-xs px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary";

function FormRow({
  label,
  hint,
  info,
  children,
}: {
  label: string;
  hint?: string;
  info?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 border-b md:grid-cols-[240px_1fr] md:gap-8 border-divider py-5">
      <div>
        <div className="flex items-center gap-1 text-sm font-medium text-gray-700">
          {label}
          {info && <Info size={13} className="text-gray-400" />}
        </div>
        {hint && <p className="mt-0.5 text-xs text-gray-500">{hint}</p>}
      </div>
      <div className="min-w-0 max-w-lg">{children}</div>
    </div>
  );
}

function UploadDropzone({
  onSelect,
  inputId,
}: {
  onSelect: (url: string) => void;
  inputId: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className="flex w-full flex-col items-center rounded-xl border border-dashed border-control px-4 py-5 hover:border-gray-400"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-gray-500 shadow-sm">
          <UploadCloud size={16} />
        </span>
        <span className="mt-2 text-xs">
          <span className="font-semibold text-primary">Upload photo</span>{" "}
          <span className="text-gray-600">or drag and drop</span>
        </span>
        <span className="mt-0.5 text-xs text-gray-400">
          PNG, JPG or GIF (optional)
        </span>
      </button>
      <input
        ref={ref}
        id={inputId}
        type="file"
        accept="image/png,image/jpeg,image/gif"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            onSelect(URL.createObjectURL(e.target.files[0]));
          }
          e.target.value = "";
        }}
      />
    </>
  );
}

function SaveBar({ onSave, saved }: { onSave: () => void; saved: boolean }) {
  return (
    <div className="settings-savebar flex items-center justify-end gap-3 border-t border-border bg-surface py-4">
      {saved && (
        <span
          role="status"
          className="flex items-center gap-1 text-sm text-green-600"
        >
          <Check size={14} /> Saved
        </span>
      )}
      <button
        type="button"
        onClick={onSave}
        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        Save changes
      </button>
    </div>
  );
}

/* --------------------------------- Profile -------------------------------- */

function ProfileTab() {
  const [firstName, setFirstName] = useState("Samuel");
  const [lastName, setLastName] = useState("Oluwasegun");
  const [email, setEmail] = useState("samuel.oluwasegun@gclout.com");
  const [photo, setPhoto] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  return (
    <div>
      <h2 className="text-base font-semibold text-gray-900">Personal info</h2>
      <p className="mt-0.5 text-sm text-gray-500">
        Update your photo and personal details here.
      </p>

      <div className="mt-4">
        <FormRow label="Name">
          <div className="grid grid-cols-2 gap-4">
            <input
              aria-label="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={fieldInput}
            />
            <input
              aria-label="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={fieldInput}
            />
          </div>
        </FormRow>

        <FormRow label="Email address">
          <div className="relative">
            <Mail
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              aria-label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={cn(fieldInput, "pl-9")}
            />
          </div>
        </FormRow>

        <FormRow
          label="Your photo"
          hint="This will be displayed on your profile."
        >
          <div className="flex items-start gap-4">
            {photo ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={photo}
                alt="Profile"
                className="h-14 w-14 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-primary">
                {firstName[0] ?? "J"}
                {lastName[0] ?? "A"}
              </span>
            )}
            <div className="flex-1">
              <UploadDropzone inputId="profile-photo" onSelect={setPhoto} />
            </div>
          </div>
        </FormRow>

        <FormRow label="Role">
          <input
            aria-label="Role"
            value="Super admin"
            disabled
            className={cn(fieldInput, "bg-gray-50 text-gray-500")}
          />
        </FormRow>

        <SaveBar
          saved={saved}
          onSave={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
          }}
        />
      </div>
    </div>
  );
}

/* --------------------------------- General -------------------------------- */

const socialPrefixes = [
  { prefix: "http://", value: "www.gclout.com" },
  { prefix: "x.com/", value: "gclout" },
  { prefix: "facebook.com/", value: "gclout" },
  { prefix: "linkedin.com/company/", value: "gclout" },
];

function GeneralTab() {
  const [platformName, setPlatformName] = useState("Governance Clout");
  const [language, setLanguage] = useState("English (UK)");
  const [logo, setLogo] = useState<string | null>(null);
  const [country, setCountry] = useState("Nigeria");
  const [timezone, setTimezone] = useState(
    "Pacific Standard Time (PST) UTC-08:00",
  );
  const [brandReports, setBrandReports] = useState(false);
  const [brandEmails, setBrandEmails] = useState(true);
  const [socials, setSocials] = useState(socialPrefixes.map((s) => s.value));
  const [saved, setSaved] = useState(false);
  const { theme, setTheme } = useTheme();

  const selectWrap = "relative";
  const selectInput = cn(fieldInput, "appearance-none pl-9 pr-9");

  const themeIconClass =
    "absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-400";
  const resolvedThemeIcon =
    theme === "dark" ? (
      <Moon size={14} className={themeIconClass} />
    ) : theme === "light" ? (
      <Sun size={14} className={themeIconClass} />
    ) : (
      <Monitor size={14} className={themeIconClass} />
    );

  return (
    <div>
      <h2 className="text-base font-semibold text-gray-900">
        General settings
      </h2>
      <p className="mt-0.5 text-sm text-gray-500">
        Update essential information related to Gclout
      </p>

      <div className="mt-4">
        <FormRow label="Appearance" hint="Choose how Gclout looks to you.">
          <div className={selectWrap}>
            {resolvedThemeIcon}
            <select
              aria-label="Appearance"
              value={theme}
              onChange={(e) => setTheme(e.target.value as Theme)}
              className={selectInput}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </FormRow>

        <FormRow label="Platform name">
          <input
            aria-label="Platform name"
            value={platformName}
            onChange={(e) => setPlatformName(e.target.value)}
            className={fieldInput}
          />
        </FormRow>

        <FormRow label="Default language">
          <div className={selectWrap}>
            <Globe
              size={14}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-400"
            />
            <select
              aria-label="Default language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className={selectInput}
            >
              <option>English (UK)</option>
              <option>English (US)</option>
              <option>Français</option>
              <option>Hausa</option>
              <option>Yoruba</option>
              <option>Igbo</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </FormRow>

        <FormRow
          label="Company logo"
          info
          hint="Update your company logo and then choose where you want it to display"
        >
          <div className="flex items-start gap-4">
            {logo ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={logo}
                alt="Company logo"
                className="h-12 w-12 rounded-xl object-cover"
              />
            ) : (
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface">
                <Logo className="h-8 w-8" />
              </span>
            )}
            <div className="flex-1">
              <UploadDropzone inputId="company-logo" onSelect={setLogo} />
            </div>
          </div>
        </FormRow>

        <FormRow label="Country">
          <div className={selectWrap}>
            <span
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-sm"
              aria-hidden
            >
              🇳🇬
            </span>
            <select
              aria-label="Country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className={selectInput}
            >
              <option>Nigeria</option>
              <option>Ghana</option>
              <option>Kenya</option>
              <option>South Africa</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </FormRow>

        <FormRow label="Timezone" info>
          <div className={selectWrap}>
            <Globe
              size={14}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-400"
            />
            <select
              aria-label="Timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className={selectInput}
            >
              <option>Pacific Standard Time (PST) UTC-08:00</option>
              <option>West Africa Time (WAT) UTC+01:00</option>
              <option>Greenwich Mean Time (GMT) UTC+00:00</option>
              <option>Eastern Time (ET) UTC-05:00</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </FormRow>

        <FormRow label="Branding" hint="Add your logo to reports and emails.">
          <div className="space-y-3">
            <label className="flex items-start gap-2.5">
              <input
                type="checkbox"
                checked={brandReports}
                onChange={(e) => setBrandReports(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-control text-primary focus:ring-primary"
              />
              <span>
                <span className="block text-sm font-medium text-gray-800">
                  Reports
                </span>
                <span className="block text-sm text-gray-500">
                  Include my logo in summary reports.
                </span>
              </span>
            </label>
            <label className="flex items-start gap-2.5">
              <input
                type="checkbox"
                checked={brandEmails}
                onChange={(e) => setBrandEmails(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-control text-primary focus:ring-primary"
              />
              <span>
                <span className="block text-sm font-medium text-gray-800">
                  Emails
                </span>
                <span className="block text-sm text-gray-500">
                  Include my logo in customer emails.
                </span>
              </span>
            </label>
          </div>
        </FormRow>

        <FormRow label="Social profiles">
          <div className="space-y-3">
            {socialPrefixes.map((s, i) => (
              <div
                key={s.prefix}
                className="flex overflow-hidden rounded-lg border border-control focus-within:ring-2 focus-within:ring-primary"
              >
                <span className="flex items-center border-r border-border bg-gray-50 px-3 text-sm text-gray-500">
                  {s.prefix}
                </span>
                <input
                  aria-label={`${s.prefix} handle`}
                  value={socials[i]}
                  onChange={(e) =>
                    setSocials((prev) =>
                      prev.map((v, j) => (j === i ? e.target.value : v)),
                    )
                  }
                  className="w-full px-3 py-2 text-sm text-gray-900 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </FormRow>

        <SaveBar
          saved={saved}
          onSave={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
          }}
        />
      </div>
    </div>
  );
}

/* ----------------------------- Role management ----------------------------- */

interface Role {
  name: string;
  viewUsers: boolean;
  editUsers: boolean;
  moderateContent: boolean;
}

const initialRoles: Role[] = [
  {
    name: "General user",
    viewUsers: true,
    editUsers: false,
    moderateContent: true,
  },
  { name: "Page", viewUsers: true, editUsers: false, moderateContent: true },
  {
    name: "Party Member",
    viewUsers: true,
    editUsers: false,
    moderateContent: true,
  },
  {
    name: "Elected Representative",
    viewUsers: true,
    editUsers: false,
    moderateContent: true,
  },
  {
    name: "Candidate",
    viewUsers: true,
    editUsers: false,
    moderateContent: false,
  },
  {
    name: "Election Observer",
    viewUsers: true,
    editUsers: false,
    moderateContent: false,
  },
];

function CreateRoleModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (role: Role) => void;
}) {
  const [name, setName] = useState("");
  const [viewUsers, setViewUsers] = useState(true);
  const [editUsers, setEditUsers] = useState(false);
  const [moderateContent, setModerateContent] = useState(false);

  const permissions = [
    { label: "View users", value: viewUsers, set: setViewUsers },
    { label: "Edit users", value: editUsers, set: setEditUsers },
    {
      label: "Moderate content",
      value: moderateContent,
      set: setModerateContent,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-2xl bg-surface p-5 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">
            Create new role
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
        <div className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="role-name"
              className="mb-1.5 block text-sm text-gray-700"
            >
              Role name
            </label>
            <input
              id="role-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Regional Moderator"
              autoFocus
              className={fieldInput}
            />
          </div>
          <div className="space-y-2.5">
            {permissions.map((p) => (
              <label key={p.label} className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={p.value}
                  onChange={(e) => p.set(e.target.checked)}
                  className="h-4 w-4 rounded border-control text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-800">{p.label}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-control px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!name.trim()}
            onClick={() =>
              onCreate({
                name: name.trim(),
                viewUsers,
                editUsers,
                moderateContent,
              })
            }
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium text-white",
              name.trim()
                ? "bg-primary hover:bg-blue-700"
                : "bg-blue-300 cursor-not-allowed",
            )}
          >
            Create role
          </button>
        </div>
      </div>
    </div>
  );
}

function RoleManagementTab() {
  const [roles, setRoles] = useState(initialRoles);
  const [creating, setCreating] = useState(false);

  function setPermission(
    name: string,
    key: keyof Omit<Role, "name">,
    value: boolean,
  ) {
    setRoles((prev) =>
      prev.map((r) => (r.name === name ? { ...r, [key]: value } : r)),
    );
  }

  const selection = useTableSelection(roles.map((r) => r.name));
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">Roles list</h2>
          <p className="mt-0.5 text-sm text-gray-500">
            Each role defines what actions a user can perform across the
            platform.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreating(true)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Create new role
        </button>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[640px]">
          <thead className="border-b border-divider bg-gray-50/50">
            <tr>
              <th scope="col" className="selection-cell w-10 px-4 py-3">
                <SelectAll selection={selection} label="Select all records" />
              </th>
              {[
                "Role Name",
                "View users",
                "Edit users",
                "Moderate content",
                "",
              ].map((h, i) => (
                <th
                  key={i}
                  className="px-5 py-3 text-left text-xs font-medium text-gray-500"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-divider">
            {roles.map((r) => (
              <tr key={r.name} className="hover:bg-gray-50/50">
                <td className="selection-cell w-10 px-4 py-3">
                  <RowSelection
                    selection={selection}
                    id={r.name}
                    label={"Select " + r.name}
                  />
                </td>
                <td className="px-5 py-4 text-sm font-medium text-gray-900">
                  {r.name}
                </td>
                {(["viewUsers", "editUsers", "moderateContent"] as const).map(
                  (key) => (
                    <td key={key} className="px-5 py-4">
                      <input
                        type="checkbox"
                        aria-label={`${key === "viewUsers" ? "View users" : key === "editUsers" ? "Edit users" : "Moderate content"} for ${r.name}`}
                        checked={r[key]}
                        onChange={(e) =>
                          setPermission(r.name, key, e.target.checked)
                        }
                        className="h-4 w-4 rounded border-control text-primary focus:ring-primary"
                      />
                    </td>
                  ),
                )}
                <td className="px-5 py-4 text-right">
                  <RecordActions record={r} title={r.name} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="border-t border-divider px-5 py-3 text-xs text-gray-500">
          {roles.length} roles · Edit permissions directly in the table
        </div>
      </div>

      {creating && (
        <CreateRoleModal
          onClose={() => setCreating(false)}
          onCreate={(role) => {
            setRoles((prev) => [...prev, role]);
            setCreating(false);
          }}
        />
      )}
    </div>
  );
}

/* ---------------------------------- Team ----------------------------------- */

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  status: "Active" | "Offline";
  role: string;
  addedOn: string;
  lastActive: string;
}

const memberColors = [
  "bg-rose-100 text-rose-700",
  "bg-blue-100 text-blue-700",
  "bg-purple-100 text-purple-700",
  "bg-teal-100 text-teal-700",
  "bg-amber-100 text-amber-700",
];

function memberInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function MemberModal({
  member,
  onClose,
  onSave,
}: {
  member: TeamMember | null;
  onClose: () => void;
  onSave: (member: TeamMember) => void;
}) {
  const [name, setName] = useState(member?.name ?? "");
  const [email, setEmail] = useState(member?.email ?? "");
  const [role, setRole] = useState(member?.role ?? "Sub admin");

  const canSave = name.trim().length > 0 && email.trim().length > 0;
  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-2xl bg-surface p-5 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">
            {member ? "Edit team member" : "Add team member"}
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
        <div className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="member-name"
              className="mb-1.5 block text-sm text-gray-700"
            >
              Name
            </label>
            <input
              id="member-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              autoFocus
              className={fieldInput}
            />
          </div>
          <div>
            <label
              htmlFor="member-email"
              className="mb-1.5 block text-sm text-gray-700"
            >
              Email
            </label>
            <input
              id="member-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className={fieldInput}
            />
          </div>
          <div>
            <label
              htmlFor="member-role"
              className="mb-1.5 block text-sm text-gray-700"
            >
              Role
            </label>
            <div className="relative">
              <select
                id="member-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className={cn(fieldInput, "appearance-none pr-9")}
              >
                <option>Sub admin</option>
                <option>Super admin</option>
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-control px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canSave}
            onClick={() =>
              onSave({
                id: member?.id ?? `tm-${Date.now()}`,
                name: name.trim(),
                email: email.trim(),
                status: member?.status ?? "Active",
                role,
                addedOn: member?.addedOn ?? today,
                lastActive: member?.lastActive ?? today,
              })
            }
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium text-white",
              canSave
                ? "bg-primary hover:bg-blue-700"
                : "bg-blue-300 cursor-not-allowed",
            )}
          >
            {member ? "Save changes" : "Add member"}
          </button>
        </div>
      </div>
    </div>
  );
}

function TeamTab({
  members,
  setMembers,
}: {
  members: TeamMember[];
  setMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
}) {
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [adding, setAdding] = useState(false);

  const selection = useTableSelection(members.map((m) => m.id));
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Team members
          </h2>
          <p className="mt-0.5 text-sm text-gray-500">
            Manage your team members and their account permissions here.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add team member
        </button>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[640px]">
          <thead className="border-b border-divider bg-gray-50/50">
            <tr>
              <th className="selection-cell w-10 px-4 py-3">
                <SelectAll
                  label="Select all team members"
                  selection={selection}
                />
              </th>
              {["Name", "Status", "Role", "Added on", "Last active", ""].map(
                (h, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-divider">
            {members.map((m, i) => (
              <tr key={m.id} className="hover:bg-gray-50/50">
                <td className="selection-cell px-4 py-4">
                  <input
                    type="checkbox"
                    aria-label={`Select ${m.name}`}
                    checked={selection.selected.has(m.id)}
                    onChange={(e) => selection.toggle(m.id, e.target.checked)}
                    className="table-select-checkbox h-4 w-4 rounded border-control text-primary focus:ring-primary"
                  />
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                        memberColors[i % memberColors.length],
                      )}
                    >
                      {memberInitials(m.name)}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-gray-900">
                        {m.name}
                      </span>
                      <span className="block text-xs text-gray-500">
                        {m.email}
                      </span>
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={cn(
                      "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
                      m.status === "Active"
                        ? "bg-green-50 text-green-600 border border-green-200"
                        : "bg-gray-100 text-gray-600 border border-border",
                    )}
                  >
                    {m.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-gray-600">{m.role}</td>
                <td className="px-4 py-4 text-sm text-gray-600">{m.addedOn}</td>
                <td className="px-4 py-4 text-sm text-gray-600">
                  {m.lastActive}
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3 text-gray-400">
                    <button
                      type="button"
                      aria-label={`Delete ${m.name}`}
                      onClick={() =>
                        setMembers((prev) => prev.filter((x) => x.id !== m.id))
                      }
                      className="hover:text-red-600"
                    >
                      <Trash2 size={15} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Edit ${m.name}`}
                      onClick={() => setEditing(m)}
                      className="hover:text-gray-600"
                    >
                      <Pencil size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(adding || editing) && (
        <MemberModal
          member={editing}
          onClose={() => {
            setAdding(false);
            setEditing(null);
          }}
          onSave={(member) => {
            setMembers((prev) =>
              editing
                ? prev.map((m) => (m.id === member.id ? member : m))
                : [...prev, member],
            );
            setAdding(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}

/* --------------------------------- Billings -------------------------------- */

type BillingReview = "Approved" | "Pending" | "Rejected";
type BillingPayment = "Paid" | "Refunded" | "Dispute";

interface BillingRow {
  id: string;
  payer: string;
  type: string;
  amount: string;
  review: BillingReview;
  payment: BillingPayment;
  date: string;
}

const billingRows: BillingRow[] = [
  {
    id: "BLO-9201",
    payer: "Samuel Oluwasegun",
    type: "Candidate Application",
    amount: "₦10,000",
    review: "Rejected",
    payment: "Refunded",
    date: "Dec 1, 2025",
  },
  {
    id: "GCL-TXN-2961",
    payer: "Progress Coalition",
    type: "Advertisement",
    amount: "₦30,000",
    review: "Pending",
    payment: "Paid",
    date: "Nov 1, 2025",
  },
  {
    id: "GCL-TXN-2831",
    payer: "Alex Okafor",
    type: "Advertisement",
    amount: "₦25,000",
    review: "Pending",
    payment: "Paid",
    date: "Oct 1, 2025",
  },
  {
    id: "GCL-TXN-2709",
    payer: "Better Nigeria Party",
    type: "Advertisement",
    amount: "₦50,000",
    review: "Approved",
    payment: "Dispute",
    date: "Sep 1, 2025",
  },
  {
    id: "GCL-TXN-2610",
    payer: "United Future Alliance",
    type: "Candidate Application",
    amount: "₦10,000",
    review: "Approved",
    payment: "Paid",
    date: "Aug 1, 2025",
  },
  {
    id: "GCL-TXN-2512",
    payer: "Adebanke Group",
    type: "Candidate Application",
    amount: "₦10,000",
    review: "Approved",
    payment: "Paid",
    date: "Jul 1, 2025",
  },
];

const reviewPillStyles: Record<BillingReview, string> = {
  Approved: "bg-green-50 text-green-600 border border-green-200",
  Pending: "bg-amber-50 text-amber-600 border border-amber-200",
  Rejected: "bg-red-50 text-red-500 border border-red-200",
};

function PaymentPill({ status }: { status: BillingPayment }) {
  const styles: Record<BillingPayment, string> = {
    Paid: "bg-green-50 text-green-600 border border-green-200",
    Refunded: "bg-gray-100 text-gray-600 border border-border",
    Dispute: "bg-red-50 text-red-500 border border-red-200",
  };
  const icons: Record<BillingPayment, React.ReactNode> = {
    Paid: <Check size={11} />,
    Refunded: <RefreshCw size={11} />,
    Dispute: <Ban size={11} />,
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[status],
      )}
    >
      {icons[status]}
      {status}
    </span>
  );
}

function BillingsSettingsTab() {
  const [query, setQuery] = useState("");
  const [reviewFilter, setReviewFilter] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("");

  const q = query.trim().toLowerCase();
  const searched = q
    ? billingRows.filter((r) =>
        [r.id, r.payer, r.type, r.amount, r.review, r.payment, r.date].some(
          (f) => f.toLowerCase().includes(q),
        ),
      )
    : billingRows;
  const rows = searched.filter(
    (r) =>
      (!reviewFilter || r.review === reviewFilter) &&
      (!paymentFilter || r.payment === paymentFilter),
  );

  const selection = useTableSelection(rows.map((r) => r.id));
  return (
    <div className="bg-surface">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Billing management
          </h2>
          <p className="mt-0.5 text-sm text-gray-500">
            Manage the billing and payment details of this user
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search"
              className="w-56 rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <FilterDropdown
            fields={[
              {
                label: "Review status",
                value: reviewFilter,
                options: ["Approved", "Pending", "Rejected"],
                onChange: setReviewFilter,
              },
              {
                label: "Payment status",
                value: paymentFilter,
                options: Array.from(new Set(billingRows.map((r) => r.payment))),
                onChange: setPaymentFilter,
              },
            ]}
          />
          <ExportButton
            rows={rows.filter(
              (r) =>
                !rows.some((row) => selection.selected.has(row.id)) ||
                selection.selected.has(r.id),
            )}
            filename={"billing-records"}
            className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            <Upload size={14} className="text-gray-500" />
            Export all
          </ExportButton>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[880px]">
          <thead className="border-y border-divider bg-gray-50/50">
            <tr>
              <th className="selection-cell w-10 px-4 py-3">
                <SelectAll
                  label="Select all billing rows"
                  selection={selection}
                />
              </th>
              {[
                "ID",
                "Payer Name",
                "Type",
                "Amount",
                "Review Status",
                "Status",
                "Date",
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
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50/50">
                <td className="selection-cell px-4 py-4">
                  <input
                    type="checkbox"
                    aria-label={`Select ${r.id}`}
                    checked={selection.selected.has(r.id)}
                    onChange={(e) => selection.toggle(r.id, e.target.checked)}
                    className="table-select-checkbox h-4 w-4 rounded border-control text-primary focus:ring-primary"
                  />
                </td>
                <td className="px-4 py-4 text-sm font-medium text-gray-900">
                  {r.id}
                </td>
                <td className="px-4 py-4 text-sm text-gray-600">{r.payer}</td>
                <td className="px-4 py-4 text-sm text-gray-600">{r.type}</td>
                <td className="px-4 py-4 text-sm text-gray-600">{r.amount}</td>
                <td className="px-4 py-4">
                  <span
                    className={cn(
                      "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
                      reviewPillStyles[r.review],
                    )}
                  >
                    {r.review}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <PaymentPill status={r.payment} />
                </td>
                <td className="px-4 py-4 text-sm text-gray-600">{r.date}</td>
                <td className="px-4 py-4">
                  <RecordActions record={r} title={r.id} />
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-4 py-10 text-center text-sm text-gray-500"
                >
                  No billing records match &ldquo;{query}&rdquo;
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------- Security & Notifications ------------------------ */
/* Notifications remains a stand-in until its Figma screen arrives.           */

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition-colors",
        checked ? "bg-primary" : "bg-gray-200",
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-150 ease-out",
          checked ? "translate-x-5" : "translate-x-0",
        )}
      />
    </button>
  );
}

function PasswordField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-gray-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(fieldInput, "pr-10")}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={
            show ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`
          }
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          {show ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
    </div>
  );
}

const loginSessions = [
  {
    id: "s1",
    device: "2018 Macbook Pro 15-inch",
    meta: "Lagos, Nigeria • 22 Jan at 10:40am",
    activeNow: true,
  },
  {
    id: "s2",
    device: "2018 Macbook Pro 15-inch",
    meta: "Lagos, Nigeria • 22 Jan at 10:40am",
    activeNow: false,
  },
];

function SecurityTab() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saved, setSaved] = useState(false);

  const canSave = current.length > 0 && next.length > 8 && next === confirm;

  return (
    <div>
      <h2 className="text-base font-semibold text-gray-900">Password</h2>
      <p className="mt-0.5 text-sm text-gray-500">
        Please enter your current password to change your password.
      </p>

      <div className="mt-4">
        <div className="grid grid-cols-1 gap-3 border-b md:grid-cols-[240px_1fr] md:gap-8 border-divider py-5">
          <span className="text-sm font-medium text-gray-700">
            Current password
          </span>
          <div className="max-w-sm">
            <PasswordField
              id="current-password"
              label="Current password"
              value={current}
              onChange={setCurrent}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 border-b md:grid-cols-[240px_1fr] md:gap-8 border-divider py-5">
          <span className="text-sm font-medium text-gray-700">
            New password
          </span>
          <div className="max-w-sm">
            <PasswordField
              id="new-password"
              label="New password"
              value={next}
              onChange={setNext}
            />
            <p className="mt-1.5 text-xs text-gray-500">
              Your new password must be more than 8 characters.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 border-b md:grid-cols-[240px_1fr] md:gap-8 border-divider py-5">
          <span className="text-sm font-medium text-gray-700">
            Confirm new password
          </span>
          <div className="max-w-sm">
            <PasswordField
              id="confirm-password"
              label="Confirm new password"
              value={confirm}
              onChange={setConfirm}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 py-5">
          {saved && (
            <span
              role="status"
              className="flex items-center gap-1 text-sm text-green-600"
            >
              <Check size={14} /> Password updated
            </span>
          )}
          <button
            type="button"
            disabled={!canSave}
            onClick={() => {
              if (!canSave) return;
              setCurrent("");
              setNext("");
              setConfirm("");
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium text-white",
              canSave
                ? "bg-primary hover:bg-blue-700"
                : "bg-blue-300 cursor-not-allowed",
            )}
          >
            Save changes
          </button>
        </div>
      </div>

      <div className="mt-4">
        <h2 className="text-base font-semibold text-gray-900">
          Where you&apos;re logged in
        </h2>
        <p className="mt-0.5 text-sm text-gray-500">
          We&apos;ll alert you via{" "}
          <span className="font-semibold text-gray-700">
            samuel.oluwasegun@gclout.com
          </span>{" "}
          if there is any unusual activity on your account.
        </p>

        <div className="mt-4 divide-y divide-divider">
          {loginSessions.map((s) => (
            <div key={s.id} className="flex items-start gap-3 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-gray-500">
                <Monitor size={16} />
              </span>
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  {s.device}
                  {s.activeNow && (
                    <span className="flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                      Active now
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-sm text-gray-500">{s.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const notificationDefaults = [
  {
    id: "email",
    label: "Email notifications",
    description: "Receive account activity summaries by email.",
    on: true,
  },
  {
    id: "push",
    label: "Push notifications",
    description: "Get real-time alerts in your browser.",
    on: true,
  },
  {
    id: "weekly",
    label: "Weekly report digest",
    description: "A summary of platform analytics every Monday.",
    on: true,
  },
  {
    id: "security",
    label: "Security alerts",
    description: "Sign-in attempts and account changes. Recommended.",
    on: true,
  },
  {
    id: "product",
    label: "Product updates",
    description: "News about new admin features and improvements.",
    on: false,
  },
];

function NotificationsTab() {
  const [prefs, setPrefs] = useState(notificationDefaults);

  return (
    <div className="max-w-3xl">
      <h2 className="text-base font-semibold text-gray-900">
        Notification preferences
      </h2>
      <p className="mt-0.5 text-sm text-gray-500">
        Choose what you want to be notified about.
      </p>
      <div className="mt-2 divide-y divide-divider">
        {prefs.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between gap-6 py-4"
          >
            <div>
              <div className="text-sm font-medium text-gray-900">{p.label}</div>
              <div className="mt-0.5 text-sm text-gray-500">
                {p.description}
              </div>
            </div>
            <Toggle
              checked={p.on}
              onChange={(v) =>
                setPrefs((prev) =>
                  prev.map((x) => (x.id === p.id ? { ...x, on: v } : x)),
                )
              }
              label={p.label}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------- Page ----------------------------------- */

const initialTeam: TeamMember[] = [
  {
    id: "tm-1",
    name: "Olivia Rhye",
    email: "olivia@example.com",
    status: "Active",
    role: "Sub admin",
    addedOn: "Dec 1, 2024",
    lastActive: "Dec 1, 2024",
  },
  {
    id: "tm-2",
    name: "Phoenix Baker",
    email: "phoenix@example.com",
    status: "Active",
    role: "Super admin",
    addedOn: "Nov 1, 2025",
    lastActive: "Nov 1, 2025",
  },
  {
    id: "tm-3",
    name: "Lana Steiner",
    email: "lana@example.com",
    status: "Active",
    role: "Sub admin",
    addedOn: "Oct 1, 2025",
    lastActive: "Oct 1, 2025",
  },
  {
    id: "tm-4",
    name: "Demi Wilkinson",
    email: "demi@example.com",
    status: "Offline",
    role: "Sub admin",
    addedOn: "Jul 1, 2025",
    lastActive: "Jul 1, 2025",
  },
  {
    id: "tm-5",
    name: "Candice Wu",
    email: "candice@example.com",
    status: "Offline",
    role: "Sub admin",
    addedOn: "Jun 1, 2025",
    lastActive: "Jun 1, 2025",
  },
];

export default function SettingsPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Profile");
  const [team, setTeam] = useState(initialTeam);
  const [visited, setVisited] = useState<Set<(typeof tabs)[number]>>(
    () => new Set(["Profile"]),
  );
  function selectTab(next: (typeof tabs)[number]) {
    setTab(next);
    setVisited((previous) =>
      previous.has(next) ? previous : new Set([...previous, next]),
    );
  }
  const panels = {
    Profile: <ProfileTab />,
    General: <GeneralTab />,
    "Role management": <RoleManagementTab />,
    Team: <TeamTab members={team} setMembers={setTeam} />,
    Notifications: <NotificationsTab />,
    Billings: <BillingsSettingsTab />,
    Security: <SecurityTab />,
  };

  return (
    <main className="settings-page mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account, workspace and preferences.
        </p>
      </div>
      {/* Identity */}
      <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5 shadow-xs">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-lg font-semibold text-primary">
          JA
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-gray-900">
              Samuel Oluwasegun
            </h2>
            <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-gray-600">
              Super admin
            </span>
          </div>
          <p className="text-sm text-gray-500">samuel.oluwasegun@gclout.com</p>
        </div>
      </div>

      {/* Tabs and panels share one continuous settings surface. */}
      <div className="mt-6 rounded-xl border border-border bg-surface shadow-xs">
        <div
          role="tablist"
          aria-label="Settings sections"
          className="settings-tabs flex gap-1 overflow-x-auto rounded-t-xl border-b border-border bg-gray-50/50 p-2 sm:px-4"
        >
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`settings-tab-${tabs.indexOf(t)}`}
              aria-controls={`settings-panel-${tabs.indexOf(t)}`}
              aria-selected={tab === t}
              tabIndex={tab === t ? 0 : -1}
              onClick={() => selectTab(t)}
              onKeyDown={(event) => {
                const index = tabs.indexOf(t);
                const target =
                  event.key === "ArrowRight"
                    ? (index + 1) % tabs.length
                    : event.key === "ArrowLeft"
                      ? (index + tabs.length - 1) % tabs.length
                      : event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? tabs.length - 1
                          : -1;
                if (target < 0) return;
                event.preventDefault();
                selectTab(tabs[target]);
                document.getElementById(`settings-tab-${target}`)?.focus();
              }}
              className={cn(
                "flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm transition-colors duration-100",
                tab === t
                  ? "bg-blue-50 font-semibold text-primary"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              {t}
              {t === "Team" && (
                <span className="rounded-full bg-gray-100 px-1.5 text-xs text-gray-600">
                  {team.length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div>
          {tabs.map(
            (name, index) =>
              visited.has(name) && (
                <section
                  key={name}
                  id={`settings-panel-${index}`}
                  role="tabpanel"
                  aria-labelledby={`settings-tab-${index}`}
                  hidden={tab !== name}
                  tabIndex={0}
                  className="settings-panel rounded-b-xl p-4 sm:p-6"
                >
                  {panels[name]}
                </section>
              ),
          )}
        </div>
      </div>
    </main>
  );
}
