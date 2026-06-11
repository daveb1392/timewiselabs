import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CaseStudies } from "@/components/sections/CaseStudies";
import { CTABanner } from "@/components/sections/CTABanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "caseStudiesPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function CaseStudiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("caseStudiesPage");

  return (
    <>
      <section className="bg-snow">
        <div className="mx-auto max-w-[900px] px-6 py-20">
          <h1 className="font-display text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-text-mid">{t("subtitle")}</p>
        </div>
      </section>
      <CaseStudies showViewAll={false} />
      <CTABanner />
    </>
  );
}
