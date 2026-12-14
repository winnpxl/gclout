"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretRightIcon as ChevronRight } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { cn } from "@/lib/utils";

const sections = [
  { label: "All users", href: "/dashboard/users" },
  { label: "Role change requests", href: "/dashboard/users/role-requests" },
  { label: "Election observers", href: "/dashboard/users/observers" },
];

export default function UsersLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const current = sections.find((section) => section.href === pathname);
  const detail = pathname === "/dashboard/users/verifications" ? "Verification requests" : "User details";

  return (
    <>
      <div className="px-4 pt-6 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
          <Link href="/dashboard/users" className="font-medium text-gray-500 hover:text-gray-900">Users</Link>
          <ChevronRight size={14} aria-hidden="true" className="text-gray-400" />
          {!current && <><Link href="/dashboard/users" className="text-gray-500 hover:text-gray-900">All users</Link><ChevronRight size={14} aria-hidden="true" className="text-gray-400" /></>}
          <span aria-current="page" className="font-medium text-gray-900">{current?.label ?? detail}</span>
        </nav>
        <nav aria-label="Users sections" className="mt-4 flex gap-1 overflow-x-auto rounded-xl border border-border bg-surface p-1.5 md:hidden">
          {sections.map((section) => (
            <Link key={section.href} href={section.href} aria-current={pathname === section.href ? "page" : undefined}
              className={cn("shrink-0 rounded-lg px-3 py-2 text-sm transition-colors duration-100", pathname === section.href ? "bg-blue-50 font-semibold text-primary" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900")}>
              {section.label}
            </Link>
          ))}
        </nav>
      </div>
      {children}
    </>
  );
}
