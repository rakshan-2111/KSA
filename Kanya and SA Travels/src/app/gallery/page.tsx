import type { Metadata } from "next";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Travel Photo Gallery — Kanyakumari, Kerala & Temples",
  description:
    "Explore high-resolution travel photographs of Kanyakumari sunrise, Thiruvalluvar Statue, Alleppey houseboats, Munnar tea estates, and Tamil Nadu temples.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
