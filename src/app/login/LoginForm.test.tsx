import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { LoginNotice } from "@/lib/auth/contract";
import { signIn } from "@/lib/auth/actions";
import LoginForm from "./LoginForm";

vi.mock("@/lib/auth/actions", () => ({ signIn: vi.fn() }));
afterEach(cleanup);

it("submits both steps, shows progress, and displays the server's credential error", async () => {
  const user = userEvent.setup();
  let finish!: (reason: LoginNotice) => void;
  vi.mocked(signIn).mockImplementation(() => new Promise((resolve) => { finish = resolve; }));
  render(<LoginForm notice={null} />);
  await user.type(screen.getByLabelText("Email"), "someone@example.test");
  await user.click(screen.getByRole("button", { name: "Continue" }));
  await user.type(screen.getByLabelText("Enter your password"), "wrong");
  await user.click(screen.getByRole("button", { name: "Sign in" }));
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Signing in…" }).disabled).toBe(true);
  const [, form] = vi.mocked(signIn).mock.calls[0];
  expect(Object.fromEntries(form)).toEqual({ email: "someone@example.test", password: "wrong" });
  await act(async () => finish("invalid-credentials"));
  expect(screen.getByRole("alert").textContent).toContain("email or password is incorrect");
});

it.each([
  ["expired-session", "Your session has expired"],
  ["locked-account", "Your account is locked"],
  ["signed-out", "You’re signed out"],
  ["forbidden", "admin access"],
  ["unavailable", "unavailable in this environment"],
] as const)("renders the %s state", (notice, message) => {
  render(<LoginForm notice={notice} />);
  expect(screen.getByText(message, { exact: false })).toBeDefined();
  expect(screen.queryByRole("tooltip")).toBeNull();
});
