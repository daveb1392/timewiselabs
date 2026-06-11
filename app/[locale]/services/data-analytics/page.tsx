import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CTABanner } from "@/components/sections/CTABanner";
import { SITE } from "@/lib/constants";

type Section = { heading: string; items: string[] };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "dataAnalyticsPage" });
  return { title: t("title"), description: t("intro") };
}

export default async function DataAnalyticsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dataAnalyticsPage");
  const sections = t.raw("sections") as Section[];

  return (
    <>
      <section className="bg-snow">
        <div className="mx-auto max-w-[900px] px-6 py-20">
          <h1 className="font-display text-4xl text-navy md:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-lg text-text-mid">{t("intro")}</p>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-[900px] px-6 py-20">
          {sections.map((s) => (
            <div key={s.heading} className="mt-10 first:mt-0">
              <h2 className="font-display text-2xl text-navy md:text-3xl">{s.heading}</h2>
              <ul className="mt-5 space-y-3">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-3 text-text-mid">
                    <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="mt-12 rounded-xl border border-border bg-snow p-6">
            <a
              href={SITE.calendly}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              {t("cta")}
            </a>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
