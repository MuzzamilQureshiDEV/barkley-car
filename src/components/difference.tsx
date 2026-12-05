"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Hand, Ruler, TreePine } from "lucide-react";
import { photos } from "@/lib/site";
import { Reveal, revealItem, stagger } from "./reveal";
import { Container, Eyebrow } from "./ui";

const points = [
  { icon: Ruler, title: "Designed for your room", body: "Measured to your space, sightlines and how you actually live in it." },
  { icon: Hand, title: "One craftsman, start to finish", body: "The person you talk to is the person who builds it." },
  { icon: TreePine, title: "Real timber, hand-finished", body: "Solid wood, selected by the board and finished by hand." },
];

export function Difference() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section aria-labelledby="diff-title" className="grain relative py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow>The Difference</Eyebrow>
            <h2 id="diff-title" className="mt-5 font-serif text-4xl leading-[1.06] font-medium tracking-tight text-balance sm:text-5xl">
              <em className="font-light text-oak">Bespoke</em> woodwork, designed for the room — not pulled from a catalog.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-pretty text-steel">
              Every project starts with the space, the timber and how the piece needs to function. Every detail is
              measured, cut and finished by one craftsman — <span className="text-bone">Aaron</span>.
            </p>
          </Reveal>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10%" }}
            className="mt-10 grid gap-4"
          >
            {points.map(({ icon: Icon, title, body }) => (
              <motion.li
                key={title}
                variants={revealItem}
                className="group flex gap-4 rounded-xl border border-graphite bg-charcoal/60 p-5 transition-colors duration-300 hover:border-leaf/40"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-ink text-leaf ring-1 ring-graphite transition-transform duration-300 group-hover:-rotate-6">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold text-bone">{title}</span>
                  <span className="mt-1 block text-[15px] text-steel">{body}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <Reveal delay={0.1} className="relative">
          <div ref={ref} className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
              <Image
                src={`${photos.difference}&w=1400`}
                alt="Craftsman sketching a custom piece on drafting paper"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                quality={70}
                className="object-cover"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-4 rounded-xl border border-graphite bg-ink/90 px-5 py-4 backdrop-blur-md sm:-left-8">
            <p className="font-serif text-4xl text-leaf">1</p>
            <p className="text-[12px] font-semibold tracking-[0.2em] text-steel uppercase">Craftsman. Every cut.</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
