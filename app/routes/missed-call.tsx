import { MissedCall } from "~/components/ui/MissedCall";

export const meta = () => [{ title: "Missed call | Pikup" }, { name: "robots", content: "noindex, follow" }];

export default function NotFound() {
  return <MissedCall />;
}
