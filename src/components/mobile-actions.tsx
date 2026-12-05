"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Mobile-only bottom action bar: call, text and a floating "Request a Quote". */
export function MobileActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const quote = document.getElementById("quote");
    let nearQuote = false;
    const update = () => setShow(window.scrollY > window.innerHeight * 0.6 && !nearQuote);
    const io = new IntersectionObserver(([e]) => {
      nearQuote = e.isIntersecting;
      update();
    });
    if (quote) io.observe(quote);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex gap-2 rounded-2xl border border-graphite bg-ink/90 p-2 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phoneDisplay}`}
            className="grid size-12 shrink-0 place-items-center rounded-xl border border-graphite text-bone active:bg-graphite"
          >
            <Phone className="size-5" aria-hidden />
          </a>
          <a
            href={site.smsHref}
            aria-label={`Text ${site.phoneDisplay}`}
            className="grid size-12 shrink-0 place-items-center rounded-xl border border-graphite text-bone active:bg-graphite"
          >
            <MessageSquare className="size-5" aria-hidden />
          </a>
          <a
            href="#quote"
            className="flex h-12 flex-1 items-center justify-center rounded-xl bg-leaf font-semibold text-ink active:bg-leaf-hover"
          >
            Request a Quote
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
