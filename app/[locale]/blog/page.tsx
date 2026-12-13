import { Newsletter } from "@/components/sections/Newsletter";
export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { getAllPosts } from "@/lib/blog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return { title: t("indexTitle"), description: t("indexSubtitle") };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const posts = getAllPosts(locale);
  const dateFormatter = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "es", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <section className="bg-snow">
        <div className="mx-auto max-w-[900px] px-6 py-20">
          <h1 className="font-display text-4xl text-navy md:text-5xl">{t("indexTitle")}</h1>
          <p className="mt-4 text-lg text-text-mid">{t("indexSubtitle")}</p>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-[900px] px-6 py-16">
          <div className="space-y-6">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="rounded-xl border border-border bg-snow p-6 transition hover:border-navy/40 hover:shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-text-light">
                  <time dateTime={post.date}>{dateFormatter.format(new Date(post.date))}</time>
                  <span>·</span>
                  <span>
                    {post.minRead} {t("minRead")}
                  </span>
                  {post.tags?.map((tag) => (
                    <span key={tag} className="rounded-full bg-white px-2 py-0.5 font-semibold uppercase text-navy">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="mt-3 font-display text-2xl text-navy">
                  <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-text-mid">{post.description}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-block text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  {t("readMore")}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
