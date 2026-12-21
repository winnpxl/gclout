import {
  ReportQueue,
  type QueueProps,
} from "@/components/dashboard/ReportQueue";
export default function Page(props: QueueProps) {
  return <ReportQueue {...props} path="/dashboard/users/verifications/queue" />;
}
