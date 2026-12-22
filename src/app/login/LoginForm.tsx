"use client";
import { DetailButton } from "@/components/ui/Interactions";

import { Logo } from "@/components/ui/Logo";
import { ADMIN_EMAIL } from "@/lib/admin-profile";
import { cn } from "@/lib/utils";
import { EyeIcon as Eye } from "@phosphor-icons/react/dist/ssr/Eye";
import { EyeSlashIcon as EyeOff } from "@phosphor-icons/react/dist/ssr/EyeSlash";
import { signIn } from "@/lib/auth/actions";
import type { Credentials, LoginNotice } from "@/lib/auth/contract";
import { loginMessages } from "@/lib/auth/notices";
import { useActionState, useState } from "react";

type Step = "email" | "password";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClasses = cn(
  "w-full px-3 py-2 border border-control rounded text-sm bg-surface",
  "text-gray-900 caret-gray-900",
  "placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary",
);

export default function LoginForm({ notice, hint }: { notice: LoginNotice | null; hint?: Credentials }) {
  const [error, submit, pending] = useActionState(signIn, null);
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const canContinue =
    step === "email" ? EMAIL_RE.test(email.trim()) : password.length > 0;

  const message = dismissed || pending ? null : (error ?? notice);
  const unavailable = notice === "unavailable";

  return (
    <main className="min-h-screen flex flex-col items-center bg-surface">
      <div className="pt-8">
        <Logo className="h-9 w-auto" />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center w-full">
        <div className="w-full max-w-sm px-4">
          <div className="text-center mb-6">
            <h1 className="text-xl font-semibold text-gray-900">
              Gclout Admin
            </h1>
            {!unavailable && (
              <p className="text-sm text-gray-500 mt-1">Welcome, please enter your details</p>
            )}
          </div>

          {message && (
            <p
              id="login-notice"
              role={message === "signed-out" ? "status" : "alert"}
              className="mb-4 rounded-lg border border-border bg-background px-3 py-2 text-sm text-gray-700"
            >
              {loginMessages[message]}
            </p>
          )}
          <form
            action={submit}
            onSubmit={(event) => {
              if (step === "email") {
                event.preventDefault();
                if (canContinue && !unavailable) {
                  setStep("password");
                  setDismissed(true);
                }
              } else {
                setDismissed(false);
              }
            }}
            aria-busy={pending}
            className="space-y-4"
          >
            {step === "email" ? (
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-gray-700 mb-1"
                >
                  Email
                </label>
                <div className="group relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gclout.com"
                    autoFocus
                    disabled={unavailable}
                    aria-describedby={hint ? "testing-login-tip" : undefined}
                    className={inputClasses}
                  />
                  {hint && <span
                    id="testing-login-tip"
                    role="tooltip"
                    className="pointer-events-none absolute left-0 top-full z-10 mt-2 hidden w-full rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs leading-relaxed text-blue-800 shadow-sm after:absolute after:-top-1.5 after:left-6 after:h-3 after:w-3 after:rotate-45 after:border-l after:border-t after:border-blue-200 after:bg-blue-50 group-hover:block group-focus-within:block"
                  >
                    This is still a testing version. Sign in using
                    <strong className="mx-1">{hint.email}</strong> and
                    password <strong className="ml-1">{hint.password}</strong>.
                  </span>}
                </div>
              </div>
            ) : (
              <div>
                <input type="hidden" name="email" value={email.trim()} />
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="password" className="text-sm text-gray-700">
                    Enter your password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setStep("email");
                      setPassword("");
                      setShowPassword(false);
                      setDismissed(true);
                    }}
                    disabled={pending}
                    className="text-xs text-primary hover:underline"
                  >
                    {email}
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    aria-invalid={message === "invalid-credentials" || undefined}
                    aria-describedby={message ? "login-notice" : undefined}
                    readOnly={pending}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setDismissed(true);
                    }}
                    autoFocus
                    className={cn(inputClasses, "pr-10")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={!canContinue || pending || unavailable}
              className={cn(
                "w-full py-2 rounded text-sm font-medium text-white bg-primary",
                "hover:bg-blue-700 transition-colors",
                "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary",
              )}
            >
              {pending ? "Signing in…" : step === "email" ? "Continue" : "Sign in"}
            </button>

            <div className="text-center">
              <DetailButton
                title="Reset your password"
                className="text-sm text-primary hover:underline"
                content={
                  <div className="space-y-4 text-sm text-gray-600">
                    <p>
                      Password recovery is not connected in this preview.
                      Contact your workspace administrator to request an account
                      reset.
                    </p>
                    <a
                      href={`mailto:${ADMIN_EMAIL}?subject=Account%20password%20reset`}
                      className="text-primary"
                    >
                      Contact administrator
                    </a>
                  </div>
                }
              >
                Forgot password?
              </DetailButton>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
