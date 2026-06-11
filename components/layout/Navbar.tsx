import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

import { SITE, NAV_KEYS, NAV_HREFS } from "@/lib/constants";

import { LanguageSwitcher } from "./LanguageSwitcher";

export async function Navbar() {
  const t = await getTranslations("nav");

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex h-20 w-full max-w-[1200px] items-center justify-between px-6">
        <Link href="/" className="font-display text-2xl text-navy">
          {SITE.name}
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_KEYS.filter((k) => k !== "home").map((key) => (
            <Link
              key={key}
              href={NAV_HREFS[key]}
              className="text-sm font-medium text-text-mid hover:text-navy"
            >
              {t(key)}
            </Link>
          ))}
          <LanguageSwitcher />
          <a
            href={SITE.calendly}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            {t("bookCall")}
          </a>
        </nav>
        <div className="md:hidden">
          <LanguageSwitcher compact />
        </div>
      </div>
    </header>
  );
}
