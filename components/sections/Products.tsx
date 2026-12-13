import { Matching } from "./Matching";
import Image from "next/image";
import { ReceiptText, Workflow, Database, ChartNoAxesCombined } from "lucide-react";
import { getTranslations } from "next-intl/server";

const products = [
  {name: "Asukeai", href: "https://www.asukeai.com.py", key: "events", image: "/asukeai.webp"},
  {name: "FarmaPulso", href: "https://www.farmapulso.com", key: "prices", image: "/farmapulso.webp"},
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
          {products.map(({name, href, key, image}) => (
            <a key={key} className={key} href={href} target="_blank" rel="noreferrer">
              <Image src={image} width={1080} height={560} alt="" unoptimized />
              <h3>{name}</h3>
              <p>{t(key)}</p>
              <strong>{new URL(href).hostname.slice(4)}</strong>
            </a>
          ))}
        </div>
        <Matching />
        <div className="business-tools">
          <div>
            <h2>{t("tools.title")}</h2>
            <p>{t("tools.lead")}</p>
            <ul className="tool-marks">
              {["WhatsApp", "Google Cloud", "Snowflake", "dbt"].map(name => (
                <li key={name}>
                  <Image src={`/integrations/${name.toLowerCase().replace(" ", "")}.svg`} alt="" width={19} height={19} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <div>
            {tools.map(({ key, Icon }) => (
              <details key={key}>
                <summary>
                  <Icon size={24} aria-hidden="true" />
                  <span>{t(`tools.${key}`)}</span>
                </summary>
                <p>{t(`tools.${key}Body`)}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
