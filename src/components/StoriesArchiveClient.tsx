"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { STORIES } from "@/data/stories";
import { EditorialReveal, ImageCurtainReveal } from "./MotionPrimitives";

export function StoriesArchiveClient() {
  const categories = [
    "All Stories",
    ...Array.from(new Set(STORIES.map((s) => s.eventType))),
  ];
  const [selectedCategory, setSelectedCategory] = useState("All Stories");

  const filtered =
    selectedCategory === "All Stories"
      ? STORIES
      : STORIES.filter((s) => s.eventType === selectedCategory);

  return (
    <div className="bg-[#101010] pt-28 pb-24 text-[#F4F0E9] md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <EditorialReveal>
          <Link
            href="/#stories"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#B7AA98] transition-colors hover:text-[#C6A77B]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>BACK TO HOME</span>
          </Link>

          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.34em] text-[#C6A77B]">
            CURATED ARCHIVE · SAMPLE GALLERIES
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,4.8rem)] font-light leading-[1.03]">
            Stories Preserved in Light
          </h1>
          <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-[#B7AA98]">
            Select any celebration below to enter its full editorial sequence,
            complete with fullscreen gallery viewing and story notes.
          </p>
        </EditorialReveal>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter stories by celebration type"
          className="mt-10 flex flex-wrap gap-3 border-b border-[#F4F0E9]/12 pb-6"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] px-4 py-2 text-[11px] uppercase tracking-[0.22em] transition-colors ${
                  active
                    ? "bg-[#C6A77B] font-medium text-[#101010]"
                    : "border border-[#F4F0E9]/18 text-[#B7AA98] hover:border-[#C6A77B]/60 hover:text-[#F4F0E9]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Stories Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {filtered.map((story, idx) => (
            <EditorialReveal key={story.slug} delay={idx * 0.06}>
              <article className="group">
                <Link
                  href={`/stories/${story.slug}`}
                  className="block overflow-hidden bg-[#1B1A18]"
                >
                  <ImageCurtainReveal className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={story.coverImage}
                      alt={story.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 46vw"
                      className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                    />
                  </ImageCurtainReveal>
                </Link>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#C6A77B]">
                    {story.eventType}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#B7AA98]">
                    {story.plates.length} Plates · {story.location}
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-3xl font-light text-[#F4F0E9]">
                  <Link
                    href={`/stories/${story.slug}`}
                    className="transition-colors hover:text-[#C6A77B]"
                  >
                    {story.title}
                  </Link>
                </h2>

                <p className="mt-3 line-clamp-2 text-sm font-light leading-relaxed text-[#B7AA98]">
                  {story.editorialIntro}
                </p>

                <Link
                  href={`/stories/${story.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#F4F0E9] transition-colors hover:text-[#C6A77B]"
                >
                  <span className="border-b border-[#F4F0E9]/30 pb-0.5">
                    OPEN STORY GALLERY
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
