import { getTranslations } from "next-intl/server";

export async function TrustBar() {
  const t = await getTranslations("trustBar");
  const logos = t.raw("logos") as string[];

  return (
    <section className="border-y border-border bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-text-light">
          {t("label")}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((logo) => (
            <span
              key={logo}
              className="font-display text-xl tracking-tight text-text-light/80 grayscale transition hover:text-navy"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
