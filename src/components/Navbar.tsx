"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BRAND, CONTACT_DETAILS, NAVIGATION } from "@/data/site";
import { EDITORIAL_EASE } from "./MotionPrimitives";

interface NavbarProps {
  variant?: "overlay" | "solid";
}

export function Navbar({ variant = "overlay" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (variant === "solid") return;

    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [variant]);

  const isSolidNav = variant === "solid" || scrolled;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={prefersReduced ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.9,
          delay: variant === "overlay" ? 0.25 : 0,
          ease: EDITORIAL_EASE,
        }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          isSolidNav
            ? "border-b border-[#F4F0E9]/10 bg-[#101010]/88 backdrop-blur-md"
            : "bg-gradient-to-b from-[#101010]/65 via-[#101010]/20 to-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-16"
        >
          <Link
            href="/#home"
            className="group inline-flex items-center focus-visible:outline-[#C6A77B]"
          >
            <span className="font-serif text-lg tracking-[0.3em] text-[#F4F0E9] transition-colors group-hover:text-[#C6A77B] md:text-xl">
              {BRAND.name}
            </span>
          </Link>

          {/* Desktop Navigation: STORIES | ABOUT | CONTACT */}
          <ul className="hidden items-center gap-10 md:flex lg:gap-12">
            {NAVIGATION.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="relative py-2 text-[11px] font-medium uppercase tracking-[0.28em] text-[#F4F0E9]/85 transition-colors duration-300 hover:text-[#C6A77B]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F0E9]/20 text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B] md:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </nav>
      </motion.header>

      {/* Fullscreen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#101010] px-6 py-6 text-[#F4F0E9]"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-lg tracking-[0.3em] text-[#F4F0E9]">
                {BRAND.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A77B]/35 text-[#F4F0E9] transition-colors hover:border-[#C6A77B] hover:text-[#C6A77B]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="my-auto">
              <ul className="flex flex-col gap-6">
                <li>
                  <Link
                    href="/#home"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-between border-b border-[#F4F0E9]/10 py-2 font-serif text-3xl tracking-[0.12em] text-[#F4F0E9] transition-colors hover:text-[#C6A77B]"
                  >
                    <span>EXHIBITION</span>
                    <span className="font-sans text-xs tracking-[0.25em] text-[#C6A77B]">
                      01
                    </span>
                  </Link>
                </li>
                {NAVIGATION.map((item, idx) => (
                  <motion.li
                    key={item.label}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.06 + idx * 0.06,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[48px] items-center justify-between border-b border-[#F4F0E9]/10 py-2 font-serif text-3xl tracking-[0.12em] text-[#F4F0E9] transition-colors hover:text-[#C6A77B]"
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-xs tracking-[0.25em] text-[#C6A77B]">
                        0{idx + 2}
                      </span>
                    </Link>
                  </motion.li>
                ))}
                <li>
                  <Link
                    href="/stories"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-between border-b border-[#F4F0E9]/10 py-2 font-serif text-3xl tracking-[0.12em] text-[#F4F0E9] transition-colors hover:text-[#C6A77B]"
                  >
                    <span>ARCHIVE</span>
                    <span className="font-sans text-xs tracking-[0.25em] text-[#C6A77B]">
                      05
                    </span>
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="space-y-1.5 border-t border-[#F4F0E9]/12 pt-5 text-xs tracking-[0.18em] text-[#B7AA98]">
              <p>{CONTACT_DETAILS.email}</p>
              <p className="text-[#C6A77B]">{CONTACT_DETAILS.availabilityNote}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
