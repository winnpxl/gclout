/** @vitest-environment node */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import DashboardPage from "@/app/dashboard/page";
import { config, proxy } from "@/proxy";
import { getDashboardRepository } from "@/lib/repositories/server";
import { signIn, signOut } from "./actions";
import { authorizeAdmin } from "./access";
import { SESSION_COOKIE } from "./contract";
import { createDevelopmentAuth } from "./development";
import * as provider from "./provider";
import { requireAdmin } from "./session";

const cookieStore = vi.hoisted(() => {
  const values = new Map<string, string>();
  return {
    values,
    get: (key: string) => values.has(key) ? { value: values.get(key) } : undefined,
    set: vi.fn((key: string, value: string) => { values.set(key, value); }),
    delete: (key: string) => values.delete(key),
  };
});
vi.mock("next/headers", () => ({
  cookies: async () => cookieStore,
  headers: async () => new Headers({ "x-forwarded-proto": "https" }),
}));

function credentials(email = "test@gclout.com", password = "test") {
  const form = new FormData();
  form.set("email", email);
  form.set("password", password);
  return form;
}

// Next implements a redirect by throwing, including the target in its digest.
function redirectsTo(promise: Promise<unknown>, path: string) {
  return expect(promise).rejects.toMatchObject({ digest: expect.stringContaining(`;${path};`) });
}

describe("admin authentication through the server entry points", () => {
  let now: number;
  let account: string;
  let adapter: ReturnType<typeof createDevelopmentAuth>;
  beforeEach(() => {
    cookieStore.values.clear();
    cookieStore.set.mockClear();
    now = Date.now();
    account = "active";
    adapter = createDevelopmentAuth(() => account, () => now);
    vi.spyOn(provider, "getAuthAdapter").mockReturnValue(adapter);
  });
  afterEach(() => { vi.restoreAllMocks(); });

  it("logs in with the test credentials and issues a server-owned cookie", async () => {
    await redirectsTo(signIn(null, credentials("  TEST@gclout.com  ")), "/dashboard");
    expect(cookieStore.set).toHaveBeenCalledWith(SESSION_COOKIE, expect.any(String), {
      httpOnly: true, secure: true, sameSite: "lax", path: "/",
    });
    expect(await requireAdmin()).toMatchObject({
      status: "authorized", user: { email: "test@gclout.com" }, membership: { active: true, role: "admin" },
    });
    expect(await (await getDashboardRepository()).listUsers()).not.toHaveLength(0);
  });

  it.each([["other@example.test", "test"], ["test@gclout.com", "incorrect"], ["", ""], ["test@gclout.com", ""]])(
    "rejects invalid credentials without opening a session (%s)", async (email, password) => {
      expect(await signIn(null, credentials(email, password))).toBe("invalid-credentials");
      expect(cookieStore.set).not.toHaveBeenCalled();
      await redirectsTo(getDashboardRepository(), "/login?reason=signed-out");
    },
  );

  it("revokes the previous session on a new login and revokes the current one on logout", async () => {
    await redirectsTo(signIn(null, credentials()), "/dashboard");
    const original = cookieStore.get(SESSION_COOKIE)!.value;
    await redirectsTo(signIn(null, credentials()), "/dashboard");
    const replacement = cookieStore.get(SESSION_COOKIE)!.value;
    expect(replacement).not.toBe(original);
    expect((await authorizeAdmin(adapter, original)).status).toBe("expired-session");

    await redirectsTo(signOut(), "/login?reason=signed-out");
    expect(cookieStore.get(SESSION_COOKIE)).toBeUndefined();
    expect((await authorizeAdmin(adapter, replacement)).status).toBe("expired-session");
    await redirectsTo(getDashboardRepository(), "/login?reason=signed-out");
  });

  it("guards the dashboard page itself when there is no session or the admin role is removed", async () => {
    await redirectsTo(DashboardPage(), "/login?reason=signed-out");
    await redirectsTo(signIn(null, credentials()), "/dashboard");
    account = "non-admin";
    await redirectsTo(DashboardPage(), "/login?reason=forbidden");
  });

  it("enforces the exact expiry on a subsequent protected read", async () => {
    await redirectsTo(signIn(null, credentials()), "/dashboard");
    now = (await requireAdmin()).expiresAt - 1;
    expect((await requireAdmin()).status).toBe("authorized");
    now += 1;
    await redirectsTo(getDashboardRepository(), "/login?reason=expired-session");
  });

  it("denies valid credentials and an existing session when the account is locked", async () => {
    await redirectsTo(signIn(null, credentials()), "/dashboard");
    account = "locked";
    expect(await signIn(null, credentials())).toBe("locked-account");
    expect(await signIn(null, credentials("test@gclout.com", "wrong"))).toBe("invalid-credentials");
    await redirectsTo(requireAdmin(), "/login?reason=locked-account");
  });

  it("requires a current active admin membership at login and on each protected read", async () => {
    account = "non-admin";
    expect(await signIn(null, credentials())).toBe("forbidden");
    expect(cookieStore.get(SESSION_COOKIE)).toBeUndefined();
    account = "active";
    await redirectsTo(signIn(null, credentials()), "/dashboard");
    account = "non-admin";
    await redirectsTo(getDashboardRepository(), "/login?reason=forbidden");
  });

  it("checks the owner and status of the membership returned by the adapter", async () => {
    await redirectsTo(signIn(null, credentials()), "/dashboard");
    const membership = vi.spyOn(adapter, "getAdminMembership");
    membership.mockResolvedValue({ userId: "different-user", active: true, role: "admin" });
    await redirectsTo(requireAdmin(), "/login?reason=forbidden");
    membership.mockResolvedValue({ userId: "dev-admin", active: false, role: "admin" });
    await redirectsTo(requireAdmin(), "/login?reason=forbidden");
  });

  it.each(["/dashboard", "/dashboard/users/role-requests", "/dashboard/settings"])(
    "redirects direct anonymous navigation to %s and rejects unknown session handles", async (path) => {
      expect(unstable_doesMiddlewareMatch({ config, url: path })).toBe(true);
      const response = proxy(new NextRequest(new URL(path, "http://localhost")));
      expect(response.status).toBe(307);
      expect(response.headers.get("location")).toBe("http://localhost/login?reason=signed-out");
      cookieStore.values.set(SESSION_COOKIE, "unrecognized-session");
      await redirectsTo(getDashboardRepository(), "/login?reason=expired-session");
    },
  );
});

it("keeps the login page public and disables the development provider in production", async () => {
  expect(unstable_doesMiddlewareMatch({ config, url: "/login" })).toBe(false);
  vi.stubEnv("NODE_ENV", "production");
  try {
    const adapter = provider.getAuthAdapter();
    expect(adapter.loginHint).toBeUndefined();
    expect(await adapter.signIn({ email: "test@gclout.com", password: "test" })).toEqual({ ok: false, reason: "unavailable" });
    expect((await authorizeAdmin(adapter, "unused")).status).toBe("unavailable");
  } finally {
    vi.unstubAllEnvs();
  }
});
