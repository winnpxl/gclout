export const SESSION_COOKIE = "gclout-session";

export interface Credentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  displayName: string;
  email: string;
}

export interface AdminMembership {
  userId: string;
  role: "admin";
  active: boolean;
}

export type AccessDenied = "signed-out" | "expired-session" | "locked-account" | "forbidden" | "unavailable";
export type LoginNotice = AccessDenied | "invalid-credentials";
export type CurrentUser =
  | { status: "authenticated"; user: AuthUser; expiresAt: number }
  | { status: Exclude<AccessDenied, "forbidden"> };
export type AdminAccess =
  | { status: "authorized"; user: AuthUser; membership: AdminMembership; expiresAt: number }
  | { status: AccessDenied };

export type SignInResult =
  | { ok: true; sessionToken: string }
  | { ok: false; reason: "invalid-credentials" | "locked-account" | "unavailable" };

// Session handles stay between the server adapter and the HTTP-only cookie.
export interface AuthAdapter {
  readonly loginHint?: Credentials;
  signIn(credentials: Credentials): Promise<SignInResult>;
  signOut(sessionToken: string | undefined): Promise<void>;
  getCurrentUser(sessionToken: string | undefined): Promise<CurrentUser>;
  getAdminMembership(userId: string): Promise<AdminMembership | null>;
}
