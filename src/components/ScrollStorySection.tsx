"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCROLL_STORY_SCENES } from "@/data/exhibition";

gsap.registerPlugin(ScrollTrigger);

const SCENE_LABELS = [
  "01 · Opening Frame",
  "02 · The Details",
  "03 · The People",
  "04 · The Celebration",
  "05 · The Last Frame",
];

export function ScrollStorySection() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeScene, setActiveScene] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          // Initial visual states for scenes 2-5
          gsap.set(".ss-scene-2, .ss-scene-3, .ss-scene-4, .ss-scene-5", {
            autoAlpha: 0,
          });
          gsap.set(".ss-s1-img", { scale: 1 });
          gsap.set(".ss-s2-card-a", { yPercent: 12, scale: 1.06 });
          gsap.set(".ss-s2-card-b", { yPercent: 20, scale: 1.08 });
          gsap.set(".ss-s2-card-c", { yPercent: 16, scale: 1.05 });
          gsap.set(".ss-s3-bg", { scale: 1.08 });
          gsap.set(".ss-s3-inset", { yPercent: 18, opacity: 0 });
          gsap.set(".ss-s4-track", { xPercent: 8 });
          gsap.set(".ss-s4-layer", { yPercent: 10 });
          gsap.set(".ss-s5-img", { scale: 1.1 });
          gsap.set(".ss-s5-text", { y: 24, opacity: 0 });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: "+=420%",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              onUpdate: (self) => {
                const p = self.progress;
                setScrollProgress(p);
                if (p < 0.2) setActiveScene(0);
                else if (p < 0.42) setActiveScene(1);
                else if (p < 0.64) setActiveScene(2);
                else if (p < 0.84) setActiveScene(3);
                else setActiveScene(4);
              },
            },
          });

          // SCENE 01 (0.00 -> 0.22): Opening Frame slowly scales and yields to Details
          tl.to(".ss-s1-img", { scale: 1.14, duration: 0.22 }, 0)
            .to(".ss-s1-text", { y: -24, opacity: 0, duration: 0.14 }, 0.1)
            .to(".ss-scene-1", { autoAlpha: 0, duration: 0.12 }, 0.16)

            // SCENE 02 (0.16 -> 0.42): Close-up Details cross-reveal & float upward
            .to(".ss-scene-2", { autoAlpha: 1, duration: 0.12 }, 0.16)
            .to(
              ".ss-s2-card-a",
              { yPercent: -4, scale: 1, duration: 0.26 },
              0.16
            )
            .to(
              ".ss-s2-card-b",
              { yPercent: -8, scale: 1, duration: 0.26 },
              0.18
            )
            .to(
              ".ss-s2-card-c",
              { yPercent: -5, scale: 1, duration: 0.26 },
              0.2
            )
            .to(".ss-scene-2", { autoAlpha: 0, duration: 0.12 }, 0.38)

            // SCENE 03 (0.38 -> 0.64): Full-screen People & Emotion with timed editorial overlay
            .to(".ss-scene-3", { autoAlpha: 1, duration: 0.12 }, 0.38)
            .to(".ss-s3-bg", { scale: 1, duration: 0.26 }, 0.38)
            .to(
              ".ss-s3-inset",
              { yPercent: 0, opacity: 1, duration: 0.14 },
              0.45
            )
            .to(".ss-scene-3", { autoAlpha: 0, duration: 0.12 }, 0.6)

            // SCENE 04 (0.60 -> 0.86): Wide Celebration frames gliding horizontally + parallax
            .to(".ss-scene-4", { autoAlpha: 1, duration: 0.12 }, 0.6)
            .to(".ss-s4-track", { xPercent: -18, duration: 0.28 }, 0.6)
            .to(".ss-s4-layer", { yPercent: -6, duration: 0.28 }, 0.6)
            .to(".ss-scene-4", { autoAlpha: 0, duration: 0.12 }, 0.82)

            // SCENE 05 (0.82 -> 1.00): Last Frame full-screen stillness & closing words
            .to(".ss-scene-5", { autoAlpha: 1, duration: 0.12 }, 0.82)
            .to(".ss-s5-img", { scale: 1, duration: 0.18 }, 0.82)
            .to(".ss-s5-text", { y: 0, opacity: 1, duration: 0.12 }, 0.86);
        }, stage);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  const { scene1, scene2, scene3, scene4, scene5 } = SCROLL_STORY_SCENES;

  return (
    <div
      id="visual-story"
      ref={wrapperRef}
      aria-label="Scroll-driven wedding photography story"
      className="relative bg-[#101010] text-[#F4F0E9]"
    >
      {/* DESKTOP / TABLET PINNED CINEMA STAGE */}
      <div
        ref={stageRef}
        className="relative hidden h-[100svh] w-full overflow-hidden bg-[#101010] md:block motion-reduce:md:hidden"
      >
        {/* Minimal Persistent Scene Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-1/2 z-30 flex -translate-y-1/2 flex-col items-end gap-3 lg:right-12"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C6A77B]">
            {SCENE_LABELS[activeScene]}
          </span>
          <div className="relative h-28 w-px bg-[#F4F0E9]/20">
            <div
              className="absolute inset-x-0 top-0 bg-[#C6A77B] transition-[height] duration-150"
              style={{ height: `${Math.max(8, scrollProgress * 100)}%` }}
            />
          </div>
        </div>

        {/* SCENE 01 — THE OPENING FRAME */}
        <div className="ss-scene-1 absolute inset-0 z-10 overflow-hidden">
          <div className="ss-s1-img relative h-full w-full">
            <Image
              src={scene1.src}
              alt={scene1.alt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/85 via-[#101010]/20 to-[#101010]/45" />
          </div>
          <div className="ss-s1-text absolute inset-x-0 bottom-14 z-20 mx-auto max-w-[1440px] px-12 lg:px-16">
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#C6A77B]">
              {scene1.label} · {scene1.location}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#F4F0E9] lg:text-6xl">
              {scene1.title}
            </h2>
            <p className="mt-2 max-w-lg text-sm font-light text-[#F4F0E9]/80">
              {scene1.caption}
            </p>
          </div>
        </div>

        {/* SCENE 02 — THE DETAILS */}
        <div className="ss-scene-2 absolute inset-0 z-10 flex items-center bg-[#101010] px-8 lg:px-16">
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-5 lg:gap-8">
            <div className="col-span-4 space-y-3">
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#C6A77B]">
                {scene2.label}
              </p>
              <h2 className="font-serif text-3xl font-light leading-[1.08] text-[#F4F0E9] lg:text-5xl">
                {scene2.title}
              </h2>
              <p className="text-xs font-light leading-relaxed text-[#B7AA98] lg:text-sm">
                {scene2.caption}
              </p>
              <div className="ss-s2-card-c relative mt-4 aspect-[16/10] max-h-[26vh] w-full overflow-hidden">
                <Image
                  src={scene2.frames[2].src}
                  alt={scene2.frames[2].alt}
                  fill
                  sizes="28vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#B7AA98]">
                {scene2.frames[2].caption}
              </p>
            </div>

            <div className="ss-s2-card-a col-span-4 space-y-3">
              <div className="relative aspect-[3/4] max-h-[58vh] w-full overflow-hidden">
                <Image
                  src={scene2.frames[0].src}
                  alt={scene2.frames[0].alt}
                  fill
                  sizes="30vw"
                  className="object-cover object-top"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C6A77B]">
                {scene2.frames[0].caption}
              </p>
            </div>

            <div className="ss-s2-card-b col-span-4 space-y-3 pt-10 lg:pt-14">
              <div className="relative aspect-[3/4] max-h-[58vh] w-full overflow-hidden">
                <Image
                  src={scene2.frames[1].src}
                  alt={scene2.frames[1].alt}
                  fill
                  sizes="30vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#B7AA98]">
                {scene2.frames[1].caption}
              </p>
            </div>
          </div>
        </div>

        {/* SCENE 03 — THE PEOPLE */}
        <div className="ss-scene-3 absolute inset-0 z-10 overflow-hidden bg-[#101010]">
          <div className="ss-s3-bg relative h-full w-full">
            <Image
              src={scene3.frames[0].src}
              alt={scene3.frames[0].alt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#101010]/85 via-[#101010]/35 to-[#101010]/60" />
          </div>

          <div className="absolute inset-0 z-20 mx-auto grid max-w-[1440px] grid-cols-12 items-end gap-6 px-8 pb-12 lg:gap-8 lg:px-16 lg:pb-14">
            <div className="col-span-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#C6A77B]">
                {scene3.label}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light leading-[1.06] text-[#F4F0E9] lg:text-6xl">
                {scene3.title}
              </h2>
              <p className="mt-3 max-w-md text-xs font-light leading-relaxed text-[#F4F0E9]/85 lg:text-sm">
                {scene3.caption}
              </p>
            </div>

            <div className="ss-s3-inset col-span-5 col-start-8 grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="relative aspect-[3/4] max-h-[38vh] overflow-hidden border border-[#F4F0E9]/15">
                  <Image
                    src={scene3.frames[1].src}
                    alt={scene3.frames[1].alt}
                    fill
                    sizes="18vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B7AA98]">
                  {scene3.frames[1].caption}
                </p>
              </div>
              <div className="space-y-2 pt-6 lg:pt-8">
                <div className="relative aspect-[3/4] max-h-[38vh] overflow-hidden border border-[#F4F0E9]/15">
                  <Image
                    src={scene3.frames[2].src}
                    alt={scene3.frames[2].alt}
                    fill
                    sizes="18vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B7AA98]">
                  {scene3.frames[2].caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SCENE 04 — THE CELEBRATION (Horizontal movement + parallax) */}
        <div className="ss-scene-4 absolute inset-0 z-10 flex flex-col justify-center overflow-hidden bg-[#1B1A18] px-8 lg:px-16">
          <div className="mx-auto mb-6 w-full max-w-[1440px]">
            <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#C6A77B]">
              {scene4.label}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-[#F4F0E9] lg:text-5xl">
              {scene4.title}
            </h2>
          </div>

          <div className="ss-s4-track flex w-[130vw] items-center gap-6 lg:gap-8">
            <div className="w-[48vw] shrink-0 space-y-3">
              <div className="relative aspect-[16/10] max-h-[52vh] w-full overflow-hidden">
                <Image
                  src={scene4.frames[0].src}
                  alt={scene4.frames[0].alt}
                  fill
                  sizes="48vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C6A77B]">
                {scene4.frames[0].caption}
              </p>
            </div>

            <div className="ss-s4-layer w-[26vw] shrink-0 space-y-3">
              <div className="relative aspect-[3/4] max-h-[52vh] w-full overflow-hidden">
                <Image
                  src={scene4.frames[1].src}
                  alt={scene4.frames[1].alt}
                  fill
                  sizes="26vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#B7AA98]">
                {scene4.frames[1].caption}
              </p>
            </div>

            <div className="w-[42vw] shrink-0 space-y-3">
              <div className="relative aspect-[3/2] max-h-[52vh] w-full overflow-hidden">
                <Image
                  src={scene4.frames[2].src}
                  alt={scene4.frames[2].alt}
                  fill
                  sizes="42vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#B7AA98]">
                {scene4.frames[2].caption}
              </p>
            </div>
          </div>
        </div>

        {/* SCENE 05 — THE LAST FRAME */}
        <div className="ss-scene-5 absolute inset-0 z-10 flex items-center justify-center overflow-hidden bg-[#101010]">
          <div className="ss-s5-img relative h-full w-full">
            <Image
              src={scene5.src}
              alt={scene5.alt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[#101010]/55" />
          </div>

          <div className="ss-s5-text absolute z-20 max-w-4xl px-8 text-center">
            <p className="text-[10px] font-medium uppercase tracking-[0.36em] text-[#C6A77B]">
              {scene5.label}
            </p>
            <h2 className="mt-5 font-serif text-5xl font-light leading-[1.03] text-[#F4F0E9] lg:text-7xl">
              {scene5.headlineLine1}
              <span className="block italic text-[#C6A77B]">
                {scene5.headlineLine2}
              </span>
            </h2>
            <p className="mt-5 text-sm font-light tracking-wide text-[#F4F0E9]/85 md:text-base">
              {scene5.caption}
            </p>
          </div>
        </div>
      </div>

      {/* MOBILE & REDUCED-MOTION NATURAL VERTICAL SEQUENCE */}
      <div className="space-y-14 py-14 md:hidden motion-reduce:md:block">
        {/* Scene 01 */}
        <div className="px-5 sm:px-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A77B]">
            {scene1.label}
          </p>
          <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden">
            <Image
              src={scene1.src}
              alt={scene1.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <h2 className="mt-4 font-serif text-3xl font-light">{scene1.title}</h2>
          <p className="mt-1.5 text-sm font-light text-[#B7AA98]">{scene1.caption}</p>
        </div>

        {/* Scene 02 */}
        <div className="px-5 sm:px-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A77B]">
            {scene2.label}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light">{scene2.title}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {scene2.frames.slice(0, 2).map((frame) => (
              <div key={frame.src} className="space-y-1.5">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    sizes="48vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B7AA98]">
                  {frame.caption}
                </p>
              </div>
            ))}
            <div className="col-span-2 mt-1 space-y-1.5">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={scene2.frames[2].src}
                  alt={scene2.frames[2].alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#B7AA98]">
                {scene2.frames[2].caption}
              </p>
            </div>
          </div>
        </div>

        {/* Scene 03 */}
        <div className="px-5 sm:px-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A77B]">
            {scene3.label}
          </p>
          <div className="relative mt-3 aspect-[3/2] w-full overflow-hidden">
            <Image
              src={scene3.frames[0].src}
              alt={scene3.frames[0].alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <h2 className="mt-4 font-serif text-3xl font-light">{scene3.title}</h2>
          <p className="mt-1.5 text-sm font-light text-[#B7AA98]">{scene3.caption}</p>
        </div>

        {/* Scene 04 */}
        <div className="px-5 sm:px-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#C6A77B]">
            {scene4.label}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light">{scene4.title}</h2>
          <div className="mt-4 space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={scene4.frames[0].src}
                alt={scene4.frames[0].alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={scene4.frames[1].src}
                  alt={scene4.frames[1].alt}
                  fill
                  sizes="48vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={scene4.frames[2].src}
                  alt={scene4.frames[2].alt}
                  fill
                  sizes="48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scene 05 */}
        <div className="relative flex min-h-[70svh] items-center justify-center overflow-hidden">
          <Image
            src={scene5.src}
            alt={scene5.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#101010]/55" />
          <div className="relative z-10 px-6 text-center">
            <p className="text-[10px] uppercase tracking-[0.32em] text-[#C6A77B]">
              {scene5.label}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-tight">
              {scene5.headlineLine1}
              <span className="block italic text-[#C6A77B]">
                {scene5.headlineLine2}
              </span>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
