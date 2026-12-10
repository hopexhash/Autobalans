import { NextResponse } from "next/server";
import { subjects, validateContact, type ContactInput } from "@/lib/contact";

/**
 * Contact form endpoint.
 *
 * Sends the enquiry by e-mail through Resend (https://resend.com).
 * Required environment variables:
 *   RESEND_API_KEY       – API key
 *   CONTACT_TO_EMAIL     – where enquiries are delivered
 *   CONTACT_FROM_EMAIL   – verified sender, e.g. "Autobalans <website@uwdomein.nl>"
 *
 * When these are missing the endpoint answers 503, so the form never shows a
 * fake success message.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  let body: Partial<ContactInput>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const input: ContactInput = {
    name: String(body.name ?? ""),
    phone: String(body.phone ?? ""),
    email: String(body.email ?? ""),
    subject: String(body.subject ?? "") as ContactInput["subject"],
    message: String(body.message ?? ""),
    company: String(body.company ?? ""),
  };

  // Honeypot filled in → silently accept without sending (bots only).
  if (input.company) return NextResponse.json({ ok: true });

  const errors = validateContact(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "validation", errors }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] E-mail delivery is not configured (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL).");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const subjectLabel = subjects[input.subject as keyof typeof subjects];
  const rows: [string, string][] = [
    ["Naam", input.name.trim()],
    ["E-mailadres", input.email.trim()],
    ["Telefoonnummer", input.phone.trim() || "—"],
    ["Onderwerp", subjectLabel],
  ];
  const html = `
    <h2 style="font-family:Arial,sans-serif">Nieuwe aanvraag via autobalans website</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;margin-top:16px">${escapeHtml(input.message.trim())}</p>
  `;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${input.message.trim()}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: input.email.trim(),
        subject: `Websiteaanvraag: ${subjectLabel} – ${input.name.trim()}`,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend responded with", res.status, await res.text());
      return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] Failed to reach Resend", err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
