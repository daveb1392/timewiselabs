import { getTranslations } from "next-intl/server";
import { SITE } from "@/lib/constants";
import { ContactForm } from "./ContactForm";

export async function Inquiry() {
  const t = await getTranslations("ctaBanner");
  return (
    <section className="inquiry" id="contact">
      <div className="wrap">
        <div>
          <p className="kicker">{t("label")}</p>
          <h2 className="section-title">{t("title")}</h2>
          <p className="intro">{t("subtitle")}</p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
        <ContactForm compact />
      </div>
    </section>
  );
}
