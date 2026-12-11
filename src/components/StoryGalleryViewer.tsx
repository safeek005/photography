"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import type { StoryGallery } from "@/data/stories";
import {
  EDITORIAL_EASE,
  EditorialReveal,
  ImageCurtainReveal,
} from "./MotionPrimitives";

interface StoryGalleryViewerProps {
  story: StoryGallery;
  prevStory: StoryGallery;
  nextStory: StoryGallery;
}

export function StoryGalleryViewer({
  story,
  prevStory,
  nextStory,
}: StoryGalleryViewerProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % story.plates.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + story.plates.length) % story.plates.length
        );
      }
    };

    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, story.plates.length]);

  const activePlate =
    lightboxIndex !== null ? story.plates[lightboxIndex] : null;

  return (
    <article className="bg-[#101010] text-[#F4F0E9]">
      {/* Full-Screen Journal Cover Photograph */}
      <header className="relative flex min-h-[92svh] w-full flex-col justify-end overflow-hidden bg-[#101010]">
        <Image
          src={story.coverImage}
          alt={story.coverAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#101010]/65 via-[#101010]/20 to-[#101010]/92"
        />

        {/* Subtle Top Return Control */}
        <div className="absolute inset-x-0 top-24 z-20 mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-16">
          <Link
            href="/stories"
            className="inline-flex min-h-[40px] items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#F4F0E9]/85 transition-colors hover:text-[#C6A77B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>ALL STORIES</span>
          </Link>

          <Link
            href="/#stories"
            aria-label="Close journal and return to collections"
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#F4F0E9]/25 bg-[#101010]/45 px-4 text-[10px] uppercase tracking-[0.26em] text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B]"
          >
            <span>CLOSE</span>
            <X className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Cover Title & Description */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-14 pt-36 md:px-12 md:pb-20 lg:px-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <EditorialReveal>
                <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#C6A77B]">
                  {story.eventType} · {story.location}
                </p>
                <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.98] text-[#F4F0E9]">
                  {story.title}
                </h1>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-5">
              <EditorialReveal delay={0.12}>
                <p className="text-sm font-light leading-[1.85] text-[#F4F0E9]/85 md:text-base">
                  {story.editorialIntro}
                </p>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </header>

      {/* Journal Quote Interlude */}
      <div className="bg-[#101010] py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <EditorialReveal>
            <blockquote className="font-serif text-xl italic leading-relaxed text-[#F4F0E9]/90 md:text-3xl">
              {story.quote}
            </blockquote>
          </EditorialReveal>
        </div>
      </div>

      {/* Curated Journal Plates Sequence */}
      <section
        aria-label={`${story.title} photography journal`}
        className="bg-[#F4F0E9] py-20 text-[#101010] md:py-28"
      >
        <div className="mx-auto max-w-[1440px] space-y-20 px-6 md:space-y-28 md:px-12 lg:px-16">
          {story.plates.map((plate, index) => {
            const isPortrait = plate.aspect === "portrait";
            const isWide = plate.aspect === "wide";

            return (
              <figure
                key={plate.id}
                className={
                  isPortrait
                    ? "mx-auto max-w-xl"
                    : isWide
                      ? "w-full"
                      : "mx-auto max-w-5xl"
                }
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${plate.caption} in fullscreen viewer`}
                  className="group relative block w-full overflow-hidden bg-[#E5DEC9] text-left focus-visible:outline-[#8E6F47]"
                >
                  <ImageCurtainReveal
                    className={`relative w-full overflow-hidden ${
                      isPortrait
                        ? "aspect-[3/4]"
                        : isWide
                          ? "aspect-[16/10]"
                          : "aspect-[3/2]"
                    }`}
                  >
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      fill
                      sizes={
                        isPortrait
                          ? "(max-width: 768px) 100vw, 576px"
                          : "(max-width: 1024px) 100vw, 90vw"
                      }
                      className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                    />
                  </ImageCurtainReveal>

                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#101010]/70 text-[#F4F0E9] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#101010]/10 pb-3">
                  <span className="text-xs font-light tracking-wide text-[#1B1A18]/80 md:text-sm">
                    {plate.caption}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#8E6F47] transition-colors hover:text-[#101010]"
                  >
                    FULLSCREEN
                  </button>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* Previous / Next Story Navigation */}
      <nav
        aria-label="Previous and next story"
        className="border-t border-[#F4F0E9]/12 bg-[#1B1A18] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Link
              href={`/stories/${prevStory.slug}`}
              className="group flex flex-col justify-between border border-[#F4F0E9]/12 bg-[#101010]/55 p-8 transition-colors hover:border-[#C6A77B]/60"
            >
              <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#B7AA98] group-hover:text-[#C6A77B]">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>PREVIOUS STORY</span>
              </span>
              <div className="mt-6">
                <h2 className="font-serif text-3xl font-light text-[#F4F0E9]">
                  {prevStory.title}
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                  {prevStory.eventType} · {prevStory.location}
                </p>
              </div>
            </Link>

            <Link
              href={`/stories/${nextStory.slug}`}
              className="group flex flex-col justify-between border border-[#F4F0E9]/12 bg-[#101010]/55 p-8 text-right transition-colors hover:border-[#C6A77B]/60"
            >
              <span className="inline-flex items-center justify-end gap-2 text-[10px] uppercase tracking-[0.3em] text-[#B7AA98] group-hover:text-[#C6A77B]">
                <span>NEXT STORY</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <div className="mt-6">
                <h2 className="font-serif text-3xl font-light text-[#F4F0E9]">
                  {nextStory.title}
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                  {nextStory.eventType} · {nextStory.location}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* Fullscreen Image Viewer Lightbox */}
      <AnimatePresence>
        {activePlate && lightboxIndex !== null && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen photograph viewer"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#101010]/98 p-4 text-[#F4F0E9] sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="text-[11px] uppercase tracking-[0.28em] text-[#B7AA98]">
                <span className="text-[#C6A77B]">{story.title}</span>
                {" · "}
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(story.plates.length).padStart(2, "0")}
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close fullscreen viewer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F0E9]/25 text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative my-4 flex flex-1 items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + story.plates.length) %
                      story.plates.length
                  )
                }
                aria-label="Previous photograph"
                className="absolute left-2 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-[#F4F0E9]/20 bg-[#101010]/70 text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B] sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={activePlate.id}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="relative h-[62vh] w-full max-w-5xl sm:h-[70vh]"
              >
                <Image
                  src={activePlate.src}
                  alt={activePlate.alt}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </motion.div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % story.plates.length)
                }
                aria-label="Next photograph"
                className="absolute right-2 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-[#F4F0E9]/20 bg-[#101010]/70 text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B] sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-center gap-4 sm:hidden">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + story.plates.length) %
                        story.plates.length
                    )
                  }
                  aria-label="Previous photograph"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F0E9]/25 text-[#F4F0E9]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % story.plates.length)
                  }
                  aria-label="Next photograph"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F0E9]/25 text-[#F4F0E9]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <p className="mx-auto max-w-2xl text-center text-xs font-light tracking-wide text-[#B7AA98] sm:text-sm">
                {activePlate.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
