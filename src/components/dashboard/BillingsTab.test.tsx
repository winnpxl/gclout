import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BillingsTab } from "./BillingsTab";

afterEach(cleanup);

it("selects every billing row independently even when display IDs repeat", async () => {
  const user = userEvent.setup();
  render(<BillingsTab />);
  const all = screen.getByLabelText("Select all billing records") as HTMLInputElement;
  const duplicateIds = screen.getAllByLabelText("Select AD20492") as HTMLInputElement[];
  await user.click(duplicateIds[0]);
  expect(duplicateIds[0].checked).toBe(true);
  expect(duplicateIds[1].checked).toBe(false);
  expect(all.indeterminate).toBe(true);
  await user.click(all);
  expect(screen.getAllByRole("checkbox").every((box) => (box as HTMLInputElement).checked)).toBe(true);
  await user.click(all);
  expect(screen.getAllByRole("checkbox").every((box) => !(box as HTMLInputElement).checked)).toBe(true);
});

it("selects just filtered rows and shows an empty state for combined filters", async () => {
  const user = userEvent.setup();
  render(<BillingsTab />);
  await user.click(screen.getByRole("button", {name: "Filter"}));
  await user.selectOptions(screen.getByLabelText("Review status"), "Pending");
  await user.keyboard("{Escape}");
  expect(screen.getAllByRole("checkbox")).toHaveLength(2);
  await user.click(screen.getByLabelText("Select all billing records"));
  expect(screen.getAllByRole("checkbox").every((box) => (box as HTMLInputElement).checked)).toBe(true);
  await user.click(screen.getByRole("button", {name: /Filter/}));
  await user.selectOptions(screen.getByLabelText("Payment status"), "Refunded");
  await user.keyboard("{Escape}");
  expect(screen.getByText(/No billing records/)).toBeDefined();
  expect((screen.getByLabelText("Select all billing records") as HTMLInputElement).disabled).toBe(true);
});
