import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

export async function CTABanner() {
  const t = await getTranslations("ctaBanner");

  return (
    <section className="closing">
      <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
        <h2 className="section-title">{t("title")}</h2>
        <p className="mx-auto mt-4 max-w-xl text-text-mid">{t("subtitle")}</p>
        <Link href="/contact"
          className="pill mt-8"
        >
          {t("cta")}
        </Link>
      </div>
    </section>
  );
}
