/**
 * Contact-form email delivery.
 *
 * Supports three providers, auto-detected from environment variables in this
 * order of preference. The first one that is configured wins:
 *
 *   1. Resend       -> RESEND_API_KEY
 *   2. Web3Forms    -> WEB3FORMS_ACCESS_KEY
 *   3. SMTP         -> SMTP_HOST + SMTP_USER + SMTP_PASS  (Nodemailer, e.g. Gmail App Password)
 *
 * If none are configured the message is still accepted and stored in memory,
 * but `sendContactEmail` reports delivered:false so the UI can fall back to a
 * mailto: link instead of pretending it was sent.
 */

export interface ContactMessage {
  name: string;
  email: string;
  text: string;
  date: string;
}

export interface MailResult {
  delivered: boolean;
  provider: "resend" | "web3forms" | "smtp" | "none";
  error?: string;
}

const DEFAULT_TO = "joshuacolaco321@gmail.com";

function contactTo(): string {
  return process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildText(m: ContactMessage): string {
  return [
    `New message from your portfolio contact form`,
    ``,
    `Name:  ${m.name}`,
    `Email: ${m.email}`,
    `Date:  ${m.date}`,
    ``,
    `Message:`,
    m.text,
  ].join("\n");
}

function buildHtml(m: ContactMessage): string {
  const name = escapeHtml(m.name);
  const email = escapeHtml(m.email);
  const text = escapeHtml(m.text).replace(/\n/g, "<br />");
  const date = escapeHtml(m.date);

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#0b0b0b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#131313;border:1px solid #2a2a2a;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="padding:22px 26px;border-bottom:1px solid #2a2a2a;">
          <div style="font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#dc143c;font-weight:700;">Portfolio Contact</div>
          <div style="font-size:19px;font-weight:800;color:#ffffff;margin-top:6px;">New message from ${name}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:22px 26px;color:#e5e2e1;font-size:14px;line-height:1.65;">
          <p style="margin:0 0 6px;"><strong style="color:#ffffff;">Name:</strong> ${name}</p>
          <p style="margin:0 0 6px;"><strong style="color:#ffffff;">Email:</strong>
            <a href="mailto:${email}" style="color:#ffb77b;text-decoration:none;">${email}</a></p>
          <p style="margin:0 0 18px;color:#8a8a8a;font-size:12px;">Received ${date}</p>
          <div style="border-left:3px solid #dc143c;padding:2px 0 2px 16px;color:#e5e2e1;">${text}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 26px;background:#0f0f0f;border-top:1px solid #2a2a2a;">
          <a href="mailto:${email}" style="display:inline-block;background:#dc143c;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:10px 18px;border-radius:999px;">Reply to ${name}</a>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/** Which provider (if any) is wired up right now. */
export function activeProvider(): MailResult["provider"] {
  if (process.env.RESEND_API_KEY?.trim()) return "resend";
  if (process.env.WEB3FORMS_ACCESS_KEY?.trim()) return "web3forms";
  if (
    process.env.SMTP_HOST?.trim() &&
    process.env.SMTP_USER?.trim() &&
    process.env.SMTP_PASS?.trim()
  ) {
    return "smtp";
  }
  return "none";
}

async function sendWithResend(m: ContactMessage): Promise<MailResult> {
  const apiKey = process.env.RESEND_API_KEY!.trim();
  const from =
    process.env.RESEND_FROM?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [contactTo()],
      reply_to: m.email,
      subject: `Portfolio inquiry from ${m.name}`,
      text: buildText(m),
      html: buildHtml(m),
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    return {
      delivered: false,
      provider: "resend",
      error: `HTTP ${res.status} ${detail.slice(0, 200)}`,
    };
  }
  return { delivered: true, provider: "resend" };
}

async function sendWithWeb3Forms(m: ContactMessage): Promise<MailResult> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY!.trim();

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Portfolio inquiry from ${m.name}`,
      from_name: "Portfolio Contact Form",
      name: m.name,
      email: m.email,
      replyto: m.email,
      message: buildText(m),
    }),
  });

  const data: any = await res.json().catch(() => ({}));

  if (!res.ok || data?.success === false) {
    return {
      delivered: false,
      provider: "web3forms",
      error: `HTTP ${res.status} ${JSON.stringify(data).slice(0, 200)}`,
    };
  }
  return { delivered: true, provider: "web3forms" };
}

async function sendWithSmtp(m: ContactMessage): Promise<MailResult> {
  const nodemailer: any = await import("nodemailer");

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST!.trim(),
    port: Number(process.env.SMTP_PORT || 587),
    secure:
      String(process.env.SMTP_SECURE || "").toLowerCase() === "true" ||
      Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER!.trim(),
      pass: process.env.SMTP_PASS!,
    },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM?.trim() || process.env.SMTP_USER!.trim(),
    to: contactTo(),
    replyTo: m.email,
    subject: `Portfolio inquiry from ${m.name}`,
    text: buildText(m),
    html: buildHtml(m),
  });

  return { delivered: true, provider: "smtp" };
}

/**
 * Attempt to deliver a contact message. Never throws — always resolves with a
 * result object so the HTTP handler can respond appropriately.
 */
export async function sendContactEmail(m: ContactMessage): Promise<MailResult> {
  const provider = activeProvider();

  if (provider === "none") {
    return {
      delivered: false,
      provider: "none",
      error:
        "No email provider configured. Set RESEND_API_KEY, WEB3FORMS_ACCESS_KEY, or SMTP_HOST/SMTP_USER/SMTP_PASS.",
    };
  }

  try {
    if (provider === "resend") return await sendWithResend(m);
    if (provider === "web3forms") return await sendWithWeb3Forms(m);
    return await sendWithSmtp(m);
  } catch (error: any) {
    return {
      delivered: false,
      provider,
      error: error?.message ? String(error.message).slice(0, 300) : "Unknown error",
    };
  }
}
