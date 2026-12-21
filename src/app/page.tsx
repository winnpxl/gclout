"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/ui/Logo";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => router.replace("/login"), 5000);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-gray-900">
      <div className="flex w-full max-w-xs flex-col items-center text-center">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface shadow-sm">
          <Logo className="h-9 w-auto" />
          <span aria-hidden className="loading-orbit absolute inset-[-6px] rounded-2xl border-2 border-primary/20 border-t-primary" />
        </div>
        <h1 className="mt-6 text-lg font-semibold">Gclout Admin</h1>
        <p role="status" className="mt-1 text-sm text-gray-500">Preparing your workspace</p>
        <div className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-blue-100" aria-hidden>
          <span className="loading-progress block h-full w-1/2 rounded-full bg-primary" />
        </div>
      </div>
    </main>
  );
}
