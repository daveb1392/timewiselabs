import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/constants";

export async function Hero() {
  const t = await getTranslations("hero");

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-snow to-white">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t("eyebrow")}</p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-navy md:text-6xl">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-text-mid md:text-xl">{t("subtitle")}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={SITE.calendly}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            {t("ctaPrimary")}
          </a>
          <Link
            href="/services"
            className="rounded-md border border-border bg-white px-6 py-3 text-sm font-semibold text-navy hover:border-navy"
          >
            {t("ctaSecondary")}
          </Link>
        </div>
      </div>
    </section>
  );
}
