import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Automation } from "./Automation";

// Simple Icons 13.21.0 (CC0). The labels describe tools used in development.
const tools = [
  ["claude", "Claude"],
  ["googlegemini", "Gemini"],
  ["perplexity", "Perplexity"],
  ["github", "GitHub"],
  ["openai", "OpenAI"],
];

export async function Hero() {
  const t = await getTranslations("hero");
  return (
    <>
      <section className="automation-hero">
        <div className="wrap hero-layout">
          <div className="pitch">
            <p className="kicker">{t("eyebrow")}</p>
            <h1>{t("title")}<br />{t("line")}</h1>
            <p className="intro">{t("subtitle")}</p>
            <div className="actions">
              <a className="pill" href="#contact">{t("ctaPrimary")}</a>
              <a className="text-link" href="#products">{t("ctaSecondary")}</a>
            </div>
          </div>
          <Automation />
        </div>
      </section>
      <div className="integrations">
        <div className="wrap">
          <p>{t("integrations")}</p>
          <ul>
            {tools.map(([slug, name]) => (
              <li key={slug}>
                <Image src={`/integrations/${slug}.svg`} width={30} height={30} alt="" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
