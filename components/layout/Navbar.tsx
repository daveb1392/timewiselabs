import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Orbit } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SITE, NAV_HREFS } from "@/lib/constants";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export async function Navbar() {
  const t = await getTranslations("nav");
  const links = (["services", "products", "about", "blog"] as const).map(key => (
    <Link key={key} href={NAV_HREFS[key]}>{t(key)}</Link>
  ));
  return (
    <header className="site-head">
      <div className="wrap">
        <Link href="/" className="wordmark"><Orbit />{SITE.name}</Link>
        <nav className="hidden lg:flex">{links}</nav>
        <div className="flex items-center gap-5">
          <LanguageSwitcher />
          <a href={SITE.calendly} target="_blank" rel="noreferrer" className="pill booking">
            {t("bookCall")} <ArrowUpRight size={17} />
          </a>
          <MobileMenu label={t("menu")}>
            {links}
            <Link href="/contact">{t("contact")}</Link>
            <a href={SITE.calendly}>{t("bookCall")}</a>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
