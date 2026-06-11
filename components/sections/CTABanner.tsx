import { getTranslations } from "next-intl/server";

import { SITE } from "@/lib/constants";

export async function CTABanner() {
  const t = await getTranslations("ctaBanner");

  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
        <h2 className="font-display text-3xl text-white md:text-4xl">{t("title")}</h2>
        <p className="mx-auto mt-4 max-w-xl text-ice">{t("subtitle")}</p>
        <a
          href={SITE.calendly}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block rounded-md bg-accent px-8 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
        >
          {t("cta")}
        </a>
      </div>
    </section>
  );
}
