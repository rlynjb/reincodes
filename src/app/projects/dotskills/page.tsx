import type { Metadata } from "next";
import PrivateProjectNotice from "@/components/PrivateProjectNotice";

export const metadata: Metadata = {
  title: "Private Project | Reincodes",
  description: "Detailed project materials are not publicly available.",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <PrivateProjectNotice />;
}
