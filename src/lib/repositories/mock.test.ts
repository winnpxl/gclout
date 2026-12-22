import { describe, expect, it } from "vitest";
import { day, readReportFilters } from "../reports";
import { mockDashboardRepository as repository } from "./mock";

describe("mock dashboard repository", () => {
  it("loads the selected user and distinguishes a missing profile", async () => {
    const [first] = await repository.listUsers();
    expect((await repository.getUserDetails(first.id))?.user).toEqual(first);
    expect(await repository.getUserDetails("no-such-user")).toBeNull();
  });

  it("keeps review statements linked to their requests and outside the table export", async () => {
    for (const queue of [await repository.listRoleRequests(), await repository.listVerificationRequests()]) {
      for (const request of queue.requests) {
        expect(queue.statements[request.id]).toBeTruthy();
        expect(request).not.toHaveProperty("statement");
      }
    }
  });

  it("preserves multi-country report totals and returns serializable queue data", async () => {
    const snapshot = Date.UTC(2026, 3, 30);
    const countries = await repository.listCountries();
    const query = { snapshot, start: snapshot - 6 * day, end: snapshot, countries };
    const all = await repository.getReport(query);
    const single = await Promise.all(countries.map((country) => repository.getReport({ ...query, countries: [country] })));
    expect(all.metrics["Posts published"]).toBe(single.reduce((total, report) => total + report.metrics["Posts published"], 0));
    expect(new Set(all.regions.map((row) => row.country))).toEqual(new Set(countries));
    expect(JSON.parse(JSON.stringify(all))).toEqual(all);
    for (const row of all.queues["Flagged ads"]) expect(countries).toContain(row.country);
  });

  it("bounds report queries from the URL and honors a valid custom period", () => {
    const snapshot = Date.UTC(2026, 3, 30);
    expect(readReportFilters({ range: "Custom dates", start: "bad", end: "2026-04-30" }, [], snapshot))
      .toMatchObject({ range: "30 days", end: snapshot });
    const filters = readReportFilters({
      range: "Custom dates", start: "2026-04-01", end: "2026-04-12", country: ["Ghana", "Ghana", "Unknown"],
    }, ["Nigeria", "Ghana"], snapshot);
    expect(filters).toEqual({
      range: "Custom dates", start: Date.UTC(2026, 3, 1), end: Date.UTC(2026, 3, 12), countries: ["Ghana"],
    });
  });
});
