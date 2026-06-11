import { NextResponse } from "next/server";

import { getResend } from "@/lib/resend";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, company, country, message, source } = data ?? {};

    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
    }

    const resend = getResend();
    const to = process.env.CONTACT_FORM_TO ?? "hola@timewiselabs.io";

    if (resend) {
      await resend.emails.send({
        from: "Timewise Labs <hola@timewiselabs.io>",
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
      });
    } else {
      console.log("[contact] Resend not configured. Payload:", data);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] error", err);
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
