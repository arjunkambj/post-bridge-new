import type { Metadata } from "next";
import { Instrument_Sans, Inter } from "next/font/google";
import "./globals.css";

// Default/body font — large x-height, built for UI and small sizes.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Heading font — editorial grotesk: tight apertures and a low-contrast,
// slightly narrow build that holds up at large display sizes without serifs.
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-sans",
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
      className={`h-full max-w-full antialiased ${inter.variable} ${instrumentSans.variable}`}
    >
      <body className="flex min-h-full w-full max-w-full min-w-0 flex-col overflow-x-clip bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
