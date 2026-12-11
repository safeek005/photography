"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BRAND } from "@/data/site";
import { EDITORIAL_EASE, LineMaskReveal } from "./MotionPrimitives";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || prefersReduced) return;
    vid.play().catch(() => {
      setVideoFailed(true);
    });
  }, [prefersReduced, isMobile]);

  const activeVideoSrc = isMobile
    ? "/videos/hero-film-mobile.mp4"
    : "/videos/hero-film.mp4";

  return (
    <section
      id="home"
      aria-label="Exhibition opening"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#101010] p-3 sm:p-5 md:p-6"
    >
      {/* Exhibition Frame */}
      <div className="relative flex min-h-[calc(100svh-1.5rem)] w-full flex-1 flex-col justify-end overflow-hidden sm:min-h-[calc(100svh-2.5rem)] md:min-h-[calc(100svh-3rem)]">
        {/* Background Video + Poster */}
        <motion.div
          initial={prefersReduced ? false : { scale: 1.06 }}
          animate={prefersReduced ? false : { scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero-poster.jpg"
            alt="Golden hour Indian bride and groom walking hand in hand through a sunlit Udaipur courtyard"
            fill
            preload
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {!prefersReduced && !videoFailed && (
          <video
            ref={videoRef}
            key={activeVideoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-poster.jpg"
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={activeVideoSrc} type="video/mp4" />
          </video>
        )}

        {/* Quiet atmospheric scrim so photography shines */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#101010]/55 via-[#101010]/15 to-[#101010]/85"
        />

        {/* Exhibition Foreground: Minimal Label, Headline & Scroll Indicator Only */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-end px-6 pb-10 pt-32 md:px-10 md:pb-12 lg:px-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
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
              className="group inline-flex items-center gap-4 self-start text-[10px] uppercase tracking-[0.34em] text-[#F4F0E9]/75 transition-colors hover:text-[#C6A77B] md:self-end"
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
