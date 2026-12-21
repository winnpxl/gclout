import { Logo } from "@/components/ui/Logo";

function Skeleton({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`loading-skeleton block rounded-lg ${className}`} />;
}

export function DashboardLoading({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <main
      aria-busy="true"
      className={`${fullScreen ? "min-h-screen" : "min-h-full"} bg-background px-4 py-6 text-gray-900 sm:px-6`}
    >
      {fullScreen ? (
        <div className="flex min-h-[calc(100vh-3rem)] items-center justify-center">
          <div className="flex w-full max-w-xs flex-col items-center text-center">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface shadow-sm">
              <Logo className="h-9 w-auto" />
              <span aria-hidden className="loading-orbit absolute inset-[-6px] rounded-2xl border-2 border-primary/20 border-t-primary" />
            </div>
            <h1 className="mt-6 text-lg font-semibold">Preparing your workspace</h1>
            <p role="status" className="mt-1 text-sm text-gray-500">Loading your dashboard securely</p>
            <div className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-blue-100" aria-hidden>
              <span className="loading-progress block h-full w-1/2 rounded-full bg-primary" />
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-7 w-44" />
              <Skeleton className="h-4 w-72 max-w-[70vw]" />
            </div>
            <Skeleton className="h-9 w-28" />
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
          </div>
          <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_0.9fr]">
            <section className="rounded-xl border border-border bg-surface p-5">
              <Skeleton className="h-5 w-44" />
              <Skeleton className="mt-5 h-64 w-full rounded-lg" />
            </section>
            <section className="rounded-xl border border-border bg-surface p-5">
              <Skeleton className="h-5 w-36" />
              <div className="mt-6 flex items-center gap-5">
                <Skeleton className="h-40 w-40 shrink-0 rounded-full" />
                <div className="flex-1 space-y-3">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-4 w-full" />)}</div>
              </div>
            </section>
          </div>
          <section className="mt-5 rounded-xl border border-border bg-surface p-5">
            <Skeleton className="h-5 w-48" />
            <div className="mt-5 space-y-3">{Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-11 w-full" />)}</div>
          </section>
          <p role="status" className="sr-only">Loading dashboard content</p>
        </>
      )}
    </main>
  );
}
