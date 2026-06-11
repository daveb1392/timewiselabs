import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { getAllSlugs, getPost } from "@/lib/blog";
import { routing } from "@/i18n/routing";
import { CTABanner } from "@/components/sections/CTABanner";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllSlugs(locale).map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/${locale}/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getPost(locale, slug);
  if (!post) notFound();

  const t = await getTranslations("blog");
  const dateFormatter = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "es", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <article className="bg-white">
        <div className="mx-auto max-w-[760px] px-6 py-16">
          <Link href="/blog" className="text-sm font-semibold text-accent hover:text-accent-hover">
            {t("backToBlog")}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-text-light">
            <time dateTime={post.date}>{dateFormatter.format(new Date(post.date))}</time>
            <span>·</span>
            <span>
              {post.minRead} {t("minRead")}
            </span>
            {post.tags?.map((tag) => (
              <span key={tag} className="rounded-full bg-snow px-2 py-0.5 font-semibold uppercase text-navy">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-4 font-display text-4xl text-navy md:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg text-text-mid">{post.description}</p>
          <div className="prose mt-12">
            <MDXRemote
              source={post.content}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </div>
        </div>
      </article>
      <CTABanner />
    </>
  );
}
