"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  HORIZONTAL_GALLERY_HEADER,
  HORIZONTAL_GALLERY_PLATES,
} from "@/data/exhibition";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalGallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth + 64);

          gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${getScrollDistance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => setProgress(self.progress),
            },
          });
        }, section);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Horizontal photography exhibition"
      className="relative overflow-hidden bg-[#F4F0E9] text-[#101010]"
    >
      {/* DESKTOP PINNED HORIZONTAL GALLERY */}
      <div className="hidden h-[100svh] flex-col justify-between py-12 md:flex motion-reduce:md:hidden">
        {/* Top Exhibition Header */}
        <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between px-8 lg:px-16">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#8E6F47]">
              {HORIZONTAL_GALLERY_HEADER.label}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-[#101010] lg:text-4xl">
              {HORIZONTAL_GALLERY_HEADER.title}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#1B1A18]/65">
              Archive Progress
            </span>
            <div className="h-px w-28 bg-[#101010]/15">
              <div
                className="h-px bg-[#8E6F47] transition-[width] duration-100"
                style={{ width: `${Math.max(6, progress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal Filmstrip Track */}
        <div
          ref={trackRef}
          className="flex w-max items-center gap-10 px-8 lg:gap-16 lg:px-16"
        >
          {HORIZONTAL_GALLERY_PLATES.map((plate) => {
            const isPortrait = plate.orientation === "portrait";
            return (
              <Link
                key={plate.id}
                href={`/stories/${plate.storySlug}`}
                className={`group flex shrink-0 flex-col ${
                  isPortrait
                    ? "md:w-[34vw] lg:w-[28vw] max-w-[400px]"
                    : "md:w-[54vw] lg:w-[48vw] max-w-[700px]"
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#E6DFD3] ${
                    isPortrait ? "aspect-[3/4] max-h-[58vh]" : "aspect-[16/10] max-h-[58vh]"
                  }`}
                >
                  <Image
                    src={plate.src}
                    alt={plate.alt}
                    fill
                    sizes={isPortrait ? "30vw" : "50vw"}
                    className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#101010]/15 pt-3">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#8E6F47]">
                      {plate.number} · {plate.location}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-light text-[#101010] transition-colors group-hover:text-[#8E6F47]">
                      {plate.title}
                    </h3>
                  </div>
                  <p className="max-w-xs text-right text-xs font-light leading-relaxed text-[#1B1A18]/70">
                    {plate.caption}
                  </p>
                </div>
              </Link>
            );
          })}

          {/* Clear Visual Ending Card */}
          <div className="flex w-[34vw] max-w-[460px] shrink-0 flex-col justify-center border-l border-[#101010]/15 pl-12 pr-16">
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#8E6F47]">
              END OF SEQUENCE
            </p>
            <h3 className="mt-4 font-serif text-4xl font-light leading-tight text-[#101010] lg:text-5xl">
              {HORIZONTAL_GALLERY_HEADER.endTitle}
            </h3>
            <p className="mt-3 text-sm font-light text-[#1B1A18]/75">
              {HORIZONTAL_GALLERY_HEADER.endDescription}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#stories"
                className="inline-flex items-center gap-2 border-b border-[#101010]/35 pb-1 text-[11px] font-medium uppercase tracking-[0.26em] text-[#101010] transition-colors hover:border-[#8E6F47] hover:text-[#8E6F47]"
              >
                <span>Collections</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/stories"
                className="inline-flex items-center gap-2 border-b border-[#101010]/35 pb-1 text-[11px] font-medium uppercase tracking-[0.26em] text-[#101010] transition-colors hover:border-[#8E6F47] hover:text-[#8E6F47]"
              >
                <span>Full Archive</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1440px] px-12 text-[10px] uppercase tracking-[0.28em] text-[#1B1A18]/50 lg:px-16">
          Click any plate to open its complete story journal
        </div>
      </div>

      {/* MOBILE & REDUCED-MOTION HORIZONTAL TOUCH GALLERY (No vertical scroll trap) */}
      <div className="py-16 md:hidden motion-reduce:md:block">
        <div className="px-5 sm:px-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E6F47]">
            EXHIBITION SEQUENCE · SWIPE ACROSS
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light text-[#101010]">
            {HORIZONTAL_GALLERY_HEADER.title}
          </h2>
        </div>

        <div className="mt-8 flex touch-pan-x snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
          {HORIZONTAL_GALLERY_PLATES.map((plate) => (
            <Link
              key={plate.id}
              href={`/stories/${plate.storySlug}`}
              className="w-[82vw] max-w-[360px] shrink-0 snap-center"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E6DFD3]">
                <Image
                  src={plate.src}
                  alt={plate.alt}
                  fill
                  sizes="82vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-[#8E6F47]">
                {plate.number} · {plate.location}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-light text-[#101010]">
                {plate.title}
              </h3>
              <p className="mt-1 text-xs font-light text-[#1B1A18]/75">
                {plate.caption}
              </p>
            </Link>
          ))}

          {/* Clear Visual Ending Card on Mobile */}
          <div className="flex w-[76vw] max-w-[320px] shrink-0 snap-center flex-col justify-center border-l border-[#101010]/15 pl-6 pr-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#8E6F47]">
              END OF SEQUENCE
            </p>
            <h3 className="mt-3 font-serif text-3xl font-light leading-tight text-[#101010]">
              {HORIZONTAL_GALLERY_HEADER.endTitle}
            </h3>
            <p className="mt-2 text-xs font-light text-[#1B1A18]/75">
              {HORIZONTAL_GALLERY_HEADER.endDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-5">
              <a
                href="#stories"
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#101010]/35 text-[11px] font-medium uppercase tracking-[0.24em] text-[#101010]"
              >
                <span>Collections</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/stories"
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#101010]/35 text-[11px] font-medium uppercase tracking-[0.24em] text-[#101010]"
              >
                <span>Archive</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
