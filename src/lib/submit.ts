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

export async function submitQuote(payload: QuotePayload): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    return res.ok ? { ok: true } : { ok: false, error: data.error ?? "Something went wrong." };
  } catch {
    return { ok: false, error: "Network error — please call or text instead." };
  }
}
