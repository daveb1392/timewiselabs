import schedule from "./publication-schedule.json";
import { SITE } from "./constants";

const publicationDates: Record<string, string> = schedule;

/** Scheduled URLs remain unavailable until their timestamp, including direct requests. */
export function isPublishedUrl(href: string, now = Date.now()): boolean {
  const url = new URL(href, SITE.url);
  url.hash = "";
  url.search = "";
  const publishAt = publicationDates[url.href.replace(/\/$/, "")];
  return publishAt === undefined || Date.parse(publishAt) <= now;
}

export function publishedTranslations(translations?: Record<string, string>) {
  if (!translations) return undefined;
  return Object.fromEntries(Object.entries(translations).filter(([, url]) => isPublishedUrl(url)));
}
