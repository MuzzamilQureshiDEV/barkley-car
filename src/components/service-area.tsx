"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { towns } from "@/lib/site";
import { Reveal } from "./reveal";
import { Container, SectionHeading } from "./ui";

const home = towns.find((t) => "home" in t && t.home)!;

/** Stylized (not to survey scale) dark map of the Pilot Point area of North Texas. */
function AreaMap() {
  return (
    <svg viewBox="0 0 600 420" className="h-auto w-full" role="img" aria-labelledby="map-title map-desc">
      <title id="map-title">Barkley Carpentry service area map</title>
      <desc id="map-desc">
        Based in Pilot Point, Texas, serving Celina, Aubrey, Prosper, Little Elm, Argyle and North Denton County.
      </desc>
      <defs>
        <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0v30" fill="none" stroke="#2A2A2A" strokeWidth="0.6" />
        </pattern>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2BD42B" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2BD42B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="420" fill="#111" />
      <rect width="600" height="420" fill="url(#grid)" />

      {/* Lakes */}
      <path d="M150 70c25-14 60-10 80 6 14 12 4 30-14 34-20 6-30 26-52 28-22 2-38-16-34-36 2-14 8-24 20-32z" fill="#17222a" stroke="#22313b" />
      <path d="M232 340c18-10 40-6 52 8 10 12 30 14 34 30 4 16-14 30-36 34-24 4-54-6-62-26-8-18-2-36 12-46z" fill="#17222a" stroke="#22313b" />
      <text x="168" y="108" fill="#3b4b56" fontSize="10" letterSpacing="2">RAY ROBERTS LAKE</text>
      <text x="224" y="400" fill="#3b4b56" fontSize="10" letterSpacing="2">LEWISVILLE LAKE</text>

      {/* County line */}
      <path d="M420 0v420" stroke="#3a3a3a" strokeDasharray="4 6" />
      <text x="428" y="20" fill="#555" fontSize="9" letterSpacing="2">COLLIN CO.</text>
      <text x="356" y="20" fill="#555" fontSize="9" letterSpacing="2">DENTON CO.</text>

      {/* Roads */}
      <path d="M128 0c4 90 2 180 0 270-2 60-20 110-30 150" stroke="#3d3d3d" strokeWidth="3" fill="none" />
      <path d="M0 262c120-2 260-8 360-2s180 6 240 2" stroke="#3d3d3d" strokeWidth="3" fill="none" />
      <path d="M316 61c-10 40-24 70-28 105-4 50 30 110 52 160" stroke="#333" strokeWidth="2" fill="none" />
      <path d="M470 0c6 140 18 280 22 420" stroke="#333" strokeWidth="2" fill="none" />
      <text x="134" y="200" fill="#555" fontSize="9">I-35</text>
      <text x="20" y="254" fill="#555" fontSize="9">US-380</text>

      <text x="110" y="300" fill="#6b6b6b" fontSize="11" letterSpacing="3">NORTH DENTON COUNTY</text>

      {/* Service radius from Pilot Point */}
      <motion.circle
        cx={home.x}
        cy={home.y}
        r="260"
        fill="url(#glow)"
        initial={{ scale: 0.2, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: `${home.x}px ${home.y}px` }}
      />

      {/* Connection lines */}
      {towns
        .filter((t) => t !== home)
        .map((t, i) => (
          <motion.line
            key={t.name}
            x1={home.x}
            y1={home.y}
            x2={t.x}
            y2={t.y}
            stroke="#2BD42B"
            strokeOpacity="0.35"
            strokeDasharray="3 5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 + i * 0.12 }}
          />
        ))}

      {/* Pins */}
      {towns.map((t, i) => {
        const isHome = t === home;
        return (
          <motion.g
            key={t.name}
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 300, damping: 18 }}
          >
            {isHome && (
              <circle cx={t.x} cy={t.y} r="8" fill="#2BD42B" className="animate-ping-slow" style={{ transformOrigin: `${t.x}px ${t.y}px` }} />
            )}
            <circle cx={t.x} cy={t.y} r={isHome ? 9 : 6} fill="#2BD42B" stroke="#0B0B0B" strokeWidth="3" />
            <text
              x={t.x + (t.x > 450 ? -14 : 14)}
              y={t.y + 4}
              textAnchor={t.x > 450 ? "end" : "start"}
              fill={isHome ? "#F5F3EF" : "#C9CCD1"}
              fontSize={isHome ? 15 : 13}
              fontWeight={isHome ? 700 : 500}
              fontFamily="var(--font-inter)"
            >
              {t.name}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}

export function ServiceArea() {
  return (
    <section id="area" aria-labelledby="area-title" className="grain relative py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <SectionHeading
            id="area-title"
            eyebrow="Service Area"
            title={
              <>
                Based in Pilot Point. <em className="font-light text-oak">Building</em> across North Texas.
              </>
            }
            lead="Shop-built and installed by Aaron for homes within about 30 minutes of Pilot Point."
          />
          <Reveal delay={0.1}>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3">
              {["Pilot Point", "Prosper", "Celina", "Aubrey", "Little Elm", "Argyle", "North Denton County"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-bone">
                  <MapPin className="size-4 shrink-0 text-leaf" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-steel">
              Outside the area? <a href="#quote" className="text-leaf underline underline-offset-4">Ask anyway</a> — larger
              projects are worth the drive.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="overflow-hidden rounded-2xl border border-graphite shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
            <AreaMap />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
