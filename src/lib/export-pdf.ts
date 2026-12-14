import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";

export async function createExportPdf(
  rows: readonly object[],
  title: string,
  font: string,
) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  doc.addFileToVFS("NotoSans.ttf", font);
  doc.addFont("NotoSans.ttf", "NotoSans", "normal");
  doc.setFont("NotoSans");
  doc.setFontSize(18);
  const heading = title.replace(/[-_]/g, " ");
  doc.text(`Gclout · ${heading}`, 14, 18);
  doc.setFontSize(9);
  doc.setTextColor(89, 99, 110);
  doc.text(
    `${rows.length} records · Exported ${new Date().toLocaleString()}`,
    14,
    25,
  );
  const keys = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));
  autoTable(doc, {
    startY: 32,
    head: [keys.map((key) => key.replace(/([A-Z])/g, " $1"))],
    body: rows.map((row) =>
      keys.map((key) => {
        const value = (row as Record<string, unknown>)[key];
        return value == null
          ? ""
          : typeof value === "object"
            ? JSON.stringify(value, null, 1)
            : String(value);
      }),
    ),
    styles: {
      font: "NotoSans",
      fontStyle: "normal",
      fontSize: 8,
      cellPadding: 3,
      overflow: "linebreak",
    },
    headStyles: { fillColor: [37, 99, 235], fontStyle: "normal" },
    alternateRowStyles: { fillColor: [246, 248, 250] },
    horizontalPageBreak: true,
    margin: { top: 14, right: 14, bottom: 16, left: 14 },
  });
  const count = doc.getNumberOfPages();
  for (let page = 1; page <= count; page++) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(89, 99, 110);
    doc.text(
      `${page} / ${count}`,
      doc.internal.pageSize.getWidth() - 14,
      doc.internal.pageSize.getHeight() - 8,
      { align: "right" },
    );
  }
  return doc;
}

export async function exportPdf(rows: readonly object[], title: string) {
  const response = await fetch("/fonts/NotoSans-Regular.ttf");
  if (!response.ok)
    throw new Error("Could not load the PDF font. Please try again.");
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 8192)
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  const doc = await createExportPdf(rows, title, btoa(binary));
  doc.save(title.replace(/[^a-z0-9_-]/gi, "-") + ".pdf");
}
