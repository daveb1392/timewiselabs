import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import schedule from "@/lib/publication-schedule.json";
import { SITE } from "@/lib/constants";

export const dynamic = "force-dynamic";

function authorized(request: Request): boolean {
  const token = process.env.BLOG_PUBLISH_TOKEN;
  if (!token) return false;
  const supplied = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${token}`);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

function status() {
  const now = Date.now();
  const posts = Object.entries(schedule)
    .filter(([url]) => new URL(url).origin === new URL(SITE.url).origin)
    .map(([url, publishAt]) => ({
      url, publishAt, status: Date.parse(publishAt) <= now ? "available" : "scheduled",
    }))
    .sort((a, b) => Date.parse(a.publishAt) - Date.parse(b.publishAt));
  return {
    site: SITE.name,
    timezone: "America/Asuncion",
    checkedAt: new Date(now).toISOString(),
    nextPublication: posts.find((post) => post.status === "scheduled")?.publishAt ?? null,
    available: posts.filter((post) => post.status === "available").length,
    scheduled: posts.filter((post) => post.status === "scheduled").length,
    posts,
  };
}

const headers = { "Cache-Control": "no-store" };

export async function GET(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers });
  return NextResponse.json(status(), { headers });
}

/** Idempotent refresh for cron/agents; release dates remain the source of truth. */
export async function POST(request: Request) {
  if (!authorized(request)) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers });
  let body;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400, headers });
  }
  if (body?.action !== "refresh") {
    return NextResponse.json({ error: "unsupported_action", allowed: ["refresh"] }, { status: 400, headers });
  }
  const result = status();
  for (const post of result.posts) {
    if (post.status === "available") revalidatePath(new URL(post.url).pathname);
  }
  for (const path of ["/blog", "/es/blog", "/pt/blog", "/sitemap.xml"]) revalidatePath(path);
  return NextResponse.json({ ...result, refreshed: true }, { headers });
}
