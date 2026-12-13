"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Barcode, Bot, Check, Database, History, Layers, ListFilter, ShieldCheck, Split } from "lucide-react";
import { useProjectInterest } from "./ProjectInterest";
import styles from "./Matching.module.css";

const stages = [Database, ListFilter, Barcode, ShieldCheck, History, Bot];

export function Matching() {
  const t = useTranslations("matching");
  const interest = useProjectInterest();
  const [stage, setStage] = useState(2);
  const [size, setSize] = useState(200);
  const same = size === 200;
  const Result = same ? Check : Split;
  return (
    <section id="farmapulso" className={styles.study}>
      <p className="kicker">{t("label")}</p>
      <h2>{t("title")}</h2>
      <div className={styles.layout}>
        <div>
          <ol>
            {stages.map((Icon, i) => (
              <li key={i}>
                <button type="button" aria-expanded={stage === i} aria-controls={`stage-${i}`} onClick={() => setStage(i)}>
                  <Icon size={20} aria-hidden="true" /> {t(`stages.${i}.title`)}
                </button>
                <div id={`stage-${i}`} hidden={stage !== i}>{t(`stages.${i}.body`)}</div>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.demo}>
          <div className={styles.caption}><Layers size={17} aria-hidden="true" />{t("demo")}</div>
          <div className={styles.listing}>
            <small>{t("a")}</small>
            <strong>{t("nameA")}</strong>
            <span>Gs. 35.000</span>
          </div>
          <div className={styles.listing}>
            <small>{t("b")}</small>
            <strong>{t("nameB", {size})}</strong>
            <span>Gs. 29.000</span>
          </div>
          <div className={styles.switch}>
            <span>{t("choose")}</span>
            <div role="group" aria-label={t("choose")}>
              {[200,100].map(ml => (
                <button key={ml} type="button" aria-pressed={size === ml} onClick={() => setSize(ml)}>{ml} ml</button>
              ))}
            </div>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div className={styles.verdict} data-match={same}>
              <Result size={18} aria-hidden="true" /> {t(same ? "same" : "different")}
            </div>
            <div className={styles.answer}>
              <strong><Bot aria-hidden="true" size={21} /> {t("question")}</strong>
              {t(same ? "compare" : "separate")}
            </div>
          </div>
        </div>
      </div>
      <a href="#contact" className="pill" onClick={() => interest?.select(t("topic"))}>{t("cta")}</a>
    </section>
  );
}
