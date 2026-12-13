import { Resend } from "resend";

let cached: Resend | null = null;

export function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!cached) cached = new Resend(process.env.RESEND_API_KEY);
  return cached;
}

export async function withResendRetry<T extends { error: { statusCode?: number | null } | null }>(
  operation: () => Promise<T>,
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    const result = await operation();
    const status = result.error?.statusCode;
    if (attempt >= 3 || (status !== 429 && status !== 500)) return result;
    await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** attempt));
  }
}

export async function subscribeToNewsletter(email: string) {
  const resend = getResend();
  const segmentId = process.env.RESEND_AUDIENCE_ID;
  if (!resend || !segmentId) throw new Error("Newsletter unavailable");

  // The installed SDK embeds the email directly in the URL.
  const existing = await withResendRetry(() =>
    resend.contacts.get({ email: encodeURIComponent(email) }),
  );
  if (existing.error) {
    if (existing.error.statusCode !== 404) throw new Error("Contact lookup failed");
    const created = await withResendRetry(() =>
      resend.contacts.create({ email, segments: [{ id: segmentId }] }),
    );
    if (created.error) throw new Error("Contact creation failed");
    return;
  }

  // Preserve global opt-outs and never disclose membership to the browser.
  if (existing.data.unsubscribed) return;
  const contactId = existing.data.id;
  const result = await withResendRetry(() =>
    resend.contacts.segments.add({ contactId, segmentId }),
  );
  if (result.error) throw new Error("Segment update failed");
}
