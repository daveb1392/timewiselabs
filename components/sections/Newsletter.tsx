"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import styles from "./Newsletter.module.css";

export function Newsletter() {
  const t = useTranslations("newsletter");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending") return;
    const email = new FormData(event.currentTarget).get("email");
    setStatus("pending");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      setStatus(response.ok && result.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="newsletter" className={styles.section}>
      <div className={`wrap ${styles.inner}`}>
        <div>
          <p className="kicker">{t("label")}</p>
          <h2>{t("title")}</h2>
          <p>{t("body")}</p>
          <Link href="/blog/ai-agent-vs-workflow">{t("preview")}</Link>
        </div>
        <div>
          {status === "success" ? (
            <p role="status">{t("success")}</p>
          ) : (
            <form onSubmit={subscribe}>
              <input type="email" name="email" autoComplete="email" required maxLength={254}
                aria-label={t("email")} placeholder={t("placeholder")} readOnly={status === "pending"} />
              <button className="pill" type="submit" disabled={status === "pending"}>
                {t(status === "pending" ? "pending" : "submit")}
              </button>
            </form>
          )}
          {status === "error" && <p role="alert">{t("error")}</p>}
          <small>{t("consent")} <Link href="/privacy">{t("privacy")}</Link></small>
        </div>
      </div>
    </section>
  );
}
