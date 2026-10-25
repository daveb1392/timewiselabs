import type { MetadataRoute } from "next";

import { SITE } from "@/lib/constants";
import { routing } from "@/i18n/routing";
import { getAllSlugs } from "@/lib/blog";

const staticRoutes = [
  "",
  "/services",
  "/services/data-analytics",
  "/services/ai-consulting",
  "/services/ai-training-data",
  "/about",
  "/contact",
  "/anthropic-program",
  "/case-studies",
  "/resources",
  "/blog",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticRoutes) {
      entries.push({
        url: `${SITE.url}/${locale}${path}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: path === "" ? 1 : 0.7,
      });
    }
    for (const slug of getAllSlugs(locale)) {
      entries.push({
        url: `${SITE.url}/${locale}/blog/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      });
    }
  }

  return entries;
}
