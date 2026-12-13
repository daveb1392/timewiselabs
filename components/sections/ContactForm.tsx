"use client";

import { useProjectInterest } from "./ProjectInterest";
import { useState } from "react";
import { useTranslations } from "next-intl";

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const interest = useProjectInterest();
  const t = useTranslations("contactPage.form");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (interest?.topic) {
      formData.set("topic", interest.topic);
    }
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      form.reset();
      interest?.select("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" onInput={() => {
      if (status === "success" || status === "error") setStatus("idle");
    }}>
      {interest?.topic && (
        <div className="topic">
          <span>{t("topic")} · {interest.topic}</span>
          <button type="button" onClick={() => interest.select("")}>{t("remove")}</button>
        </div>
      )}
      <Field name="name" label={t("name")} required />
      <Field name="email" type="email" label={t("email")} required />
      {!compact && <Field name="company" label={t("company")} />}
      {!compact && <Field name="country" label={t("country")} />}
      <label className="grid gap-1.5">
        <span className="text-sm font-medium text-text">{t("message")}</span>
        <textarea
          name="message"
          required
          rows={compact ? 3 : 5}
          className="rounded-md border border-border bg-white px-3 py-2 text-sm focus:border-navy focus:outline-none"
        />
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
      >
        {status === "submitting" ? t("submitting") : t("submit")}
      </button>
      {status === "success" && !interest?.topic && <p role="status" className="text-sm text-green-700">{t("success")}</p>}
      {status === "error" && <p role="alert" className="text-sm text-red-600">{t("error")}</p>}
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required = false,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-text">{label}</span>
      <input
        autoComplete={name === "company" ? "organization" : name === "country" ? "country-name" : name}
        name={name}
        type={type}
        required={required}
        className="rounded-md border border-border bg-white px-3 py-2 text-sm focus:border-navy focus:outline-none"
      />
    </label>
  );
}
