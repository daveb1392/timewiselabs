import { NextResponse } from "next/server";
import { createHash } from "node:crypto";

import { addToAudience, getResend, withResendRetry } from "@/lib/resend";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const field = (key: string) => typeof data?.[key] === "string" ? data[key].trim() : "";
    const name = field("name");
    const email = field("email").toLowerCase();
    const company = field("company");
    const country = field("country");
    const source = field("source") || "contact";
    const message = source === "anthropic-program"
      ? [
          field("background") && `Background: ${field("background")}`,
          field("motivation") && `Motivation: ${field("motivation")}`,
          field("linkedin") && `LinkedIn: ${field("linkedin")}`,
        ].filter(Boolean).join("\n\n")
      : field("message");

    if (!name || !email || !message || (source === "anthropic-program" &&
      (!country || !field("background") || !field("motivation")))) {
      return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
    }

    const resend = getResend();
    const to = process.env.CONTACT_FORM_TO ?? "hola@timewiselabs.io";

    if (resend) {
      const notification = {
        from: process.env.RESEND_FROM_ADDRESS || "Timewise Labs <hola@timewiselabs.io>",
        to,
        replyTo: email,
        subject: `[timewiselabs.io] ${source ?? "contact"} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          company ? `Company: ${company}` : null,
          country ? `Country: ${country}` : null,
          source ? `Source: ${source}` : null,
          "",
          message,
        ]
          .filter(Boolean)
          .join("\n"),
      };
      const idempotencyKey = `timewise-contact/${createHash("sha256")
        .update(JSON.stringify(notification)).digest("hex")}`;
      const { error } = await withResendRetry(() => resend.emails.send(
        notification, { idempotencyKey },
      ));
      if (error) throw new Error(`Contact email failed: ${error.message}`);

      // Preserve inquiry delivery if the contact service is temporarily unavailable.
      try {
        await addToAudience(email, name);
      } catch (error) {
        console.error("[contact] Audience sync failed after inquiry delivery", error);
      }
    } else {
      console.log("[contact] Resend not configured. Payload:", data);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] error", err);
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
