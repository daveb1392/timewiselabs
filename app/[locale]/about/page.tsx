import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CTABanner } from "@/components/sections/CTABanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return { title: t("title"), description: t("lead") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("aboutPage");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <>
      <section className="bg-snow">
        <div className="mx-auto max-w-[900px] px-6 py-20">
          <h1 className="font-display text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-5 text-xl text-text-mid">{t("lead")}</p>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-[800px] px-6 py-20">
          <div className="space-y-5 text-text-mid">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed">{p}</p>
            ))}
          </div>
          <div className="mt-12 rounded-xl border border-border bg-snow p-6">
            <h3 className="font-display text-xl text-navy">{t("company.heading")}</h3>
            <p className="mt-3 text-sm text-text-mid">{t("company.name")}</p>
            <p className="text-sm text-text-mid">{t("company.ruc")}</p>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
