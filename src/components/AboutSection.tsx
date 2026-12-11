"use client";

import Image from "next/image";
import { ABOUT_STUDIO } from "@/data/experience";
import { EditorialReveal, ImageCurtainReveal } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F4F0E9] py-24 text-[#101010] md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* One Powerful Photographer Portrait */}
          <div className="lg:col-span-6">
            <ImageCurtainReveal className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5DEC9]">
              <Image
                src={ABOUT_STUDIO.portraitImage}
                alt={ABOUT_STUDIO.portraitAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
            </ImageCurtainReveal>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.26em] text-[#1B1A18]/65">
              <span>{ABOUT_STUDIO.founderName}</span>
              <span className="text-[#8E6F47]">{ABOUT_STUDIO.founderRole}</span>
            </div>
          </div>

          {/* Minimal Editorial Headline & Short Introduction */}
          <div className="lg:col-span-5 lg:col-start-8">
            <EditorialReveal>
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#8E6F47]">
                {ABOUT_STUDIO.label}
              </p>
              <h2
                id="about-heading"
                className="mt-5 font-serif text-[clamp(2.3rem,4.3vw,3.9rem)] font-light leading-[1.06] tracking-[-0.015em] text-[#101010]"
              >
                {ABOUT_STUDIO.headline}
              </h2>
              <div className="mt-7 h-px w-14 bg-[#C6A77B]" />
              <p className="mt-7 text-base font-light leading-[1.85] text-[#1B1A18]/80">
                {ABOUT_STUDIO.introduction}
              </p>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
