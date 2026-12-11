import type { Metadata } from "next";
import { StoriesArchiveClient } from "@/components/StoriesArchiveClient";
import { Navbar } from "@/components/Navbar";
import { ContactAndFooter } from "@/components/ContactAndFooter";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Stories & Portfolio Archive",
  description:
    "Explore sample wedding, pre-wedding, engagement, portrait, destination, and couture editorial stories curated by Frame & Forever.",
};

export default function StoriesIndexPage() {
  return (
    <div className="min-h-screen bg-[#101010] text-[#F4F0E9]">
      <Navbar variant="solid" />
      <main>
        <StoriesArchiveClient />
      </main>
      <ContactAndFooter />
      <WhatsAppFloat />
    </div>
  );
}
