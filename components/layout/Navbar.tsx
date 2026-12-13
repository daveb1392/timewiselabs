import { getTranslations } from "next-intl/server";
import { Orbit } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SITE, NAV_HREFS } from "@/lib/constants";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export async function Navbar() {
  const t = await getTranslations("nav");
  const links = (["projects", "services", "products", "about"] as const).map(key => (
    <Link key={key} href={NAV_HREFS[key]}>{t(key)}</Link>
  ));
  return (
    <header className="site-head">
      <div className="wrap">
        <Link href="/" className="wordmark"><Orbit />{SITE.name}</Link>
        <nav className="hidden lg:flex">{links}</nav>
        <div className="flex items-center gap-5">
          <LanguageSwitcher />
          <Link href="/#contact" className="pill booking">
            {t("bookCall")}
          </Link>
          <MobileMenu label={t("menu")}>
            {links}
            <Link href="/contact">{t("contact")}</Link>
            <Link href="/blog">{t("blog")}</Link>
            <Link href="/#newsletter">Newsletter</Link>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
