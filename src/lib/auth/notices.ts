import type { LoginNotice } from "./contract";

export const loginMessages: Record<LoginNotice, string> = {
  "invalid-credentials": "The email or password is incorrect. Try again.",
  "locked-account": "Your account is locked. Contact your workspace administrator to restore access.",
  "expired-session": "Your session has expired. Sign in again to continue.",
  "signed-out": "You’re signed out. Sign in to continue.",
  forbidden: "This account does not have admin access. Sign in with an authorized account.",
  unavailable: "Admin sign-in is unavailable in this environment.",
};
