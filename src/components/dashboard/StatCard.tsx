import { UsersIcon as Users } from "@phosphor-icons/react/dist/ssr/Users";
import { FileTextIcon as FileText } from "@phosphor-icons/react/dist/ssr/FileText";
import { SealCheckIcon as BadgeCheck } from "@phosphor-icons/react/dist/ssr/SealCheck";
import { ChartBarIcon as BarChart3 } from "@phosphor-icons/react/dist/ssr/ChartBar";
import { TrendUpIcon as TrendingUp } from "@phosphor-icons/react/dist/ssr/TrendUp";
import { TrendDownIcon as TrendingDown } from "@phosphor-icons/react/dist/ssr/TrendDown";
import { cn } from "@/lib/utils";

const icons = {
  users: Users,
  file: FileText,
  check: BadgeCheck,
  chart: BarChart3,
} as const;

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  up: boolean;
  icon: keyof typeof icons;
}

export function StatCard({ label, value, change, up, icon }: StatCardProps) {
  const Icon = icons[icon];
  return (
    <div className="rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-5">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-2xl font-semibold tabular-nums tracking-tight text-gray-900">{value}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-primary">
          <Icon size={16} />
        </span>
      </div>
      <div
        className={cn(
          "mt-2 flex items-center gap-1 text-xs font-medium",
          up ? "text-green-600" : "text-red-500"
        )}
      >
        {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {change}
      </div>
    </div>
  );
}
