"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Frame & Forever on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#C6A77B]/55 bg-[#101010]/95 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F4F0E9] shadow-2xl transition-all duration-300 hover:border-[#C6A77B] hover:bg-[#C6A77B] hover:text-[#101010] sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-4 w-4 text-[#C6A77B] transition-colors group-hover:text-[#101010]" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
