import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

import { SmoothScroll } from "@/components/smooth-scroll";
import { PALETTE } from "@/lib/site";

import "./globals.css";

const disp = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-disp" });
const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Irshit Mukherjee — AI, inference and backend engineer",
  description: "AI engineer, inference engineer, backend engineer. Problem solver by nature: I take slow, messy, real-world systems and make them fast, honest and boring to run.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-palette={PALETTE} suppressHydrationWarning className={`${disp.variable} ${sans.variable} ${mono.variable} ${serif.variable}`}>
      {/* browser extensions add attributes to <body> before React hydrates */}
      <body suppressHydrationWarning><SmoothScroll />{children}</body>
    </html>
  );
}
