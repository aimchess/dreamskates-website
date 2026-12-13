const RESEND_API_URL = "https://api.resend.com/emails";

export interface SendEmailOptions {
  subject: string;
  html: string;
  replyTo?: string;
  to?: string;
}

/**
 * Sends a notification email via the Resend REST API.
 * Never throws so form submissions always succeed even if email delivery fails.
 */
export async function sendResendEmail({
  subject,
  html,
  replyTo,
  to,
}: SendEmailOptions): Promise<{ success: boolean; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY is not configured; skipping email.");
    return { success: false, error: "RESEND_API_KEY missing" };
  }

  const recipient = to || process.env.ADMIN_EMAIL || "dreamskatesacademy@gmail.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "DreamSkates Academy <onboarding@resend.dev>";

  try {
    const payload: Record<string, any> = {
      from: fromEmail,
      to: [recipient],
      subject,
      html,
    };

    if (replyTo && replyTo.includes("@")) {
      payload.reply_to = replyTo;
    }

    const res = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error("Resend API error:", res.status, data);
      return { success: false, error: data?.message || `HTTP ${res.status}` };
    }

    return { success: true, id: data?.id };
  } catch (err: any) {
    console.error("Resend request failed:", err?.message || err);
    return { success: false, error: err?.message || "Network error" };
  }
}

export function escapeHtml(str: string | number | undefined | null): string {
  if (str === undefined || str === null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
