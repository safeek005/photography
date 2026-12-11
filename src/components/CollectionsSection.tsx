"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  COLLECTIONS,
  COLLECTIONS_HEADER,
  type CollectionCategory,
} from "@/data/collections";
import { EditorialReveal, ImageCurtainReveal } from "./MotionPrimitives";

function CategoryMeta({ item }: { item: CollectionCategory }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3">
      <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#C6A77B]">
        {item.index} · {item.category}
      </span>
      <span className="text-[10px] uppercase tracking-[0.24em] text-[#B7AA98]">
        {item.location}
      </span>
    </div>
  );
}

export function CollectionsSection() {
  const [weddings, preWeddings, engagements, portraits, celebrations, editorial] =
    COLLECTIONS;

  return (
    <section
      id="stories"
      aria-labelledby="collections-heading"
      className="bg-[#101010] py-24 text-[#F4F0E9] md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        {/* Minimal Editorial Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0E9]/12 pb-12 md:flex-row md:items-end">
          <div>
            <EditorialReveal>
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#C6A77B]">
                {COLLECTIONS_HEADER.label}
              </p>
              <h2
                id="collections-heading"
                className="mt-4 font-serif text-[clamp(2.3rem,4.5vw,4rem)] font-light leading-[1.04]"
              >
                {COLLECTIONS_HEADER.headline}
              </h2>
            </EditorialReveal>
          </div>

          <EditorialReveal delay={0.1}>
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 border-b border-[#C6A77B]/45 pb-1 text-[11px] uppercase tracking-[0.28em] text-[#C6A77B] transition-colors hover:border-[#F4F0E9] hover:text-[#F4F0E9]"
            >
              <span>ALL STORY JOURNALS</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </EditorialReveal>
        </div>

        {/* 01 · WEDDINGS — Full-Screen Wide Composition */}
        <article className="mt-16 md:mt-24">
          <Link
            href={`/stories/${weddings.storySlug}`}
            className="group relative block overflow-hidden bg-[#1B1A18]"
          >
            <ImageCurtainReveal className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[21/9]">
              <Image
                src={weddings.primaryImage}
                alt={weddings.primaryAlt}
                fill
                sizes="(max-width: 768px) 100vw, 92vw"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/85 via-[#101010]/10 to-transparent" />
            </ImageCurtainReveal>

            <div className="p-5 sm:p-6 md:absolute md:inset-x-0 md:bottom-0 md:p-10">
              <CategoryMeta item={weddings} />
              <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                <h3 className="font-serif text-3xl font-light md:text-5xl">
                  {weddings.title}
                </h3>
                <span className="inline-flex min-h-[44px] items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#F4F0E9] transition-colors group-hover:text-[#C6A77B]">
                  <span>OPEN GALLERY</span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </article>

        {/* 02 · PRE-WEDDINGS — Asymmetric Dual Plate Split */}
        <article className="mt-24 grid grid-cols-1 items-center gap-10 md:mt-32 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link
              href={`/stories/${preWeddings.storySlug}`}
              className="group block overflow-hidden bg-[#1B1A18]"
            >
              <ImageCurtainReveal className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={preWeddings.primaryImage}
                  alt={preWeddings.primaryAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </ImageCurtainReveal>
            </Link>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <EditorialReveal>
              <CategoryMeta item={preWeddings} />
              <h3 className="mt-4 font-serif text-3xl font-light md:text-4xl">
                {preWeddings.title}
              </h3>
              <p className="mt-2 text-sm font-light text-[#B7AA98]">
                {preWeddings.subtitle}
              </p>
            </EditorialReveal>

            {preWeddings.secondaryImage && (
              <Link
                href={`/stories/${preWeddings.storySlug}`}
                className="group mt-6 block overflow-hidden bg-[#1B1A18]"
              >
                <ImageCurtainReveal
                  delay={0.12}
                  className="relative aspect-[3/4] w-full overflow-hidden sm:w-4/5"
                >
                  <Image
                    src={preWeddings.secondaryImage}
                    alt={preWeddings.secondaryAlt ?? preWeddings.title}
                    fill
                    sizes="(max-width: 1024px) 80vw, 28vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                  />
                </ImageCurtainReveal>
              </Link>
            )}
          </div>
        </article>

        {/* 03 · ENGAGEMENTS — Overlapping Layered Composition */}
        <article className="mt-24 grid grid-cols-1 items-center gap-10 md:mt-36 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-4">
            <EditorialReveal>
              <CategoryMeta item={engagements} />
              <h3 className="mt-4 font-serif text-3xl font-light md:text-4xl">
                {engagements.title}
              </h3>
              <p className="mt-3 text-sm font-light text-[#B7AA98]">
                {engagements.subtitle}
              </p>
              <Link
                href={`/stories/${engagements.storySlug}`}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 border-b border-[#F4F0E9]/30 pb-1 text-[11px] uppercase tracking-[0.26em] text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B]"
              >
                <span>ENTER STORY</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </EditorialReveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-8">
            <div className="relative pb-8 sm:pb-16 lg:pl-12">
              <Link
                href={`/stories/${engagements.storySlug}`}
                className="group block overflow-hidden bg-[#1B1A18]"
              >
                <ImageCurtainReveal className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={engagements.primaryImage}
                    alt={engagements.primaryAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                </ImageCurtainReveal>
              </Link>

              {engagements.secondaryImage && (
                <Link
                  href={`/stories/${engagements.storySlug}`}
                  className="group relative mt-5 block w-4/5 overflow-hidden border border-[#101010] bg-[#1B1A18] sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-5/12"
                >
                  <ImageCurtainReveal
                    delay={0.15}
                    className="relative aspect-[3/4] w-full overflow-hidden"
                  >
                    <Image
                      src={engagements.secondaryImage}
                      alt={engagements.secondaryAlt ?? engagements.title}
                      fill
                      sizes="(max-width: 640px) 66vw, 25vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                    />
                  </ImageCurtainReveal>
                </Link>
              )}
            </div>
          </div>
        </article>

        {/* 04 · PORTRAITS — Vertical Monolith Gallery Frame */}
        <article className="mt-24 border-y border-[#F4F0E9]/10 py-20 md:mt-36 md:py-28">
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <Link
                href={`/stories/${portraits.storySlug}`}
                className="group block overflow-hidden bg-[#1B1A18]"
              >
                <ImageCurtainReveal className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={portraits.primaryImage}
                    alt={portraits.primaryAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                </ImageCurtainReveal>
              </Link>
            </div>

            <div className="md:col-span-5">
              <EditorialReveal>
                <CategoryMeta item={portraits} />
                <h3 className="mt-4 font-serif text-4xl font-light md:text-5xl">
                  {portraits.title}
                </h3>
                <p className="mt-3 text-sm font-light text-[#B7AA98]">
                  {portraits.subtitle}
                </p>
                <Link
                  href={`/stories/${portraits.storySlug}`}
                  className="mt-8 inline-flex min-h-[44px] items-center gap-2 border-b border-[#F4F0E9]/30 pb-1 text-[11px] uppercase tracking-[0.26em] text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B]"
                >
                  <span>VIEW PORTRAITS</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </EditorialReveal>
            </div>
          </div>
        </article>

        {/* 05 · CELEBRATIONS — Staggered Dual-Landscape Pair */}
        <article className="mt-24 md:mt-32">
          <CategoryMeta item={celebrations} />
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <Link
                href={`/stories/${celebrations.storySlug}`}
                className="group block overflow-hidden bg-[#1B1A18]"
              >
                <ImageCurtainReveal className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image
                    src={celebrations.primaryImage}
                    alt={celebrations.primaryAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                </ImageCurtainReveal>
              </Link>
              <div className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-serif text-3xl font-light">
                    {celebrations.title}
                  </h3>
                  <p className="mt-1 text-sm font-light text-[#B7AA98]">
                    {celebrations.subtitle}
                  </p>
                </div>
                <Link
                  href={`/stories/${celebrations.storySlug}`}
                  aria-label={`Open ${celebrations.title} story`}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F4F0E9]/25 text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {celebrations.secondaryImage && (
              <div className="lg:col-span-6 lg:pb-12">
                <Link
                  href={`/stories/${celebrations.storySlug}`}
                  className="group block overflow-hidden bg-[#1B1A18]"
                >
                  <ImageCurtainReveal
                    delay={0.14}
                    className="relative aspect-[16/10] w-full overflow-hidden"
                  >
                    <Image
                      src={celebrations.secondaryImage}
                      alt={celebrations.secondaryAlt ?? celebrations.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                    />
                  </ImageCurtainReveal>
                </Link>
              </div>
            )}
          </div>
        </article>

        {/* 06 · FASHION & EDITORIAL — Twin Vertical Couture Spread */}
        <article className="mt-24 bg-[#1B1A18] p-6 sm:p-10 md:mt-36 lg:p-14">
          <CategoryMeta item={editorial} />
          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Link
                href={`/stories/${editorial.storySlug}`}
                className="group block overflow-hidden bg-[#101010]"
              >
                <ImageCurtainReveal className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={editorial.primaryImage}
                    alt={editorial.primaryAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  />
                </ImageCurtainReveal>
              </Link>
            </div>

            <div className="lg:col-span-4">
              {editorial.secondaryImage && (
                <Link
                  href={`/stories/${editorial.storySlug}`}
                  className="group block overflow-hidden bg-[#101010]"
                >
                  <ImageCurtainReveal
                    delay={0.12}
                    className="relative aspect-[3/4] w-full overflow-hidden"
                  >
                    <Image
                      src={editorial.secondaryImage}
                      alt={editorial.secondaryAlt ?? editorial.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 30vw"
                      className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                    />
                  </ImageCurtainReveal>
                </Link>
              )}
            </div>

            <div className="lg:col-span-3">
              <EditorialReveal delay={0.18}>
                <h3 className="font-serif text-3xl font-light text-[#F4F0E9] md:text-4xl">
                  {editorial.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#B7AA98]">
                  {editorial.subtitle}
                </p>
                <Link
                  href={`/stories/${editorial.storySlug}`}
                  className="mt-7 inline-flex min-h-[44px] items-center gap-2 border-b border-[#C6A77B]/45 pb-1 text-[11px] uppercase tracking-[0.26em] text-[#C6A77B] transition-colors hover:border-[#F4F0E9] hover:text-[#F4F0E9]"
                >
                  <span>VIEW EDITORIAL</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </EditorialReveal>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
