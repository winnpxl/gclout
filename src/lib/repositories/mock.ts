import "server-only";
import * as fixtures from "../mock-data";
import { countries, reportFor } from "../report-data";
import type { DashboardRepository } from "./contract";
import type { ReviewQueue } from "./models";

function reviewQueue<T extends { id: string }>(requests: T[]): ReviewQueue<T> {
  const statements = Object.fromEntries(requests.map(({ id }) => [id, fixtures.applicationStatement]));
  return { requests, statements };
}

export const mockDashboardRepository: DashboardRepository = {
  async getSettings() {
    const { initialRoles, initialTeam, billingRows, notificationDefaults } = fixtures;
    return { initialRoles, initialTeam, billingRows, notificationDefaults };
  },
  async getOverview() {
    const { stats, userGrowth, contentDistribution, awaitingReview, topCampaigns } = fixtures;
    return { stats, userGrowth, contentDistribution, awaitingReview, topCampaigns };
  },
  async listCountries() { return countries; },
  async listUsers() { return fixtures.users; },
  async getUserDetails(id) {
    const user = fixtures.users.find((item) => item.id === id);
    if (!user) return null;
    const { userPosts, userAnalytics, billingRecords, applicationStatement } = fixtures;
    return { user, userPosts, userAnalytics, billingRecords, applicationStatement };
  },
  async listRoleRequests() {
    return reviewQueue(fixtures.roleChangeRequests);
  },
  async listVerificationRequests() {
    return reviewQueue(fixtures.verificationRequests);
  },
  async listObservers() { return fixtures.electionObservers; },
  async listContent() { return fixtures.contentItems; },
  async getPublisher() {
    const people = fixtures.users.map(({ id, name, role }) => ({ id, name, role }));
    return { people, adminPosts: fixtures.adminPosts, politicians: fixtures.politicians };
  },
  async getInbox() {
    return { initialConversationId: "boma-ogan", conversations: fixtures.conversations, messageDirectory: fixtures.messageDirectory };
  },
  async getNotificationCounts() {
    return {
      pending: fixtures.roleChangeRequests.filter((request) => request.status === "Pending").length,
      verifications: fixtures.verificationRequests.filter((request) => request.status === "Pending").length,
    };
  },
  async listHelpCategories() { return fixtures.helpCategories; },
  async getReport(query) { return reportFor(query); },
};
