import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

import Providers, { ScrollProgress } from "@/components/chrome/Providers";
import SmoothScroll from "@/components/chrome/SmoothScroll";
import CustomCursor from "@/components/chrome/CustomCursor";
import { SITE_URL, asset } from "@/lib/base";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Mithin Sagar · Content, Brand & Creative Portfolio";
const description =
  "Festival social media, video, design, photography and writing samples by Mithin Sagar S, former Head of Outreach for Student Welfare at VIT Chennai (Vibrance, TechnoVIT).";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: title, template: "%s · Mithin Sagar" },
  description,
  authors: [{ name: "Mithin Sagar S" }],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: "Mithin Sagar",
    images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${SITE_URL}/og.png`],
  },
  icons: { icon: [{ url: asset("/icon.svg"), type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  themeColor: "#050302",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body className="min-h-screen bg-void antialiased">
        <Providers>
          <SmoothScroll />
          <CustomCursor />
          <ScrollProgress />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
          >
            Skip to content
          </a>
          {children}
        </Providers>
      </body>
    </html>
  );
}
