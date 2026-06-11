import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ContactForm } from "@/components/sections/ContactForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contactPage");

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1100px] gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="font-display text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-text-mid">{t("subtitle")}</p>
          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
        <aside className="rounded-xl border border-border bg-snow p-8">
          <h2 className="font-display text-xl text-navy">{t("alternative.heading")}</h2>
          <a
            href={`mailto:${t("alternative.email")}`}
            className="mt-3 inline-block text-accent hover:text-accent-hover"
          >
            {t("alternative.email")}
          </a>
        </aside>
      </div>
    </section>
  );
}
