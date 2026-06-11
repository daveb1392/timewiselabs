import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacyPage" });
  return { title: t("title") };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacyPage");

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[800px] px-6 py-20">
        <h1 className="font-display text-4xl text-navy">{t("title")}</h1>
        <p className="mt-2 text-sm text-text-light">{t("lastUpdated")}</p>
        <p className="mt-8 text-text-mid leading-relaxed">{t("body")}</p>
      </div>
    </section>
  );
}
