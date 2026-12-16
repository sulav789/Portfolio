import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MIN_SUBMIT_TIME_MS = 2000;

const ipSubmissions = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const recent = (ipSubmissions.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    ipSubmissions.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipSubmissions.set(ip, recent);
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown;
  formStartedAt?: unknown;
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  // Honeypot check — silently succeed so bots do not adapt
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const now = Date.now();

  // Minimum interaction timing check against automated instant posts
  if (
    typeof body.formStartedAt === "number" &&
    Number.isFinite(body.formStartedAt) &&
    now - body.formStartedAt < MIN_SUBMIT_TIME_MS
  ) {
    return NextResponse.json(
      { ok: false, error: "Please take a moment before submitting the form." },
      { status: 400 },
    );
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip, now)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent recently. Please try again in a few minutes.",
      },
      { status: 429 },
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter your name (2–100 characters).";
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    fieldErrors.email = "Enter an email address in the format you@example.com.";
  }
  if (subject.length < 3 || subject.length > 150) {
    fieldErrors.subject = "Please enter a subject (3–150 characters).";
  }
  if (message.length < 10 || message.length > 3000) {
    fieldErrors.message = "Please enter a message (10–3000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey || apiKey === "re_your_api_key_here") {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        error: `Email delivery is not configured yet on this server. You can reach me directly at ${siteConfig.socials.email}.`,
      },
      { status: 503 },
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.socials.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Sulav Thakur Portfolio <onboarding@resend.dev>";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject.replace(/[\r\n]+/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #18181b;">
          <h2 style="margin: 0 0 12px;">New Portfolio Contact Message</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e4e4e7;" />
          <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your message right now. Please try emailing directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thanks for reaching out! Your message has been sent.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unexpected error sending your message. Please try emailing directly.",
      },
      { status: 500 },
    );
  }
}
