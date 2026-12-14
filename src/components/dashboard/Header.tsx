"use client";

import { useEffect, useState } from "react";
import { BellIcon as Bell } from "@phosphor-icons/react/dist/ssr/Bell";
import { MagnifyingGlassIcon as Search } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { MobileMenuButton } from "@/components/dashboard/MobileNav";

function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    const initial = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);
    // Refresh immediately when returning from a suspended background tab.
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <time dateTime={now?.toISOString()} className="tabular-nums">
      {now ? `${now.toLocaleDateString(undefined, {
        weekday: "long", month: "short", day: "numeric", year: "numeric",
      })} · ${now.toLocaleTimeString(undefined, {
        hour: "2-digit", minute: "2-digit", second: "2-digit",
      })}` : "Loading local time…"}
    </time>
  );
}

export function Header() {
  return (
    <header style={{ backgroundColor: "var(--background)" }} className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <MobileMenuButton />
        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold text-gray-900">
            Hello, James
          </h2>
          <p className="truncate text-xs text-gray-500">
            <LiveClock />
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <div className="relative hidden sm:block">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            aria-label="Search dashboard"
            placeholder="Search dashboard…"
            className="w-48 rounded-lg lg:w-64 border border-border bg-surface py-2 pl-9 pr-4 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <ThemeToggle />
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-gray-500 hover:bg-gray-50 hover:text-gray-700"
        >
          <Bell size={18} />
        </button>
      </div>
    </header>
  );
}
