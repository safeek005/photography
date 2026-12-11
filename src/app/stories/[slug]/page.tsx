import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  STORIES,
  getAdjacentStories,
  getStoryBySlug,
} from "@/data/stories";
import { Navbar } from "@/components/Navbar";
import { StoryGalleryViewer } from "@/components/StoryGalleryViewer";
import { ContactAndFooter } from "@/components/ContactAndFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export function generateStaticParams() {
  return STORIES.map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/stories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);

  if (!story) {
    return {
      title: "Story Not Found",
    };
  }

  return {
    title: `${story.title} — ${story.eventType}`,
    description: story.editorialIntro,
    openGraph: {
      title: `${story.title} | Frame & Forever`,
      description: story.editorialIntro,
      images: [
        {
          url: story.coverImage,
          alt: story.coverAlt,
        },
      ],
    },
  };
}

export default async function StoryDetailPage({
  params,
}: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  const { prev, next } = getAdjacentStories(story.slug);

  return (
    <div className="min-h-screen bg-[#101010] text-[#F4F0E9]">
      <Navbar variant="solid" />
      <main>
        <StoryGalleryViewer story={story} prevStory={prev} nextStory={next} />
      </main>
      <ContactAndFooter />
      <WhatsAppFloat />
    </div>
  );
}
