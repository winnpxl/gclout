"use client";

import { useEffect } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth/actions";

function SignOutButton() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="rounded-lg border border-border px-2.5 py-2 text-sm text-gray-700 hover:bg-gray-50">
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}

export function SessionControls({ recheckAfterMs }: { recheckAfterMs: number }) {
  const router = useRouter();
  useEffect(() => {
    // Use the server's remaining lifetime so a fast or slow device clock cannot redirect in a loop.
    const timer = window.setTimeout(() => router.refresh(), recheckAfterMs);
    const recheck = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const restore = (event: PageTransitionEvent) => { if (event.persisted) recheck(); };
    document.addEventListener("visibilitychange", recheck);
    window.addEventListener("pageshow", restore);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", recheck);
      window.removeEventListener("pageshow", restore);
    };
  }, [recheckAfterMs, router]);

  return <form action={signOut}><SignOutButton /></form>;
}
