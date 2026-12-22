import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { PageTransition } from "@/components/dashboard/PageTransition";
import { MobileNavProvider } from "@/components/dashboard/MobileNav";

import { requireAdmin } from "@/lib/auth/session";
import { getDashboardRepository } from "@/lib/repositories/server";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { user, recheckAfterMs } = await requireAdmin();
  const repository = await getDashboardRepository();
  const notifications = await repository.getNotificationCounts();
  return (
    <MobileNavProvider>
      <div className="min-h-screen overflow-hidden bg-background">
        <Sidebar user={user} />
        <div className="dashboard-content flex h-screen min-w-0 flex-col md:ml-56">
          <Header displayName={user.displayName} recheckAfterMs={recheckAfterMs} notifications={notifications} />
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <PageTransition>{children}</PageTransition>
          </div>
        </div>
      </div>
    </MobileNavProvider>
  );
}
