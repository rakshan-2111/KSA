import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";
import { TOUR_PACKAGES } from "@/data/packages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/packages`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/vehicles`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/destinations`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const packageRoutes: MetadataRoute.Sitemap = TOUR_PACKAGES.map((pkg) => ({
    url: `${base}/packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...packageRoutes];
}
