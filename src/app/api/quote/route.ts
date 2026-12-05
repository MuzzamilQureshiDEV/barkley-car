/**
 * Quote form endpoint → email.
 * Sends through Resend (https://resend.com) using only its REST API.
 * Required env vars (set in the host's dashboard, never commit them):
 *   RESEND_API_KEY   – API key from Resend
 *   QUOTE_TO_EMAIL   – inbox that receives leads (defaults to the business email)
 *   QUOTE_FROM_EMAIL – a sender on a domain verified in Resend, e.g. "Website <quotes@barkleycarpentry.com>"
 */
import { site } from "@/lib/site";

type Body = Record<string, unknown>;

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (clean(body.company)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 200);
  const fields = {
    Source: clean(body.source, 20) === "planner" ? "Hero project planner" : "Contact form",
    Name: name,
    Phone: phone,
    Email: email,
    Town: clean(body.town, 120),
    "Type of work": clean(body.work, 300),
    Message: clean(body.message, 4000),
  };

  if (!name || phone.replace(/\D/g, "").length < 7) {
    return Response.json({ error: "Please add your name and a valid phone number." }, { status: 422 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "That email address doesn't look right." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[quote] RESEND_API_KEY is not set; lead not emailed:", fields);
    return Response.json({ error: "The form isn't connected yet." }, { status: 503 });
  }

  const rows = Object.entries(fields)
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM_EMAIL ?? "Barkley Carpentry Website <onboarding@resend.dev>",
      to: [process.env.QUOTE_TO_EMAIL ?? site.email],
      reply_to: email || undefined,
      subject: `New quote request: ${name}${fields.Town ? ` (${fields.Town})` : ""}`,
      html: `<h2 style="font-family:Georgia,serif">New quote request</h2><table style="font-family:Arial,sans-serif;font-size:14px">${rows}</table>`,
      text: Object.entries(fields)
        .filter(([, v]) => v)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("[quote] Resend error", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "We couldn't send that just now." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
