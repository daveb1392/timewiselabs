import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Hero() {
  const t = await getTranslations("hero");
  return (
    <section className="orbit">
      <div className="wrap hero-layout">
        <div className="pitch">
          <p className="kicker"><i />{t("eyebrow")}</p>
          <h1>{t("title")}<br />{t("line")}<br /><span>{t("region")}</span></h1>
          <p className="intro">{t("subtitle")}</p>
          <div className="actions">
            <Link className="pill" href="/contact">{t("ctaPrimary")} <ArrowUpRight size={19} /></Link>
            <a className="pill outline-btn" href="#projects">{t("ctaSecondary")} <ArrowDown size={17} /></a>
          </div>
        </div>
        <div className="earth" aria-hidden="true">
          <Image src="/latam.webp" width={1440} height={1440} unoptimized preload alt="" />
          <span>Asunción, PY</span>
        </div>
      </div>
    </section>
  );
}
