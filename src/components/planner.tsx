"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, LoaderCircle, Phone, Send } from "lucide-react";
import { site, workTypes } from "@/lib/site";
import { submitQuote } from "@/lib/submit";
import { btn } from "./ui";

type Status = "idle" | "sending" | "sent" | "error";

export function Planner() {
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [viaEmailApp, setViaEmailApp] = useState(false);

  const toggle = (t: string) =>
    setSelected((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("sending");
    const res = await submitQuote({
      source: "planner",
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      work: selected.join(", ") || "Not specified",
      company: String(fd.get("company") ?? ""),
    });
    if (res.ok) {
      setViaEmailApp(!!res.viaEmailApp);
      setStatus("sent");
    } else {
      setError(res.error ?? "");
      setStatus("error");
    }
  }

  return (
    <section id="planner" aria-labelledby="planner-title" className="relative z-10 -mt-36 sm:-mt-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="grain overflow-hidden rounded-2xl border border-graphite bg-charcoal/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
        >
          <div aria-hidden className="h-1 w-full bg-gradient-to-r from-walnut via-cedar to-oak" />
          <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-leaf">
                Project planner · Step 1
              </p>
              <h2 id="planner-title" className="mt-3 font-serif text-3xl font-medium tracking-tight text-bone sm:text-4xl">
                What do you want <em className="font-light text-oak">built?</em>
              </h2>
              <div role="group" aria-label="Type of project" className="mt-6 flex flex-wrap gap-2.5">
                {workTypes.map((t) => {
                  const on = selected.includes(t);
                  return (
                    <motion.button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(t)}
                      whileTap={{ scale: 0.96 }}
                      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-200 ${
                        on
                          ? "border-leaf bg-leaf/10 text-leaf"
                          : "border-graphite bg-ink/40 text-steel hover:border-steel/60 hover:text-bone"
                      }`}
                    >
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: "auto", opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            className="inline-flex overflow-hidden"
                          >
                            <Check className="size-4" aria-hidden />
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {t}
                    </motion.button>
                  );
                })}
              </div>
              <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-steel">
                <Phone className="size-4 text-leaf" aria-hidden />
                Prefer to talk? Call or text
                <a href={site.phoneHref} className="font-semibold text-bone underline decoration-leaf/60 underline-offset-4 hover:text-leaf">
                  {site.phoneDisplay}
                </a>
              </p>
            </div>

            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  role="status"
                  className="flex flex-col items-start justify-center rounded-xl border border-leaf/30 bg-leaf/5 p-6"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-leaf text-ink">
                    <Check className="size-6" aria-hidden />
                  </span>
                  <p className="mt-4 font-serif text-2xl text-bone">
                    {viaEmailApp ? "Almost there." : "Got it — thank you."}
                  </p>
                  <p className="mt-2 text-steel">
                    {viaEmailApp
                      ? "Your email app has opened with your details — just hit send."
                      : "Aaron will call you back, usually within one business day."}
                  </p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
                  <Field id="p-name" label="Your name" name="name" autoComplete="name" />
                  <Field id="p-phone" label="Phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
                  <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                  <button type="submit" disabled={status === "sending"} className={`${btn.base} ${btn.primary} mt-1 w-full`}>
                    {status === "sending" ? (
                      <LoaderCircle className="size-4 animate-spin" aria-hidden />
                    ) : (
                      <Send className="size-4" aria-hidden />
                    )}
                    {status === "sending" ? "Sending…" : "Send"}
                  </button>
                  {status === "error" && (
                    <p role="alert" className="text-sm text-red-300">
                      {error} You can also call or text {site.phoneDisplay}.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Field({
  id,
  label,
  ...props
}: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-steel">
        {label}
      </label>
      <input
        id={id}
        required
        {...props}
        className="h-12 w-full rounded-[10px] border border-graphite bg-ink/70 px-4 text-[16px] text-bone placeholder:text-steel/40 transition-colors outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/25"
      />
    </div>
  );
}
