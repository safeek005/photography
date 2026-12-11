import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#101010] text-[#F4F0E9]">
      <Navbar variant="solid" />
      <main className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-6 py-32 text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#C6A77B]">
          ARCHIVE NOTICE · 404
        </p>
        <h1 className="mt-5 font-serif text-5xl font-light md:text-6xl">
          This frame could not be found.
        </h1>
        <p className="mt-4 text-sm font-light leading-relaxed text-[#B7AA98]">
          The story or gallery you requested may have moved within our studio
          archive.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex min-h-[48px] items-center gap-3 bg-[#F4F0E9] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#101010] transition-colors hover:bg-[#C6A77B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>RETURN TO STUDIO HOME</span>
        </Link>
      </main>
    </div>
  );
}
