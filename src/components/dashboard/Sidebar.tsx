"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretRightIcon as ChevronRight } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { CaretDownIcon as ChevronDown } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { SidebarSimpleIcon as PanelLeftClose } from "@phosphor-icons/react/dist/ssr/SidebarSimple";
import { SidebarSimpleIcon as PanelLeftOpen } from "@phosphor-icons/react/dist/ssr/SidebarSimple";
import { XIcon as X } from "@phosphor-icons/react/dist/ssr/X";
import {
  HomeIcon,
  UsersIcon,
  MessagesIcon,
  ContentIcon,
  ReportIcon,
  SettingsIcon,
  HelpIcon,
} from "@/components/icons/nav-icons";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { useMobileNav } from "@/components/dashboard/MobileNav";
import { initials } from "@/lib/admin-profile";
import type { AuthUser } from "@/lib/auth/contract";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: HomeIcon },
  {
    label: "Users",
    href: "/dashboard/users",
    icon: UsersIcon,
    subItems: [
      { label: "All users", href: "/dashboard/users" },
      { label: "Role change requests", href: "/dashboard/users/role-requests" },
      { label: "Election observers", href: "/dashboard/users/observers" },
    ],
  },
  { label: "Messages", href: "/dashboard/messages", icon: MessagesIcon },
  {
    label: "Content",
    href: "/dashboard/content",
    icon: ContentIcon,
    subItems: [
      { label: "Your Posts", href: "/dashboard/content/your-posts" },
    ],
  },
  { label: "Report", href: "/dashboard/report", icon: ReportIcon },
  { label: "Settings", href: "/dashboard/settings", icon: SettingsIcon },
  { label: "Help", href: "/dashboard/help", icon: HelpIcon },
];

const STORAGE_KEY = "gclout-sidebar-collapsed";

export function Sidebar({ user }: { user: AuthUser }) {
  const pathname = usePathname();
  const [savedCollapsed, setCollapsed] = useState(false);
  const { open: mobileOpen, setOpen: setMobileOpen } = useMobileNav();
  // The phone drawer always shows full labels; the collapsed (icon-only)
  // mode only applies to the desktop sidebar.
  const collapsed = savedCollapsed && !mobileOpen;

  // Restore the collapsed preference so the toggle survives refreshes.
  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "1") setCollapsed(true);
    } catch {
      /* localStorage unavailable — fall back to expanded */
    }
  }, []);

  function toggle() {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  return (
    <>
      {/* Dimmed backdrop behind the phone drawer; tapping it closes the menu. */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 md:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />
      <aside
        id="dashboard-sidebar"
        data-collapsed={collapsed ? "true" : "false"}
        style={{ backgroundColor: "var(--background)" }}
        className={cn(
          // Phones: off-screen drawer that slides in from the left.
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col overflow-y-auto border-r border-border bg-surface transition-transform duration-200",
          mobileOpen ? "translate-x-0 shadow-xl" : "-translate-x-full",
          // Tablet and up: always-visible column, collapsible to icons.
          "md:fixed md:inset-y-0 md:left-0 md:z-40 md:min-h-0 md:shrink-0 md:translate-x-0 md:overflow-y-auto md:shadow-none md:transition-none",
          collapsed ? "md:w-16" : "md:w-56"
        )}
      >
        {/* Header: logo + collapse toggle */}
        <div
          className={cn(
            "py-4",
            collapsed
              ? "flex flex-col items-center gap-3 px-2"
              : "flex items-center gap-2 px-4"
          )}
        >
          <Logo className="h-9 w-9 shrink-0" />
          {!collapsed && (
            <div className="flex-1 leading-tight">
              <div className="text-sm font-semibold text-gray-900">Gclout</div>
              <div className="text-xs text-gray-500">Admin</div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="text-gray-400 hover:text-gray-600 md:hidden"
          >
            <X size={20} />
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className="hidden text-gray-400 hover:text-gray-600 md:block"
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-2 py-2">
          {navItems.map(({ label, href, icon: Icon, subItems }) => {
            const sectionOpen =
              !collapsed &&
              !!subItems?.length &&
              (pathname === href || pathname.startsWith(href + "/"));
            const active = pathname === href || (href === "/dashboard/users" && pathname.startsWith(href + "/"));
            return (
              <div key={href}>
                <Link
                  href={href}
                  title={collapsed ? label : undefined}
                  aria-current={pathname === href && !subItems ? "page" : undefined}
                  className={cn(
                    "flex items-center rounded-lg py-2.5 text-sm transition-colors",
                    collapsed ? "justify-center px-2" : "gap-3 px-3",
                    active
                      ? "bg-blue-50 text-primary font-medium"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <Icon size={18} filled={active} />
                  {!collapsed && <span className="flex-1">{label}</span>}
                  {!collapsed &&
                    !!subItems &&
                    (sectionOpen ? (
                      <ChevronDown size={14} className="text-gray-400" />
                    ) : (
                      <ChevronRight size={14} className="text-gray-400" />
                    ))}
                </Link>
                {sectionOpen && (
                  <div className="ml-5 mt-1 space-y-1 border-l border-border pl-3">
                    {subItems.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        aria-current={pathname === sub.href ? "page" : undefined}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-sm transition-colors duration-100",
                          pathname === sub.href
                            ? "bg-blue-50 text-primary font-semibold"
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        )}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div
          className={cn(
            "flex items-center border-t border-border py-3",
            collapsed ? "justify-center px-2" : "gap-2 px-4"
          )}
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-primary"
            title={collapsed ? user.displayName : undefined}
          >
            {initials(user.displayName)}
          </span>
          {!collapsed && (
            <>
              <div className="flex-1 overflow-hidden leading-tight">
                <div className="truncate text-sm font-medium text-gray-900">
                  {user.displayName}
                </div>
                <div className="truncate text-xs text-gray-500">
                  {user.email}
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
