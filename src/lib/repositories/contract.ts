import type { Report, ReportQuery } from "../reports";
import type {
  AdminUser, ContentItem, HelpCategory, InboxData, NotificationCounts, Observer, OverviewData, PublisherData,
  ReviewQueue, RoleRequest, SettingsData, UserDetails, VerificationRequest,
} from "./models";

export interface DashboardRepository {
  getSettings(): Promise<SettingsData>;
  getOverview(): Promise<OverviewData>;
  listCountries(): Promise<string[]>;
  listUsers(): Promise<AdminUser[]>;
  getUserDetails(id: string): Promise<UserDetails | null>;
  listRoleRequests(): Promise<ReviewQueue<RoleRequest>>;
  listVerificationRequests(): Promise<ReviewQueue<VerificationRequest>>;
  listObservers(): Promise<Observer[]>;
  listContent(): Promise<ContentItem[]>;
  getPublisher(): Promise<PublisherData>;
  getInbox(): Promise<InboxData>;
  getNotificationCounts(): Promise<NotificationCounts>;
  listHelpCategories(): Promise<HelpCategory[]>;
  getReport(query: ReportQuery): Promise<Report>;
}
