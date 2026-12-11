"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { BRAND, CONTACT_DETAILS, NAVIGATION } from "@/data/site";

export function ContactAndFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#F4F0E9]/10 bg-[#101010] py-12 text-[#F4F0E9]">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 md:flex-row md:items-center md:px-12 lg:px-16">
        <div className="space-y-1.5">
          <p className="font-serif text-lg tracking-[0.3em] text-[#F4F0E9]">
            {BRAND.name}
          </p>
          <p className="text-[11px] tracking-[0.18em] text-[#B7AA98]/75">
            &copy; {BRAND.copyrightYear} {BRAND.name} · Fictional sample studio ·{" "}
            {CONTACT_DETAILS.email}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-6 md:gap-8">
            {NAVIGATION.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-[11px] uppercase tracking-[0.26em] text-[#B7AA98] transition-colors hover:text-[#C6A77B]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/stories"
                className="text-[11px] uppercase tracking-[0.26em] text-[#B7AA98] transition-colors hover:text-[#C6A77B]"
              >
                ARCHIVE
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex h-10 w-10 items-center justify-center self-start rounded-full border border-[#F4F0E9]/20 text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B] md:self-auto"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
