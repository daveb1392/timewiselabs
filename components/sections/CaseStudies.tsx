import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";

type Item = { tag: string; title: string; body: string };

export async function CaseStudies({ showViewAll = true }: { showViewAll?: boolean }) {
  const t = await getTranslations("caseStudies");
  const items = t.raw("items") as Item[];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl text-navy md:text-4xl">{t("sectionTitle")}</h2>
            <p className="mt-3 max-w-2xl text-text-mid">{t("sectionSubtitle")}</p>
          </div>
          {showViewAll && (
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              {t("viewAll")} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-xl border border-border bg-snow p-6"
            >
              <span className="self-start rounded-full bg-navy/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-navy">
                {item.tag}
              </span>
              <h3 className="mt-4 font-display text-lg text-navy">{item.title}</h3>
              <p className="mt-3 text-sm text-text-mid leading-relaxed">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
