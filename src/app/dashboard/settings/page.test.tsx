import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SettingsPage from "./page";

afterEach(cleanup);

it("selects all team members and reflects individual deselection", async () => {
  const user = userEvent.setup();
  render(<SettingsPage />);
  await user.click(screen.getByRole("tab", {name: /Team/}));
  const panel = screen.getByRole("tabpanel");
  const all = within(panel).getByLabelText("Select all team members") as HTMLInputElement;
  await user.click(all);
  expect(within(panel).getAllByRole("checkbox").every((input) => (input as HTMLInputElement).checked)).toBe(true);
  await user.click(within(panel).getByLabelText("Select Olivia Rhye"));
  expect(all.indeterminate).toBe(true);
  expect(all.checked).toBe(false);
});

it("selects all settings billing records and preserves selection across tab switches", async () => {
  const user = userEvent.setup();
  render(<SettingsPage />);
  await user.click(screen.getByRole("tab", {name: "Billings"}));
  await user.click(screen.getByLabelText("Select all billing rows"));
  await user.click(screen.getByRole("tab", {name: "Profile"}));
  await user.click(screen.getByRole("tab", {name: "Billings"}));
  expect(within(screen.getByRole("tabpanel")).getAllByRole("checkbox").every((input) => (input as HTMLInputElement).checked)).toBe(true);
});
