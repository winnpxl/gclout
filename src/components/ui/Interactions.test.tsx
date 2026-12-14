import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import {
  SelectAll,
  useTableSelection,
  FilterDropdown,
  RecordActions,
  exportCsv,
} from "./Interactions";

afterEach(cleanup);

function TableFixture({ ids }: { ids: string[] }) {
  const selection = useTableSelection(ids);
  return (
    <>
      <SelectAll label="Select all" selection={selection} />
      {ids.map((id) => (
        <input
          key={id}
          type="checkbox"
          aria-label={id}
          checked={selection.selected.has(id)}
          onChange={(e) => selection.toggle(id, e.target.checked)}
        />
      ))}
    </>
  );
}

describe("table selection", () => {
  it("selects every displayed row, reflects partial selection, and clears all", async () => {
    const user = userEvent.setup();
    render(<TableFixture ids={["one", "two", "three"]} />);
    const all = screen.getByLabelText("Select all") as HTMLInputElement;
    await user.click(all);
    expect(
      screen
        .getAllByRole("checkbox")
        .every((box) => (box as HTMLInputElement).checked),
    ).toBe(true);
    await user.click(screen.getByLabelText("two"));
    expect(all.checked).toBe(false);
    expect(all.indeterminate).toBe(true);
    await user.click(all);
    expect(all.checked).toBe(true);
    await user.click(all);
    expect(
      screen
        .getAllByRole("checkbox")
        .every((box) => !(box as HTMLInputElement).checked),
    ).toBe(true);
  });
  it("keeps hidden selections independent and selects only the current filtered rows", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<TableFixture ids={["one", "two"]} />);
    await user.click(screen.getByLabelText("one"));
    rerender(<TableFixture ids={["two"]} />);
    expect(
      (screen.getByLabelText("Select all") as HTMLInputElement).checked,
    ).toBe(false);
    await user.click(screen.getByLabelText("Select all"));
    rerender(<TableFixture ids={["one", "two"]} />);
    expect(
      (screen.getByLabelText("Select all") as HTMLInputElement).checked,
    ).toBe(true);
    rerender(<TableFixture ids={[]} />);
    expect(
      (screen.getByLabelText("Select all") as HTMLInputElement).checked,
    ).toBe(false);
  });
});

it("applies and resets a filter and dismisses with Escape", async () => {
  const user = userEvent.setup();
  function Fixture() {
    const [value, setValue] = useState("");
    return (
      <>
        <FilterDropdown
          fields={[
            {
              label: "Status",
              value,
              onChange: setValue,
              options: ["Pending", "Approved"],
            },
          ]}
        />
        <output>{value || "All records"}</output>
      </>
    );
  }
  render(<Fixture />);
  await user.click(screen.getByRole("button", { name: "Filter" }));
  await user.selectOptions(screen.getByLabelText("Status"), "Pending");
  expect(screen.getByRole("status").textContent).toBe("Pending");
  await user.click(screen.getByRole("button", { name: "Reset filters" }));
  expect(screen.getByRole("status").textContent).toBe("All records");
  await user.keyboard("{Escape}");
  expect(screen.queryByLabelText("Status")).toBeNull();
});

it("opens row details in a dialog and closes with Escape", async () => {
  const user = userEvent.setup();
  render(
    <RecordActions
      title="Transaction 1"
      record={{ id: "T1", amount: "₦10,000" }}
    />,
  );
  await user.click(
    screen.getByRole("button", { name: "Actions for Transaction 1" }),
  );
  await user.click(screen.getByRole("button", { name: "View details" }));
  expect(screen.getByRole("dialog").textContent).toContain("₦10,000");
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("quotes CSV fields and neutralizes spreadsheet formula injection", async () => {
  let blob: Blob | undefined;
  vi.stubGlobal("URL", {
    createObjectURL: (value: Blob) => {
      blob = value;
      return "blob:test";
    },
    revokeObjectURL: vi.fn(),
  });
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  exportCsv([{ name: 'A, "B"', note: "=1+1" }], "records");
  const content = await new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.readAsText(blob!);
  });
  expect(content).toContain('"A, ""B"""');
  expect(content).toContain('"\'=1+1"');
  vi.unstubAllGlobals();
});

it("prompts for a format before downloading and lets users cancel", async () => {
  const { ExportButton } = await import("./Interactions");
  const user = userEvent.setup();
  render(<ExportButton rows={[{ id: "T1" }]} filename="transactions" />);
  await user.click(screen.getByRole("button", { name: "Export" }));
  expect((screen.getByRole("radio", { name: /CSV/ }) as HTMLInputElement).checked).toBe(true);
  await user.click(screen.getByRole("radio", { name: /PDF/ }));
  expect(screen.getByRole("button", { name: "Download PDF" })).toBeDefined();
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("keeps row checkbox clicks separate from opening a table record", async () => {
  const { RowSelection } = await import("./Interactions");
  const user = userEvent.setup();
  const openRecord = vi.fn();
  function Fixture() {
    const selection = useTableSelection(["record-1"]);
    return <table><thead><tr><th><SelectAll label="Select all" selection={selection} /></th></tr></thead><tbody><tr onClick={openRecord}><td><RowSelection selection={selection} id="record-1" label="Select record" /></td></tr></tbody></table>;
  }
  render(<Fixture />);
  await user.click(screen.getByLabelText("Select record"));
  expect(openRecord).not.toHaveBeenCalled();
  expect((screen.getByLabelText("Select all") as HTMLInputElement).checked).toBe(true);
});
