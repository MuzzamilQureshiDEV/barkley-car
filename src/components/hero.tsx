"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { photos, site } from "@/lib/site";
import { GoogleIcon } from "./brand";
import { Eyebrow, Stars, btn } from "./ui";

const ease = [0.16, 1, 0.3, 1] as const;

const words = ["Live-edge", "and"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[min(100svh,1040px)] items-center overflow-hidden pt-[72px] pb-48 sm:pb-40"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <Image
          src={`${photos.hero}&w=2400`}
          alt="Living room with a custom live-edge mantel and exposed timber beams"
          fill
          preload
          sizes="100vw"
          quality={70}
          className="object-cover"
        />
      </motion.div>
      {/* Moody overlay: dark base, warm walnut glow, green whisper */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/70 to-ink" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_40%,rgba(90,62,43,0.55),transparent_60%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />

      <motion.div style={{ opacity: fade }} className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <Eyebrow>Custom Woodwork · Pilot Point, TX</Eyebrow>
        </motion.div>

        <h1
          id="hero-title"
          className="mt-6 max-w-4xl font-serif text-[2.9rem] leading-[0.98] font-medium tracking-[-0.02em] text-bone sm:text-7xl lg:text-[6.2rem]"
        >
          {words.map((w, i) => (
            <span key={w} className="inline-block overflow-hidden pb-2 align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease, delay: 0.15 + i * 0.08 }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
          <span className="inline-block overflow-hidden pb-2 align-bottom">
            <motion.em
              className="inline-block pr-2 font-light text-oak italic"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease, delay: 0.32 }}
            >
              bespoke
            </motion.em>
          </span>{" "}
          <span className="inline-block overflow-hidden pb-2 align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease, delay: 0.4 }}
            >
              woodwork,
            </motion.span>
          </span>{" "}
          <span className="inline-block overflow-hidden pb-2 align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease, delay: 0.48 }}
            >
              built by hand<span className="text-leaf">.</span>
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.65 }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-steel sm:text-xl"
        >
          Custom built-ins, mantels, feature walls and home offices for homes in Pilot Point, Prosper,
          Celina and North Denton County.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.78 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <a href="#work" className={`${btn.base} ${btn.outline}`}>
            See the Work
          </a>
          <a href="#quote" className={`${btn.base} ${btn.primary}`}>
            Request a Quote
          </a>
        </motion.div>

        <motion.a
          href={site.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-10 inline-flex items-center gap-3 rounded-full border border-bone/15 bg-ink/50 py-2 pr-4 pl-2 backdrop-blur-md transition-colors hover:border-leaf/60"
        >
          <span className="grid size-8 place-items-center rounded-full bg-bone">
            <GoogleIcon className="size-4" />
          </span>
          <Stars className="size-3.5" />
          <span className="text-sm text-bone">
            <strong className="font-semibold">5.0</strong>
            <span className="text-steel"> on Google · {site.rating.count} reviews</span>
          </span>
        </motion.a>
      </motion.div>

      <motion.a
        href="#planner"
        aria-label="Scroll to project planner"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1.4 }, y: { repeat: Infinity, duration: 2.2, ease: "easeInOut" } }}
        className="absolute right-8 bottom-52 hidden size-11 items-center justify-center rounded-full border border-bone/20 text-steel lg:inline-flex"
      >
        <ArrowDown className="size-4" />
      </motion.a>
    </section>
  );
}
