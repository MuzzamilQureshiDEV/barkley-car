import { site } from "./site";

export type QuotePayload = {
  source: "planner" | "contact";
  name: string;
  phone: string;
  email?: string;
  town?: string;
  work?: string;
  message?: string;
  /** Honeypot — must stay empty. */
  company?: string;
};

export type SubmitResult = { ok: boolean; viaEmailApp?: boolean; error?: string };

/**
 * Web3Forms (https://web3forms.com) delivers the form to the business inbox.
 * Its access key is public by design; set NEXT_PUBLIC_WEB3FORMS_KEY at build time.
 * Without a key, the visitor's email app opens with the details filled in.
 */
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export async function submitQuote(p: QuotePayload): Promise<SubmitResult> {
  if (p.company) return { ok: true }; // bot

  const name = p.name.trim();
  if (!name || p.phone.replace(/\D/g, "").length < 7) {
    return { ok: false, error: "Please add your name and a valid phone number." };
  }

  const fields: Record<string, string | undefined> = {
    Source: p.source === "planner" ? "Hero project planner" : "Contact form",
    Name: name,
    Phone: p.phone,
    Email: p.email,
    Town: p.town,
    "Type of work": p.work,
    Message: p.message,
  };
  const subject = `New quote request: ${name}${p.town ? ` (${p.town})` : ""}`;

  if (!accessKey) {
    const body = Object.entries(fields)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return { ok: true, viaEmailApp: true };
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: "Barkley Carpentry Website",
        replyto: p.email || undefined,
        botcheck: "",
        ...fields,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
    return res.ok && data.success ? { ok: true } : { ok: false, error: "We couldn't send that just now." };
  } catch {
    return { ok: false, error: "Network error." };
  }
}
