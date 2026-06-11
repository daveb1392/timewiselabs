import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";

type ServiceKey = "dataAnalytics" | "aiConsulting";

const SERVICES: { key: ServiceKey; href: string }[] = [
  { key: "dataAnalytics", href: "/services/data-analytics" },
  { key: "aiConsulting", href: "/services/ai-consulting" },
];

export async function ServicesGrid() {
  const t = await getTranslations("services");

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="font-display text-3xl text-navy md:text-4xl">{t("sectionTitle")}</h2>
        <p className="mt-3 max-w-2xl text-text-mid">{t("sectionSubtitle")}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map(({ key, href }) => {
            const bullets = t.raw(`${key}.bullets`) as string[];
            return (
              <article
                key={key}
                className="flex flex-col rounded-xl border border-border bg-snow p-8 transition hover:border-navy/40 hover:shadow-sm"
              >
                <h3 className="font-display text-2xl text-navy">{t(`${key}.title`)}</h3>
                <p className="mt-3 text-text-mid">{t(`${key}.summary`)}</p>
                <ul className="mt-5 space-y-2 text-sm text-text-mid">
                  {bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  {t(`${key}.cta`)} <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
