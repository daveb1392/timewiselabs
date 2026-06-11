import { getTranslations } from "next-intl/server";

type Step = { number: string; title: string; body: string };

export async function Process() {
  const t = await getTranslations("process");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <h2 className="font-display text-3xl text-navy md:text-4xl">{t("sectionTitle")}</h2>
        <p className="mt-3 max-w-2xl text-text-mid">{t("sectionSubtitle")}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-xl border border-border bg-snow p-6"
            >
              <span className="font-display text-4xl text-accent/70">{step.number}</span>
              <h3 className="mt-3 font-display text-xl text-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-text-mid leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
