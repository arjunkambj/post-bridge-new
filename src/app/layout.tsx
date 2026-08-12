import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Post Bridge — Publish everywhere in 30 seconds",
  description:
    "The simplest social scheduler for creators and small teams. Connect 10 platforms, craft once, publish everywhere — 1/10th the price of Buffer & Hootsuite.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
