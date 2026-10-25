import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/constants";

type Card = { title: string; body: string };
type Step = { number: string; title: string; body: string };
type Tier = { name: string; price: string; detail: string };
type Faq = { question: string; answer: string };

const PATH = "/services/ai-training-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aiTrainingDataPage" });
  const tMeta = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `/${locale}${PATH}`,
      languages: {
        es: `/es${PATH}`,
        pt: `/pt${PATH}`,
        "x-default": `/es${PATH}`,
      },
    },
    openGraph: {
      type: "website",
      locale: tMeta("ogLocale"),
      siteName: tMeta("siteName"),
      url: `${SITE.url}/${locale}${PATH}`,
      title: t("metaTitle"),
      description: t("metaDescription"),
    },
  };
}

export default async function AiTrainingDataPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("aiTrainingDataPage");

  const sectors = t.raw("sectors") as Card[];
  const capabilities = t.raw("capabilities") as Card[];
  const steps = t.raw("steps") as Step[];
  const pricing = t.raw("pricing") as Tier[];
  const promises = t.raw("promises") as string[];
  const faqs = t.raw("faqs") as Faq[];

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t("serviceName"),
      description: t("metaDescription"),
      url: `${SITE.url}/${locale}${PATH}`,
      provider: { "@id": `${SITE.url}/#organization` },
      areaServed: ["PY", "AR", "BR"],
      inLanguage: locale,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-navy to-navy-mid text-white">
        <div className="mx-auto max-w-[1100px] px-6 py-24 md:py-28">
          <p className="text-xs font-semibold uppercase tracking-widest text-warm">{t("eyebrow")}</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight md:text-6xl">{t("title")}</h1>
          <p className="mt-6 max-w-2xl text-lg text-ice">{t("intro")}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              {t("ctaPrimary")}
            </Link>
            <a
              href="#how"
              className="rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              {t("ctaSecondary")}
            </a>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1100px] px-6 py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">{t("sectorsHeading")}</h2>
          <p className="mt-3 max-w-2xl text-text-mid">{t("sectorsIntro")}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {sectors.map((item) => (
              <article key={item.title} className="rounded-xl border border-border bg-snow p-6">
                <h3 className="font-display text-xl text-navy">{item.title}</h3>
                <p className="mt-3 text-text-mid">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl border-l-4 border-accent pl-4 text-sm text-text-mid">{t("sectorsNote")}</p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-snow">
        <div className="mx-auto max-w-[1100px] px-6 py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">{t("capabilitiesHeading")}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <article key={item.title} className="rounded-xl border border-border bg-white p-6">
                <h3 className="font-display text-xl text-navy">{item.title}</h3>
                <p className="mt-3 text-sm text-text-mid leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="how" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-[1100px] px-6 py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">{t("stepsHeading")}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="rounded-xl border border-border bg-snow p-6">
                <span className="font-display text-4xl text-accent/70">{step.number}</span>
                <h3 className="mt-3 font-display text-xl text-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-text-mid leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing and limits */}
      <section className="bg-snow">
        <div className="mx-auto max-w-[1100px] px-6 py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">{t("pricingHeading")}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pricing.map((tier) => (
              <article key={tier.name} className="rounded-xl border border-border bg-white p-6">
                <h3 className="font-display text-xl text-navy">{tier.name}</h3>
                <p className="mt-2 text-sm font-semibold text-accent">{tier.price}</p>
                <p className="mt-3 text-sm text-text-mid leading-relaxed">{tier.detail}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-xl border border-border bg-white p-6">
            <h3 className="font-display text-xl text-navy">{t("promisesHeading")}</h3>
            <ul className="mt-4 space-y-3">
              {promises.map((item) => (
                <li key={item} className="flex gap-3 text-text-mid">
                  <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[900px] px-6 py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">{t("faqHeading")}</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((item) => (
              <details key={item.question} className="group rounded-xl border border-border bg-snow p-5">
                <summary className="cursor-pointer list-none font-display text-lg text-navy">
                  <span className="flex items-start justify-between gap-4">
                    <span>{item.question}</span>
                    <span className="text-accent transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-text-mid leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy">
        <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
          <h2 className="font-display text-3xl text-white md:text-4xl">{t("ctaHeading")}</h2>
          <p className="mx-auto mt-4 max-w-xl text-ice">{t("ctaBody")}</p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-md bg-accent px-8 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            {t("ctaButton")}
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
