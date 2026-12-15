import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  brandName?: unknown;
  city?: unknown;
  stage?: unknown;
  outletsCount?: unknown;
  supportArea?: unknown;
  challenge?: unknown;
  selectedService?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(value: unknown, fallback = "Not provided"): string {
  if (typeof value !== "string") return fallback;
  const cleaned = value.replace(/[\r\n]+/g, " ").trim();
  return cleaned || fallback;
}

function sanitizeMultiLine(value: unknown, fallback = "Not provided"): string {
  if (typeof value !== "string") return fallback;
  const cleaned = value.trim();
  return cleaned || fallback;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function resolveFromHeader(
  smtpFrom: string | undefined,
  smtpUser: string | undefined,
  fallbackEmail: string
): string {
  const email = (smtpUser || fallbackEmail).replace(/[\r\n]+/g, "").trim();
  const rawFrom = (smtpFrom || "").replace(/[\r\n]+/g, "").trim();

  if (!rawFrom) {
    return `"ProsPertize Website" <${email}>`;
  }
  if (rawFrom.includes("<") && rawFrom.includes(">")) {
    return rawFrom;
  }
  if (rawFrom.includes("@")) {
    return `"ProsPertize Website" <${rawFrom}>`;
  }
  return `"${rawFrom.replaceAll('"', "")}" <${email}>`;
}

function normalizeSmtpPass(
  rawPass: string | undefined,
  host: string | undefined,
  service: string | undefined
): string {
  const trimmed = rawPass?.trim() ?? "";
  if (!trimmed) return "";
  const isGmail =
    host?.toLowerCase().includes("gmail") ||
    service?.toLowerCase() === "gmail";
  if (isGmail && /^[a-z]{4}(\s+[a-z]{4}){3}$/i.test(trimmed)) {
    return trimmed.replace(/\s+/g, "");
  }
  return trimmed;
}

function createTransporter() {
  const host = process.env.SMTP_HOST?.trim();
  const service = process.env.SMTP_SERVICE?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = normalizeSmtpPass(process.env.SMTP_PASS, host, service);
  const port = Number(process.env.SMTP_PORT?.trim() || "587");
  const secure =
    process.env.SMTP_SECURE?.trim() === "true" || port === 465;

  if (!user || !pass || (!host && !service)) {
    return null;
  }

  if (host) {
    return nodemailer.createTransport({
      host,
      port: Number.isFinite(port) ? port : 587,
      secure,
      auth: { user, pass },
    });
  }

  return nodemailer.createTransport({
    service,
    auth: { user, pass },
  });
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = sanitizeSingleLine(body.name, "");
  const email = sanitizeSingleLine(body.email, "");
  const phone = sanitizeSingleLine(body.phone, "Not provided");
  const brandName = sanitizeSingleLine(body.brandName, "Not provided");
  const city = sanitizeSingleLine(body.city, "Not provided");
  const stage = sanitizeSingleLine(body.stage, "Not specified");
  const outletsCount = sanitizeSingleLine(body.outletsCount, "Not provided");
  const supportArea = sanitizeSingleLine(body.supportArea, "Not specified");
  const challenge = sanitizeMultiLine(body.challenge, "");
  const selectedService = sanitizeSingleLine(body.selectedService, "");

  if (!name || !email || !EMAIL_REGEX.test(email) || !challenge) {
    return NextResponse.json(
      {
        error:
          "Name, a valid Email address, and Current Challenge are required.",
      },
      { status: 400 }
    );
  }

  const transporter = createTransporter();
  if (!transporter) {
    console.error(
      "Nodemailer SMTP is not configured. Set SMTP_HOST (or SMTP_SERVICE), SMTP_USER, and SMTP_PASS."
    );
    return NextResponse.json(
      { error: "Email delivery service is not configured." },
      { status: 500 }
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "care@prospertize.com";
  const fromHeader = resolveFromHeader(
    process.env.SMTP_FROM,
    process.env.SMTP_USER,
    toEmail
  );

  const text = [
    "New Contact Us Enquiry - ProsPertize",
    "======================================",
    ...(selectedService ? [`Selected Service: ${selectedService}`] : []),
    `1. Name: ${name}`,
    `2. Email: ${email}`,
    `3. Phone / WhatsApp: ${phone}`,
    `4. Restaurant / Brand / Concept Name: ${brandName}`,
    `5. City / Market: ${city}`,
    `6. Stage of Business: ${stage}`,
    `7. Number of Outlets / Units: ${outletsCount}`,
    `8. What support are you looking for?: ${supportArea}`,
    `9. Current Challenge:\n${challenge}`,
  ].join("\n\n");

  const rows: Array<[string, string]> = [
    ...(selectedService
      ? ([["Selected Service", selectedService]] as Array<[string, string]>)
      : []),
    ["Name", name],
    ["Email", email],
    ["Phone / WhatsApp", phone],
    ["Restaurant / Brand / Concept Name", brandName],
    ["City / Market", city],
    ["Stage of Business", stage],
    ["Number of Outlets / Units", outletsCount],
    ["What support are you looking for?", supportArea],
    ["Current Challenge", challenge],
  ];

  const tableRowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 12px;border:1px solid #e5e7eb;font-weight:600;background:#f9fafb;vertical-align:top;width:240px;">${escapeHtml(label)}</td>
          <td style="padding:10px 12px;border:1px solid #e5e7eb;white-space:pre-wrap;vertical-align:top;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#1c1c1c;line-height:1.5;">
      <h2 style="margin:0 0 16px;color:#111827;">New Contact Us Enquiry</h2>
      <table style="border-collapse:collapse;width:100%;max-width:720px;">
        <tbody>
          ${tableRowsHtml}
        </tbody>
      </table>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: fromHeader,
      to: toEmail,
      replyTo: email,
      subject: `New Contact Enquiry from ${name}`,
      text,
      html,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Nodemailer sendMail failed:", error);
    return NextResponse.json(
      { error: "Failed to send enquiry email." },
      { status: 500 }
    );
  }
}
