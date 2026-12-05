"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { photos, site } from "@/lib/site";
import { Reveal } from "./reveal";
import { Container, Eyebrow, btn } from "./ui";

const strip = [
  "Live-edge mantels",
  "Built-ins",
  "Timber slat walls",
  "Home offices",
  "Cedar pergolas",
  "Hardwood decks",
  "Trim & molding",
];

export function Marquee() {
  return (
    <div aria-hidden className="overflow-hidden border-y border-graphite bg-ink py-6">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...strip, ...strip].map((s, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-3xl text-bone/80 italic sm:text-4xl">
            {s}
            <span className="size-2 rotate-45 bg-leaf" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} aria-labelledby="about-title" className="relative overflow-hidden bg-charcoal">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[420px] overflow-hidden lg:min-h-[640px]">
          <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0">
            <Image
              src={`${photos.about}&w=1600`}
              alt="Aaron cutting timber on a miter saw in the Barkley Carpentry shop"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={70}
              className="object-cover"
            />
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal/60 lg:to-charcoal" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent lg:hidden" />
        </div>
        <Container className="grain flex items-center py-20 lg:py-28 lg:pl-16">
          <Reveal className="max-w-lg">
            <Eyebrow>About</Eyebrow>
            <h2 id="about-title" className="mt-5 font-serif text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl">
              The person you talk to is the person who <em className="font-light text-oak">builds it</em>.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-steel">
              A one-man custom woodwork business in Pilot Point. When you hire Barkley Carpentry, the person you talk
              to — {site.owner} — is the person who builds it.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-graphite pt-8">
              {[
                ["5.0", "Google rating"],
                ["1", "Craftsman"],
                ["100%", "Hand-finished"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-serif text-3xl text-leaf sm:text-4xl">{n}</p>
                  <p className="mt-1 text-xs tracking-wide text-steel uppercase">{l}</p>
                </div>
              ))}
            </div>
            <a href="#quote" className={`${btn.base} ${btn.primary} mt-10`}>
              Talk to Aaron
            </a>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
