import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";

type Item = { tag: string; title: string; body: string; cta: string };

export async function Resources() {
  const t = await getTranslations("resources");
  const items = t.raw("items") as Item[];

  return (
    <section className="bg-snow">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="font-display text-3xl text-navy md:text-4xl">{t("sectionTitle")}</h2>
        <p className="mt-3 max-w-2xl text-text-mid">{t("sectionSubtitle")}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-xl border border-border bg-white p-6 transition hover:border-navy/40 hover:shadow-sm"
            >
              <span className="self-start rounded-full bg-warm/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-navy">
                {item.tag}
              </span>
              <h3 className="mt-4 font-display text-xl text-navy">{item.title}</h3>
              <p className="mt-3 text-text-mid leading-relaxed">{item.body}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                {item.cta} <ArrowRight className="h-4 w-4" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
