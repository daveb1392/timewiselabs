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

export async function addToAudience(email: string, name: string) {
  const resend = getResend();
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!resend || !audienceId) {
    console.error("[contact] Audience sync skipped: configure RESEND_API_KEY and RESEND_AUDIENCE_ID");
    return;
  }

  const [firstName, ...lastName] = name.trim().split(/\s+/);
  const { error } = await withResendRetry(() => resend.contacts.create({
    email,
    firstName,
    lastName: lastName.join(" "),
    // Existing audiences are now segments; keep the shared environment variable.
    segments: [{ id: audienceId }],
    // Do not explicitly reset an existing contact's unsubscribe preference.
  }));
  if (error) throw new Error(`Audience sync failed: ${error.message}`);
}
