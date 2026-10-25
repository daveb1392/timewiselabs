import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";

type Step = { title: string; body: string };

export async function AiTrainingData() {
  const t = await getTranslations("aiTrainingData");
  const steps = t.raw("steps") as Step[];

  return (
    <section id="ai-training-data" className="scroll-mt-24 bg-snow">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t("eyebrow")}</p>
          <h2 className="mt-3 font-display text-3xl text-navy md:text-4xl">{t("title")}</h2>
          <p className="mt-4 max-w-xl text-text-mid">{t("body")}</p>
          <Link
            href="/services/ai-training-data"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            {t("cta")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ol className="grid gap-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-xl border border-border bg-white p-5">
              <span className="font-display text-2xl text-accent/70">0{index + 1}</span>
              <div>
                <p className="font-display text-lg text-navy">{step.title}</p>
                <p className="mt-1 text-sm text-text-mid leading-relaxed">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
