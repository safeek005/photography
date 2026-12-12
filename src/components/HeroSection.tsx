"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BRAND } from "@/data/site";
import { EDITORIAL_EASE, LineMaskReveal } from "./MotionPrimitives";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Exhibition opening"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#101010] p-3 sm:p-5 md:p-6"
    >
      {/* Exhibition Frame */}
      <div className="relative flex min-h-[calc(100svh-1.5rem)] w-full flex-1 flex-col justify-end overflow-hidden bg-[#101010] sm:min-h-[calc(100svh-2.5rem)] md:min-h-[calc(100svh-3rem)]">
        {/* Main Hero Portrait Image — full-bleed on phone/tablet, centered native-sharp portrait on laptop/desktop */}
        <div className="absolute inset-0 lg:inset-y-0 lg:left-1/2 lg:w-[min(48vw,576px)] lg:-translate-x-1/2 lg:overflow-hidden">
          <motion.div
            initial={prefersReduced ? false : { scale: 1.04 }}
            animate={prefersReduced ? false : { scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            className="relative h-full w-full"
          >
            <Image
              src="/images/frame-and-forever-hero.jpg"
              alt="Indian bride and groom in champagne-gold lehenga and ivory sherwani walking hand in hand through a sunlit sandstone palace courtyard"
              fill
              preload
              sizes="(max-width: 1023px) 100vw, 576px"
              className="object-cover object-[50%_42%] sm:object-[50%_38%] md:object-[50%_35%] lg:object-[50%_42%]"
            />
          </motion.div>

          {/* Subtle desktop-only side vignettes to blend the portrait into Obsidian seamlessly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-[#101010] to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-[#101010] to-transparent lg:block"
          />
        </div>

        {/* Quiet atmospheric scrim: unchanged on phone/tablet, lighter on laptop/desktop so warm tones shine */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#101010]/55 via-[#101010]/15 to-[#101010]/90 lg:from-[#101010]/20 lg:via-transparent lg:to-[#101010]/80"
        />

        {/* Exhibition Foreground: Minimal Label, Headline & Scroll Indicator Only */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-end px-6 pb-10 pt-32 md:px-10 md:pb-12 lg:px-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl lg:drop-shadow-[0_2px_14px_rgba(16,16,16,0.9)]">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease: EDITORIAL_EASE }}
                className="mb-4 text-[10px] font-medium uppercase tracking-[0.36em] text-[#C6A77B] sm:text-[11px]"
              >
                {BRAND.openingLocation}
              </motion.p>

              <h1 className="font-serif text-[clamp(2.25rem,4.8vw,4.25rem)] font-light leading-[1.06] tracking-[-0.015em] text-[#F4F0E9]">
                <LineMaskReveal delay={0.55}>
                  Some moments deserve
                </LineMaskReveal>
                <LineMaskReveal delay={0.75} className="italic text-[#F4F0E9]/95">
                  to live forever.
                </LineMaskReveal>
              </h1>
            </div>

            {/* Subtle Exhibition Scroll Indicator */}
            <motion.a
              href="#visual-story"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.05, ease: EDITORIAL_EASE }}
              aria-label="Scroll into the visual photography story"
              className="group inline-flex items-center gap-4 self-start text-[10px] uppercase tracking-[0.34em] text-[#F4F0E9]/75 transition-colors hover:text-[#C6A77B] md:self-end lg:mb-10"
            >
              <span>Scroll to enter</span>
              <span className="relative block h-10 w-px overflow-hidden bg-[#F4F0E9]/25">
                <motion.span
                  animate={
                    prefersReduced ? undefined : { y: ["-100%", "100%"] }
                  }
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-x-0 top-0 h-1/2 bg-[#C6A77B]"
                />
              </span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
