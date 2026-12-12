import { getTranslations } from "next-intl/server";

type Item = { question: string; answer: string };

export async function FAQ() {
  const t = await getTranslations("faq");
  const items = t.raw("items") as Item[];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1040px] px-6 py-20">
        <h2 className="section-title">{t("sectionTitle")}</h2>
        <div className="mt-10 border-b border-border">
          {items.map((item) => (
            <details
              key={item.question}
              className="group border-t border-border py-6"
            >
              <summary className="cursor-pointer list-none font-semibold text-lg text-navy">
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
