"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { projects, type Category } from "@/lib/site";
import { Container, SectionHeading } from "./ui";

const filters: ("All" | Category)[] = ["All", "Interior", "Outdoor", "Built-ins"];

export function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<number | null>(null);

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="work" aria-labelledby="work-title" className="bg-charcoal py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="work-title"
            eyebrow="The Work"
            title={
              <>
                Pieces built for <em className="font-light text-oak">real</em> homes.
              </>
            }
            lead="Mantels, built-ins, feature walls and outdoor builds from around North Denton County."
          />
          <div role="tablist" aria-label="Filter projects" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative min-h-11 shrink-0 cursor-pointer rounded-full px-5 text-[14px] font-medium transition-colors ${
                  filter === f ? "text-ink" : "text-steel hover:text-bone"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-leaf"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.ul
          layout
          className="mt-14 grid auto-rows-[200px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                layout
                key={p.title}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: Math.min(i * 0.04, 0.3) }}
                className={`${p.tall ? "row-span-2" : ""} ${p.wide ? "max-lg:col-span-2" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setActive(projects.indexOf(p))}
                  aria-label={`Open ${p.title}`}
                  className="group relative block size-full cursor-zoom-in overflow-hidden rounded-xl bg-graphite text-left"
                >
                  <Image
                    src={`${p.src}&w=900`}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 400px, 50vw"
                    quality={70}
                    className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110"
                  />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <span className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-leaf">{p.category}</span>
                      <span className="mt-1 block font-serif text-lg leading-tight text-bone sm:text-xl">{p.title}</span>
                    </span>
                    <span className="hidden size-9 shrink-0 scale-75 place-items-center rounded-full bg-bone text-ink opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 sm:grid">
                      <Expand className="size-4" aria-hidden />
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </Container>

      <Lightbox index={active} onClose={() => setActive(null)} onIndex={setActive} />
    </section>
  );
}

function Lightbox({
  index,
  onClose,
  onIndex,
}: {
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const n = projects.length;

  const go = useCallback(
    (d: number) => index !== null && onIndex((index + d + n) % n),
    [index, n, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prevFocus?.focus();
    };
  }, [open, onClose, go]);

  const p = index !== null ? projects[index] : null;

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={p.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-leaf">{p.category}</p>
              <p className="font-serif text-xl text-bone">{p.title}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-steel tabular-nums">
                {index! + 1} / {n}
              </span>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label="Close gallery"
                className="grid size-11 cursor-pointer place-items-center rounded-full border border-graphite text-bone hover:border-leaf hover:text-leaf"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>
          <div className="relative flex-1">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={p.title}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-4 sm:inset-x-24 sm:inset-y-6"
                onClick={(e) => e.stopPropagation()}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
              >
                <Image src={`${p.src}&w=2000`} alt={p.alt} fill sizes="100vw" quality={80} className="object-contain" />
              </motion.div>
            </AnimatePresence>
            {[
              { d: -1, label: "Previous project", Icon: ChevronLeft, side: "left-3 sm:left-6" },
              { d: 1, label: "Next project", Icon: ChevronRight, side: "right-3 sm:right-6" },
            ].map(({ d, label, Icon, side }) => (
              <button
                key={d}
                onClick={(e) => {
                  e.stopPropagation();
                  go(d);
                }}
                aria-label={label}
                className={`absolute top-1/2 ${side} grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-graphite bg-ink/70 text-bone transition-colors hover:border-leaf hover:text-leaf`}
              >
                <Icon className="size-5" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
