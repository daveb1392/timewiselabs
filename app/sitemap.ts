export const dynamic = "force-dynamic";

import type { MetadataRoute } from "next";

import { SITE } from "@/lib/constants";
import { routing } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";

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
    for (const post of getAllPosts(locale)) {
      entries.push({
        url: `${SITE.url}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        ...(post.translations ? { alternates: { languages: post.translations } } : {}),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      });
    }
  }

  return entries;
}
