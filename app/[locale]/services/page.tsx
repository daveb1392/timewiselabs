import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CTABanner } from "@/components/sections/CTABanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicesPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("servicesPage");

  return (
    <>
      <section className="bg-snow">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <h1 className="font-display text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 max-w-2xl text-lg text-text-mid">{t("subtitle")}</p>
        </div>
      </section>
      <ServicesGrid />
      <CTABanner />
    </>
  );
}
