"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { reviews, site } from "@/lib/site";
import { GoogleIcon } from "./brand";
import { revealItem, stagger } from "./reveal";
import { Container, SectionHeading, Stars } from "./ui";

export function Reviews() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (d: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: d * ((card?.clientWidth ?? 320) + 16), behavior: "smooth" });
  };

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="overflow-hidden bg-charcoal py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="reviews-title"
            eyebrow="Google Reviews"
            title={
              <>
                Five stars, <em className="font-light text-oak">every</em> time.
              </>
            }
          />
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3 rounded-xl border border-graphite bg-ink px-4 py-3">
              <span className="grid size-10 place-items-center rounded-full bg-bone">
                <GoogleIcon className="size-5" />
              </span>
              <div>
                <p className="flex items-center gap-2 font-serif text-2xl leading-none text-bone">
                  5.0 <Stars className="size-3.5" />
                </p>
                <p className="mt-1 text-xs text-steel">{site.rating.count} reviews on Google</p>
              </div>
            </div>
            <div className="hidden gap-2 sm:flex">
              <SlideButton label="Previous reviews" disabled={edge.start} onClick={() => scroll(-1)}>
                <ChevronLeft className="size-5" />
              </SlideButton>
              <SlideButton label="Next reviews" disabled={edge.end} onClick={() => scroll(1)}>
                <ChevronRight className="size-5" />
              </SlideButton>
            </div>
          </div>
        </div>

        <motion.ul
          ref={track}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          aria-label="Customer reviews"
          className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8"
        >
          {reviews.map((r) => (
            <motion.li
              key={r.name}
              variants={revealItem}
              className="w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-2rem)/3)]"
            >
              <figure className="group relative flex h-full flex-col rounded-xl border border-graphite bg-ink p-7 transition-colors duration-300 hover:border-leaf/40">
                <Quote className="absolute top-6 right-6 size-10 text-graphite transition-colors group-hover:text-leaf/30" aria-hidden />
                <Stars />
                <span className="sr-only">Rated 5 out of 5</span>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel/70">{r.theme}</p>
                <blockquote className="mt-5 flex-1 font-serif text-lg leading-relaxed text-bone/90">{r.text}</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-graphite pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-cedar to-walnut font-serif text-lg text-bone">
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold text-bone">{r.name}</span>
                    <span className="flex items-center gap-1.5 text-xs text-steel">
                      <GoogleIcon className="size-3" /> Google review
                    </span>
                  </span>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </motion.ul>

        <a
          href={site.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex min-h-11 items-center gap-2 font-semibold text-leaf"
        >
          Read all reviews on Google
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </a>
      </Container>
    </section>
  );
}

function SlideButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 cursor-pointer place-items-center rounded-full border border-graphite text-bone transition-colors hover:border-leaf hover:text-leaf disabled:cursor-default disabled:opacity-30 disabled:hover:border-graphite disabled:hover:text-bone"
    >
      {children}
    </button>
  );
}
