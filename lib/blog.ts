import { isPublishedUrl, publishedTranslations } from "./publication";
import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

const BLOG_ROOT = path.join(process.cwd(), "content", "blog");

export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  author?: string;
  tags?: string[];
  minRead?: number;
  translations?: Record<string, string>;
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  locale: string;
  content: string;
};

export function getAllSlugs(locale: string): string[] {
  const dir = path.join(BLOG_ROOT, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.(mdx|md)$/, ""));
}

export function getPost(locale: string, slug: string): BlogPost | null {
  if (!["es", "pt"].includes(locale) || !/^[a-z0-9-]+$/.test(slug) ||
    !isPublishedUrl(`/${locale}/blog/${slug}`)) return null;
  const dir = path.join(BLOG_ROOT, locale);
  const candidates = [path.join(dir, `${slug}.mdx`), path.join(dir, `${slug}.md`)];
  const filepath = candidates.find((p) => fs.existsSync(p));
  if (!filepath) return null;

  const raw = fs.readFileSync(filepath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = data as BlogFrontmatter;

  return {
    slug,
    locale,
    content,
    ...frontmatter,
    translations: publishedTranslations(frontmatter.translations),
    minRead: frontmatter.minRead ?? Math.max(1, Math.round(content.split(/\s+/).length / 200)),
  };
}

export function getAllPosts(locale: string): BlogPost[] {
  return getAllSlugs(locale)
    .map((slug) => getPost(locale, slug))
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
