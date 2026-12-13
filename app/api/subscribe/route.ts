import { NextResponse } from "next/server";
import { subscribeToNewsletter } from "@/lib/resend";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  try {
    await subscribeToNewsletter(email);
    return NextResponse.json({ success: true });
  } catch {
    console.error("[subscribe] Could not save newsletter request");
    return NextResponse.json({ error: "subscription_failed" }, { status: 503 });
  }
}
