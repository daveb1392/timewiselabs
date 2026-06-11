import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AnthropicApplicationForm } from "@/components/sections/AnthropicApplicationForm";

type ValueItem = { title: string; body: string };
type StepItem = { title: string; body: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "anthropicProgram" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `/${locale}/anthropic-program`,
      languages: {
        es: "/es/anthropic-program",
        pt: "/pt/anthropic-program",
        "x-default": "/es/anthropic-program",
      },
    },
  };
}

export default async function AnthropicProgramPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("anthropicProgram");

  const value = t.raw("value") as ValueItem[];
  const expect = t.raw("expect") as string[];
  const steps = t.raw("steps") as StepItem[];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy to-navy-mid text-white">
        <div className="mx-auto max-w-[1100px] px-6 py-24 md:py-32">
          <p className="text-xs font-semibold uppercase tracking-widest text-warm">{t("eyebrow")}</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ice md:text-xl">{t("subtitle")}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#apply"
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              {t("ctaPrimary")}
            </a>
            <a
              href="#how"
              className="rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              {t("ctaSecondary")}
            </a>
          </div>
        </div>
      </section>

      {/* Value */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1100px] px-6 py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">{t("valueHeading")}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {value.map((item) => (
              <article key={item.title} className="rounded-xl border border-border bg-snow p-6">
                <h3 className="font-display text-xl text-navy">{item.title}</h3>
                <p className="mt-3 text-text-mid">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Expectations */}
      <section className="bg-snow">
        <div className="mx-auto max-w-[900px] px-6 py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">{t("expectHeading")}</h2>
          <ul className="mt-8 space-y-4">
            {expect.map((item) => (
              <li key={item} className="flex gap-3 text-text-mid">
                <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why */}
      <section className="bg-white">
        <div className="mx-auto max-w-[900px] px-6 py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">{t("whyHeading")}</h2>
          <p className="mt-6 text-lg text-text-mid leading-relaxed">{t("why")}</p>
        </div>
      </section>

      {/* Steps */}
      <section id="how" className="bg-snow">
        <div className="mx-auto max-w-[1100px] px-6 py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">{t("stepsHeading")}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.title} className="rounded-xl border border-border bg-white p-6">
                <h3 className="font-display text-lg text-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-text-mid">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="bg-white">
        <div className="mx-auto grid max-w-[1100px] gap-12 px-6 py-20 md:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-display text-3xl text-navy md:text-4xl">{t("applyHeading")}</h2>
            <p className="mt-4 text-lg text-text-mid">{t("applySubheading")}</p>
          </div>
          <div className="rounded-xl border border-border bg-snow p-8">
            <AnthropicApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
