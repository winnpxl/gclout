import type { QueueName } from "./reports";
export const queuePaths: Record<QueueName, string> = {
  "Unresolved reports": "/dashboard/content/review",
  "Overdue reviews": "/dashboard/content/review",
  "Pending verifications": "/dashboard/users/verifications/queue",
  "Flagged ads": "/dashboard/ads/review",
};
