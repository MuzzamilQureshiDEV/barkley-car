"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, LoaderCircle, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { services, site } from "@/lib/site";
import { submitQuote } from "@/lib/submit";
import { FacebookIcon } from "./brand";
import { Field } from "./planner";
import { Reveal } from "./reveal";
import { Container, SectionHeading, btn } from "./ui";

type Status = "idle" | "sending" | "sent" | "error";

const inputCls =
  "w-full rounded-[10px] border border-graphite bg-ink/70 px-4 text-[16px] text-bone transition-colors outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/25";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [viaEmailApp, setViaEmailApp] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("sending");
    const res = await submitQuote({
      source: "contact",
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      town: String(fd.get("town") ?? ""),
      work: String(fd.get("work") ?? ""),
      message: String(fd.get("message") ?? ""),
      company: String(fd.get("company") ?? ""),
    });
    if (res.ok) {
      setViaEmailApp(!!res.viaEmailApp);
      setStatus("sent");
      form.reset();
    } else {
      setError(res.error ?? "");
      setStatus("error");
    }
  }

  return (
    <section id="quote" aria-labelledby="quote-title" className="grain relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="quote-title"
          eyebrow="Request a Quote"
          title={
            <>
              Let&apos;s build something <em className="font-light text-oak">worth keeping</em>.
            </>
          }
          lead="Tell Aaron what you have in mind. Photos and rough measurements help, but aren't required."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="rounded-2xl border border-graphite bg-charcoal p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="ok"
                  role="status"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <span className="grid size-16 place-items-center rounded-full bg-leaf text-ink">
                    <Check className="size-8" aria-hidden />
                  </span>
                  <p className="mt-6 font-serif text-3xl text-bone">
                    {viaEmailApp ? "Almost there." : "Request received."}
                  </p>
                  <p className="mt-3 max-w-sm text-steel">
                    {viaEmailApp
                      ? "Your email app has opened with your details — just hit send."
                      : "Aaron will be in touch shortly."}{" "}
                    Need an answer today? Call or text {site.phoneDisplay}.
                  </p>
                  <button onClick={() => setStatus("idle")} className={`${btn.base} ${btn.outline} mt-8`}>
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                  <Field id="c-name" name="name" label="Name" autoComplete="name" />
                  <Field id="c-phone" name="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" />
                  <Field id="c-email" name="email" label="Email" type="email" autoComplete="email" required={false} />
                  <Field id="c-town" name="town" label="Town" autoComplete="address-level2" placeholder="e.g. Prosper" required={false} />
                  <div className="sm:col-span-2">
                    <label htmlFor="c-work" className="mb-1.5 block text-[13px] font-medium text-steel">
                      Type of work
                    </label>
                    <select id="c-work" name="work" defaultValue="" className={`${inputCls} h-12 cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 stroke=%22%23C9CCD1%22 stroke-width=%221.5%22 fill=%22none%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10`}>
                      <option value="" disabled>
                        Choose one…
                      </option>
                      {services.map((s) => (
                        <option key={s.key}>{s.title}</option>
                      ))}
                      <option>Something else</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-msg" className="mb-1.5 block text-[13px] font-medium text-steel">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      name="message"
                      rows={5}
                      placeholder="Room, rough size, timber you like, timeline…"
                      className={`${inputCls} resize-y py-3 placeholder:text-steel/40`}
                    />
                  </div>
                  <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-steel">Name and phone are required. No spam, ever.</p>
                    <button type="submit" disabled={status === "sending"} className={`${btn.base} ${btn.primary}`}>
                      {status === "sending" && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
                      {status === "sending" ? "Sending…" : "Request a Quote"}
                    </button>
                  </div>
                  {status === "error" && (
                    <p role="alert" className="text-sm text-red-300 sm:col-span-2">
                      {error} You can also call or text {site.phoneDisplay}.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.1} className="relative overflow-hidden rounded-2xl border border-graphite bg-gradient-to-br from-walnut/40 via-charcoal to-charcoal p-6 sm:p-9">
            <h3 className="font-serif text-2xl text-bone">Barkley Carpentry</h3>
            <p className="mt-1 text-sm text-steel">Custom woodwork · Pilot Point, TX</p>
            <ul className="mt-8 space-y-6">
              <ContactRow icon={Phone} label="Phone / WhatsApp">
                <a href={site.phoneHref} className="hover:text-leaf">{site.phoneIntl}</a>
                <span className="mt-2 flex gap-2">
                  <a href={site.smsHref} className="rounded-full border border-graphite px-3 py-1 text-xs text-steel hover:border-leaf hover:text-leaf">Text</a>
                  <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-graphite px-3 py-1 text-xs text-steel hover:border-leaf hover:text-leaf">
                    <MessageCircle className="size-3" aria-hidden /> WhatsApp
                  </a>
                </span>
              </ContactRow>
              <ContactRow icon={Mail} label="Email">
                <a href={`mailto:${site.email}`} className="text-[14px] [overflow-wrap:anywhere] hover:text-leaf sm:text-[15px]">{site.email}</a>
              </ContactRow>
              <ContactRow icon={MapPin} label="Address">
                <a
                  href="https://maps.google.com/?q=509+W+McKinney+St,+Pilot+Point,+TX+76258"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-leaf"
                >
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region} {site.address.postal}
                </a>
              </ContactRow>
              <ContactRow icon={Clock} label="Hours">
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                  {site.hours.map((h) => (
                    <div key={h.days} className="contents">
                      <dt className="text-steel">{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </ContactRow>
              <ContactRow icon={FacebookIcon} label="Facebook">
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-leaf">
                  BarkleyCarpentry
                </a>
              </ContactRow>
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-ink text-leaf ring-1 ring-graphite">
        <Icon className="size-[18px]" />
      </span>
      <div className="text-[15px] text-bone">
        <p className="mb-1 text-[11px] font-semibold tracking-[0.2em] text-steel/80 uppercase">{label}</p>
        {children}
      </div>
    </li>
  );
}
