import { getTranslations } from "next-intl/server";

type Item = { question: string; answer: string };

export async function FAQ() {
  const t = await getTranslations("faq");
  const items = t.raw("items") as Item[];

  return (
    <section className="bg-snow">
      <div className="mx-auto max-w-[900px] px-6 py-20">
        <h2 className="font-display text-3xl text-navy md:text-4xl">{t("sectionTitle")}</h2>
        <div className="mt-10 space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-border bg-white p-5"
            >
              <summary className="cursor-pointer list-none font-display text-lg text-navy">
                <span className="flex items-start justify-between gap-4">
                  <span>{item.question}</span>
                  <span className="text-accent transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-text-mid leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
