"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Fence, Flame, Frame, LibraryBig, PencilRuler, TreeDeciduous } from "lucide-react";
import { services } from "@/lib/site";
import { revealItem, stagger } from "./reveal";
import { Container, SectionHeading } from "./ui";

const icons = {
  "live-edge": TreeDeciduous,
  mantels: Flame,
  walls: Frame,
  "built-ins": LibraryBig,
  outdoor: Fence,
  trim: PencilRuler,
} as const;

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="grain relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          align="center"
          title={
            <>
              What Aaron <em className="font-light text-oak">builds</em>.
            </>
          }
          lead="Six things done properly, all by the same pair of hands."
        />

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s, i) => {
            const Icon = icons[s.key];
            return (
              <motion.li key={s.key} variants={revealItem}>
                <a
                  href="#quote"
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-graphite bg-charcoal p-7 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-graphite/0"
                >
                  {/* warm glow on hover */}
                  <span aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-cedar/0 blur-3xl transition-colors duration-700 group-hover:bg-cedar/25" />
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-[10px] bg-ink text-leaf ring-1 ring-graphite">
                      <Icon className="size-6" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="font-serif text-sm text-steel/60 tabular-nums">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 font-serif text-2xl leading-tight text-bone">{s.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-steel">{s.body}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-bone transition-colors group-hover:text-leaf">
                    Get a quote
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-leaf transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                </a>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}
