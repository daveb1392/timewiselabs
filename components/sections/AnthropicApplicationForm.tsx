"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export function AnthropicApplicationForm() {
  const t = useTranslations("anthropicProgram.form");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, source: "anthropic-program" }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <Field name="name" label={t("name")} required />
      <Field name="email" type="email" label={t("email")} required />
      <Field name="country" label={t("country")} required />
      <TextareaField name="background" label={t("background")} required rows={3} />
      <Field name="linkedin" label={t("linkedin")} />
      <TextareaField name="motivation" label={t("motivation")} required rows={4} />
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover disabled:opacity-60"
      >
        {status === "submitting" ? t("submitting") : t("submit")}
      </button>
      {status === "success" && <p className="text-sm text-green-700">{t("success")}</p>}
      {status === "error" && <p className="text-sm text-red-600">{t("error")}</p>}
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
        name={name}
        type={type}
        required={required}
        className="rounded-md border border-border bg-white px-3 py-2 text-sm focus:border-navy focus:outline-none"
      />
    </label>
  );
}

function TextareaField({
  name,
  label,
  rows = 3,
  required = false,
}: {
  name: string;
  label: string;
  rows?: number;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-text">{label}</span>
      <textarea
        name={name}
        required={required}
        rows={rows}
        className="rounded-md border border-border bg-white px-3 py-2 text-sm focus:border-navy focus:outline-none"
      />
    </label>
  );
}
