"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Banknote, Calculator, ChartNoAxesCombined, ClipboardCheck, CreditCard, Database,
  FileText, ListChecks, Mail, PackageOpen, ReceiptText, ShoppingCart, Store,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useProjectInterest } from "./ProjectInterest";
import styles from "./Projects.module.css";

const workflows = [
  { id: "collections", icons: [ReceiptText, Banknote, ListChecks, Mail, ClipboardCheck] },
  { id: "quotes", icons: [ShoppingCart, FileText, Calculator, FileText, PackageOpen] },
  { id: "close", icons: [Database, Store, CreditCard, ChartNoAxesCombined, ListChecks] },
] as const;

function Node({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return <span className={styles.node}><Icon aria-hidden="true" size={21} />{text}</span>;
}

function Connectors({ split = false, alternate = false }: { split?: boolean; alternate?: boolean }) {
  const branches = [
    "M100 0 V8 Q100 21 115 21 H185 Q200 21 200 38 V44",
    "M300 0 V8 Q300 21 285 21 H215 Q200 21 200 38 V44",
  ];
  return (
    <svg className={styles.wires} viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true">
      <g transform={split ? "translate(0 44) scale(1 -1)" : undefined}>
        {branches.map((path, i) => (
          <path key={path} d={path} className={!split || i === Number(alternate) ? styles.active : undefined} />
        ))}
      </g>
    </svg>
  );
}

function Workflow({ id, icons }: (typeof workflows)[number]) {
  const t = useTranslations(`projects.${id}`);
  const [alternate, setAlternate] = useState(false);
  const interest = useProjectInterest();
  return (
    <section className={styles.row} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.copy}>
        <p className="kicker">{t("category")}</p>
        <h3 id={`${id}-title`}>{t("headline")}</h3>
        <p>{t("description")}</p>
        <a href="#contact" className="pill" onClick={() => interest?.select(t("topic"))}>{t("cta")}</a>
      </div>
      <div className={styles.graph}>
        <div className={styles.options} role="group" aria-label={t("condition")}>
          {["first", "second"].map((option, i) => (
            <button key={option} type="button" aria-pressed={Number(alternate) === i}
              onClick={() => setAlternate(i === 1)}>{t(option)}</button>
          ))}
        </div>
        <div key={Number(alternate)} className={styles.diagram}>
          <div className={styles.pair}>
            <Node text={t("inputA")} icon={icons[0]} />
            <Node text={t("inputB")} icon={icons[1]} />
          </div>
          <Connectors />
          <div className={styles.logic}><Node text={t("action")} icon={icons[2]} /></div>
          <Connectors split alternate={alternate} />
          <div className={styles.pair} data-alternate={alternate}>
            <Node text={t("outcomeA")} icon={icons[3]} />
            <Node text={t("outcomeB")} icon={icons[4]} />
          </div>
        </div>
        <p aria-live="polite" aria-atomic="true">{t(alternate ? "resultB" : "resultA")}</p>
      </div>
    </section>
  );
}

export function Projects() {
  const t = useTranslations("projects");
  const cases = useTranslations("caseStudies");
  return (
    <section className={`wrap ${styles.work}`} id="projects">
      <div className={styles.title}>
        <div>
          <p className="kicker">{t("label")}</p>
          <h2 className="section-title">{t("title")}</h2>
        </div>
        <Link className="text-link" href="/case-studies">{cases("viewAll")}</Link>
      </div>
      <nav className={styles.index} aria-label={t("label")}>
        {workflows.map(({id}) => <a key={id} href={`#${id}`}>{t(`${id}.short`)}</a>)}
        <a href="#farmapulso">{t("catalog")}</a>
      </nav>
      {workflows.map(workflow => <Workflow key={workflow.id} {...workflow} />)}
    </section>
  );
}
