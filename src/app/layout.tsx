import type { Metadata } from "next";
import { Inter, Urbanist } from "next/font/google";
import "./globals.css";

// Default/body font — large x-height, built for UI and small sizes.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Heading font — geometric sans with more character than the body face.
const urbanist = Urbanist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-urbanist",
});

export const metadata: Metadata = {
  title: "Post Bridge — Publish everywhere in 30 seconds",
  description:
    "The simplest social scheduler for creators and small teams. Connect 10 platforms, craft once, publish everywhere — 1/10th the price of Buffer & Hootsuite.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${inter.variable} ${urbanist.variable}`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
