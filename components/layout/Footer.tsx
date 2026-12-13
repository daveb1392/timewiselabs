import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { SITE, NAV_KEYS, NAV_HREFS, SERVICES } from "@/lib/constants";

export async function Footer() {
  const t = await getTranslations("footer");
  const newsletter = await getTranslations("newsletter");
  const tNav = await getTranslations("nav");
  const tServices = await getTranslations("services");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-snow">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <Link href="/" className="font-display text-2xl text-navy">
            {SITE.name}
          </Link>
          <p className="mt-3 max-w-xs text-sm text-text-mid">{t("tagline")}</p>
        </div>
        <div className="grid gap-3 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-light">{t("navHeading")}</p>
          {NAV_KEYS.filter(key => key !== "projects").map((key) => (
            <Link key={key} href={NAV_HREFS[key]} className="text-text-mid hover:text-navy">
              {tNav(key)}
            </Link>
          ))}
        </div>
        <div className="grid content-start gap-3 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-light">{t("servicesHeading")}</p>
          {SERVICES.map(({ key, href }) => (
            <Link key={key} href={href} className="text-text-mid hover:text-navy">
              {tServices(`${key}.title`)}
            </Link>
          ))}
        </div>
        <div className="grid gap-3 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-light">{t("contactHeading")}</p>
          <a href={`mailto:${SITE.email}`} className="text-text-mid hover:text-navy">
            {SITE.email}
          </a>
          <Link href="/#newsletter" className="text-text-mid hover:text-navy">{newsletter("label")}</Link>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-text-light">{t("legalHeading")}</p>
          <Link href="/privacy" className="text-text-mid hover:text-navy">{t("privacy")}</Link>
          <Link href="/terms" className="text-text-mid hover:text-navy">{t("terms")}</Link>
        </div>
      </div>
      <div className="border-t border-border px-6 py-6 text-center text-xs text-text-light">
        {t("copyright", { year })}
      </div>
    </footer>
  );
}
