import { ArrowUpRight, AudioLines, Pill, ReceiptText, Workflow, Database, ChartNoAxesCombined } from "lucide-react";
import { getTranslations } from "next-intl/server";

const products = [
  {name: "Asukeai", href: "https://www.asukeai.com.py", key: "events", Icon: AudioLines},
  {name: "FarmaPulso", href: "https://www.farmapulso.com", key: "prices", Icon: Pill},
];

const tools = [
  { key: "office", Icon: ReceiptText },
  { key: "operations", Icon: Workflow },
  { key: "platform", Icon: Database },
  { key: "insights", Icon: ChartNoAxesCombined },
] as const;

export async function Products() {
  const t = await getTranslations("products");
  return (
    <section id="products" className="portfolio">
      <div className="wrap">
        <p className="kicker">{t("label")}</p>
        <h2>{t("title")}</h2>
        <div className="pair">
          {products.map(({name, href, key, Icon}) => (
            <a key={key} className={key} href={href} target="_blank" rel="noreferrer">
              <h3><Icon size={32} />{name}<ArrowUpRight className="ml-auto" /></h3>
              <p>{t(key)}</p>
              <strong>{new URL(href).hostname.slice(4)}</strong>
            </a>
          ))}
        </div>
        <div className="business-tools">
          <div>
            <h2>{t("tools.title")}</h2>
            <p>{t("tools.lead")}</p>
          </div>
          <div>
            {tools.map(({ key, Icon }) => (
              <article key={key}>
                <Icon size={24} aria-hidden="true" />
                <div>
                  <h3>{t(`tools.${key}`)}</h3>
                  <p>{t(`tools.${key}Body`)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
