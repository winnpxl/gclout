export type ReviewStatus = "Escalated" | "Under review" | "Pending";

export type ReviewPriority = "High" | "Medium" | "Low";

export type UserStatus = "Active" | "Suspended";

export interface UserProfile {
  dateOfBirth: string;
  country: string;
  nationality: string;
  state: string;
  ward: string;
  accountType: string;
  partyAffiliation: string;
  dateJoined: string;
  joinedAs: string;
}

export interface RoleApplication {
  requestedRole: string;
  submitted: string;
  party?: string;
  position?: string;
  electionYear?: string;
  membershipId?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: UserStatus;
  lastLogin: string;
  avatar?: string;
  partyMember?: string;
  pendingApplication?: RoleApplication;
  profile: UserProfile;
}

export type BillingReviewStatus = "Approved" | "Pending" | "Rejected";

export type BillingPaymentStatus = "Paid" | "Refunded";

export interface BillingRecord {
  id: string;
  contentType: string;
  duration: string;
  amount: string;
  reviewStatus: BillingReviewStatus;
  paymentStatus: BillingPaymentStatus;
  date: string;
}

export type PostModeration = "Flagged" | "Taken down" | "Appealed" | null;

export interface TownHallEvent {
  kind: "event";
  title: string;
  host: string;
  when: string;
}

export interface UserPost {
  id: string;
  moderation: PostModeration;
  postedAgo: string;
  text: string;
  likes: number;
  comments: number;
  shares: number;
  embed?:
    | TownHallEvent
    | { kind: "gallery"; imageCount: number }
    | { kind: "petition"; title: string; description: string; signatures: string };
}

export type ContentKind = "petition" | "text" | "media" | "poll";

export interface ContentReport {
  reporter: string;
  reason: string;
  date: string;
}

export interface ContentPollOption {
  label: string;
  pct: number;
  votes: string;
}

export interface ContentAnalytics {
  likes: string;
  reposts: string;
  comments: string;
  shares: string;
  detailsExpanded: string;
  signatures: string;
}

export interface ContentItem {
  id: string;
  kind: ContentKind;
  title: string;
  description: string;
  body: string;
  author: string;
  type: string;
  metricLabel: string;
  metricValue: string;
  status: "Active" | "Under review" | "Closed";
  date: string;
  submittedOn: string;
  hasCover?: boolean;
  images?: number;
  pollOptions?: ContentPollOption[];
  pollTotalVotes?: string;
  analytics: ContentAnalytics;
  reports: ContentReport[];
  keywords: string;
}

export type AdminPostKind = "post" | "media" | "poll" | "petition";

export interface AdminOwnPost {
  id: string;
  kind: AdminPostKind;
  postedAgo: string;
  text: string;
  likes: number;
  comments: number;
  event?: TownHallEvent;
  images?: string[];
  poll?: { options: string[]; duration: string };
}

export interface Politician {
  name: string;
  title: string;
}

export interface ChatMessage {
  id: string;
  from: "you" | "them";
  text: string;
  time: string;
  attachment?: { name: string; size: string };
  reactions?: string[];
}

export interface Conversation {
  id: string;
  name: string;
  role?: string;
  timeAgo: string;
  snippet: string;
  unread: boolean;
  typing?: boolean;
  messages: ChatMessage[];
}

export interface ReportStat {
  label: string;
  value: string;
  change: string;
  up: boolean;
}

export interface HelpCategory {
  id: string;
  title: string;
  description: string;
  iconBg: string;
  articles: string[];
}

export type RequestStatus = "Pending" | "Approved" | "Rejected";

export interface VerificationRequest {
  id: string;
  name: string;
  email: string;
  requestedRole: string;
  party: string;
  membershipId: string;
  status: RequestStatus;
  date: string;
}

export type AccreditationStatus = "Accredited" | "Pending" | "Revoked";

export type CampaignStatus = "Active" | "Completed";

export interface OverviewData {
  stats: ReadonlyArray<ReportStat & { icon: "users" | "file" | "check" | "chart" }>;
  userGrowth: { month: string; users: number }[];
  contentDistribution: { category: string; count: number }[];
  awaitingReview: {
    id: string;
    author: string;
    type: string;
    reason: string;
    status: ReviewStatus;
    priority: ReviewPriority;
    timestamp: string;
  }[];
  topCampaigns: {
    campaign: string;
    type: string;
    status: CampaignStatus;
    reach: string;
    engagement: number;
    clicks: string;
    roi: string;
  }[];
}

export interface UserAnalytics {
  stats: { label: string; value: string }[];
  dailyActivity: { day: string; hours: number }[];
  governance: { label: string; value: number }[];
  topContent: { format: string; interactions: number; text: string };
  security: { successfulLogins: number; failedAttempts: number; lastLogin: string };
}

export interface UserDetails {
  user: AdminUser;
  userPosts: UserPost[];
  userAnalytics: UserAnalytics;
  billingRecords: BillingRecord[];
  applicationStatement: string;
}

export interface RoleRequest {
  id: string;
  userId: string;
  name: string;
  email: string;
  currentRole: string;
  requestedRole: string;
  reason: string;
  date: string;
  status: RequestStatus;
}

export interface Observer {
  id: string;
  name: string;
  organization: string;
  email: string;
  state: string;
  election: string;
  status: AccreditationStatus;
}

export interface InboxData {
  initialConversationId: string | null;
  conversations: Conversation[];
  messageDirectory: { name: string; title: string }[];
}

export interface PublisherData {
  adminPosts: AdminOwnPost[];
  politicians: Politician[];
  people: Pick<AdminUser, "id" | "name" | "role">[];
}

export interface NotificationCounts {
  pending: number;
  verifications: number;
}

export interface ReviewQueue<T> {
  requests: T[];
  statements: Record<string, string>;
}

export interface Role {
  name: string;
  viewUsers: boolean;
  editUsers: boolean;
  moderateContent: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  status: "Active" | "Offline";
  role: string;
  addedOn: string;
  lastActive: string;
}

export type BillingReview = "Approved" | "Pending" | "Rejected";

export type BillingPayment = "Paid" | "Refunded" | "Dispute";

export interface BillingRow {
  id: string;
  payer: string;
  type: string;
  amount: string;
  review: BillingReview;
  payment: BillingPayment;
  date: string;
}

export interface SettingsData {
  initialRoles: Role[];
  initialTeam: TeamMember[];
  billingRows: BillingRow[];
  notificationDefaults: { id: string; label: string; description: string; on: boolean }[];
}
