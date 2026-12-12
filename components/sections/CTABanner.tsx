import { getTranslations } from "next-intl/server";

import { SITE } from "@/lib/constants";

export async function CTABanner() {
  const t = await getTranslations("ctaBanner");

  return (
    <section className="closing">
      <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
        <h2 className="section-title">{t("title")}</h2>
        <p className="mx-auto mt-4 max-w-xl text-text-mid">{t("subtitle")}</p>
        <a
          href={SITE.calendly}
          target="_blank"
          rel="noreferrer"
          className="pill mt-8"
        >
          {t("cta")}
        </a>
      </div>
    </section>
  );
}
