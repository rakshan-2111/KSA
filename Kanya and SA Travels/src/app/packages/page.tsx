import type { Metadata } from "next";
import { PackagesExplorer } from "@/components/PackagesExplorer";

export const metadata: Metadata = {
  title: "Kanyakumari, Tamil Nadu & Kerala Tour Packages",
  description:
    "Browse family, honeymoon, pilgrimage, and group tour packages from Kanyakumari to Rameswaram, Madurai, Munnar, Alleppey, Kovalam, and Kodaikanal.",
  keywords: [
    "Kanyakumari tour packages",
    "Kanyakumari Madurai Rameswaram package",
    "Kerala honeymoon package from Kanyakumari",
  ],
};

export default function PackagesPage() {
  return <PackagesExplorer />;
}
