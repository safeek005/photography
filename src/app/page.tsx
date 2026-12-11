import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ScrollStorySection } from "@/components/ScrollStorySection";
import { HorizontalGallerySection } from "@/components/HorizontalGallerySection";
import { CollectionsSection } from "@/components/CollectionsSection";
import { AboutSection } from "@/components/AboutSection";
import { EnquirySection } from "@/components/EnquirySection";
import { ContactAndFooter } from "@/components/ContactAndFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#101010] text-[#F4F0E9]">
      <Navbar variant="overlay" />
      <main>
        <HeroSection />
        <ScrollStorySection />
        <HorizontalGallerySection />
        <CollectionsSection />
        <AboutSection />
        <EnquirySection />
      </main>
      <ContactAndFooter />
      <WhatsAppFloat />
    </div>
  );
}
