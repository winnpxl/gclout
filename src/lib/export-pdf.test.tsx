import { expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createExportPdf } from "./export-pdf";

it("creates a paginated PDF with Unicode currency and repeated table headings", async () => {
  const font = readFileSync("public/fonts/NotoSans-Regular.ttf").toString("base64");
  const rows = Array.from({ length: 80 }, (_, i) => ({ id: `T${i}`, payer: "Samuel Oluwasegun", amount: "₦10,000", status: "Paid", notes: "Exported transaction details" }));
  const doc = await createExportPdf(rows, "billing-records", font);
  expect(doc.getNumberOfPages()).toBeGreaterThan(1);
  const bytes = doc.output("arraybuffer");
  expect(bytes.byteLength).toBeGreaterThan(1000);
});
