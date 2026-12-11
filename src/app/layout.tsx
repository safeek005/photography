import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: `${BRAND.name} | Luxury Wedding Photography & Cinema Studio`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Frame & Forever is a luxury wedding photography and cinematography studio preserving timeless celebrations, intimate portraits, and golden-hour stories across India and worldwide.",
  keywords: [
    "luxury wedding photography",
    "Indian wedding cinematography",
    "editorial wedding photographer",
    "destination wedding films",
    "pre-wedding photography",
    "Frame & Forever",
  ],
  openGraph: {
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "Every moment has a story. We make it last forever. Luxury wedding photography, golden-hour pre-weddings, and editorial cinema.",
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
    images: [
      {
        url: "/images/hero-poster.jpg",
        width: 1920,
        height: 1080,
        alt: "Frame & Forever cinematic golden hour wedding portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "Luxury wedding photography and cinematography studio. Every celebration deserves its own timeless frame.",
    images: ["/images/hero-poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#101010] text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
