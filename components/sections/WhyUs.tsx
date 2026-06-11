import { getTranslations } from "next-intl/server";

type Item = { title: string; body: string };

export async function WhyUs() {
  const t = await getTranslations("whyUs");
  const items = t.raw("items") as Item[];

  return (
    <section className="bg-snow">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="font-display text-3xl text-navy md:text-4xl">{t("sectionTitle")}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="rounded-xl border border-border bg-white p-6">
              <h3 className="font-display text-lg text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-text-mid">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
