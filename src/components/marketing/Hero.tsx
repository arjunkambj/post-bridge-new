"use client";

import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";

const platforms = [
  { label: "X", icon: "simple-icons:x", color: "#000000" },
  { label: "Instagram", icon: "simple-icons:instagram", color: "#E4405F" },
  { label: "LinkedIn", icon: "simple-icons:linkedin", color: "#0A66C2" },
  { label: "Facebook", icon: "simple-icons:facebook", color: "#1877F2" },
  { label: "TikTok", icon: "simple-icons:tiktok", color: "#000000" },
  { label: "YouTube", icon: "simple-icons:youtube", color: "#FF0000" },
  { label: "Bluesky", icon: "simple-icons:bluesky", color: "#1185FE" },
  { label: "Threads", icon: "simple-icons:threads", color: "#000000" },
  { label: "Pinterest", icon: "simple-icons:pinterest", color: "#E60023" },
  { label: "Google Business", icon: "simple-icons:google", color: "#4285F4" },
];

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-14 md:pt-[90px] md:pb-18 lg:pt-[102px] lg:pb-20 xl:pt-[115px] xl:pb-24 2xl:pt-32 2xl:pb-28">
        <div className="mx-auto max-w-6xl text-center">
          {/* Platform icons — flat, no card/border, like legacy header strip */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {platforms.map((p) => (
              <span
                key={p.label}
                aria-label={p.label}
                title={p.label}
                className="inline-flex cursor-pointer items-center justify-center opacity-90 transition-all duration-200 hover:scale-110 hover:opacity-100"
              >
                <Icon icon={p.icon} width={24} height={24} style={{ color: p.color }} />
              </span>
            ))}
          </div>

          {/* Headline — larger, more breathing room */}
          <h1 className="font-heading mt-4 text-[2.6rem] leading-[0.96] font-semibold tracking-[-0.04em] text-foreground md:mt-5 md:text-[3.5rem] lg:text-[4.25rem] xl:text-[4.5rem]">
            Post to all your social
            <span className="block whitespace-nowrap">
              <span className="text-foreground">accounts</span>{" "}
              <span className="font-normal text-muted-foreground">from one dashboard</span>
            </span>
          </h1>

          <p className="mx-auto mt-4 flex flex-wrap items-center justify-center gap-1.5 text-[1.0625rem] leading-relaxed text-muted-foreground md:mt-5 md:text-[1.2rem]">
            <span>easy to use, fairly priced, with human support from</span>
            <a
              href="#founder-story"
              className="inline-flex items-center gap-2 font-medium text-foreground underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground"
            >
              jack
              <Avatar className="size-7 border border-border shadow-sm">
                <AvatarImage src="/jack-avatar.jpg" alt="Jack" />
                <AvatarFallback className="text-[10px]">JF</AvatarFallback>
              </Avatar>
            </a>
            <span className="text-muted-foreground">.</span>
          </p>

          <div className="mt-10 flex justify-center md:mt-12">
            <Button size="lg" className="w-full sm:w-auto rounded-full px-8 has-[svg]:gap-2 text-[15px]">
              Try it for free
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
            </Button>
          </div>

          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            posting with an AI agent?{" "}
            <a href="#" className="font-medium text-foreground underline decoration-foreground/20 underline-offset-4 hover:decoration-foreground">
              click here →
            </a>
          </p>

          {/* Agent icons — flat Iconify, like the old hero's row */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5 text-muted-foreground">
            {[
              { icon: "simple-icons:openai", color: "#412991", label: "OpenAI" },
              { icon: "devicon:cursor", color: "#000000", label: "Cursor" },
              { icon: "simple-icons:claude", color: "#D97706", label: "Muse" },
              { icon: "simple-icons:replicate", color: "#000000", label: "Replicate" },
              { icon: "simple-icons:anthropic", color: "#191919", label: "Anthropic" },
            ].map((a) => (
              <span key={a.label} title={a.label} className="inline-flex cursor-pointer items-center justify-center opacity-80 transition-all duration-200 hover:scale-110 hover:opacity-100">
                <Icon icon={a.icon} width={16} height={16} style={{ color: a.color }} />
              </span>
            ))}
          </div>

          {/* Avatar stack — restored (you asked earlier to remove eyebrow, but this bottom stack is the old hero's social proof) */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="flex -space-x-2">
              <Avatar className="size-8 border-2 border-background">
                <AvatarImage src="/avatars/a1.jpg" alt="Customer" />
                <AvatarFallback className="text-xs">AK</AvatarFallback>
              </Avatar>
              <Avatar className="size-8 border-2 border-background">
                <AvatarImage src="/avatars/a2.jpg" alt="Customer" />
                <AvatarFallback className="text-xs">ND</AvatarFallback>
              </Avatar>
              <Avatar className="size-8 border-2 border-background">
                <AvatarImage src="/avatars/a3.jpg" alt="Customer" />
                <AvatarFallback className="text-xs">AB</AvatarFallback>
              </Avatar>
              <Avatar className="size-8 border-2 border-background">
                <AvatarImage src="/avatars/a4.jpg" alt="Customer" />
                <AvatarFallback className="text-xs">FE</AvatarFallback>
              </Avatar>
              <Avatar className="size-8 border-2 border-background">
                <AvatarImage src="/avatars/a5.jpg" alt="Customer" />
                <AvatarFallback className="text-xs">+1k</AvatarFallback>
              </Avatar>
            </div>
            <span className="text-sm font-medium text-foreground">
              Used by <span className="font-semibold">1,773</span> <span className="font-normal text-muted-foreground">happy customers</span>
            </span>
          </div>

        </div>

        {/* Video mockup — replaces dashboard preview */}
        <div className="relative mx-auto mt-14 max-w-5xl md:mt-20">
          <div className="absolute inset-0 -z-10 rounded-[32px] bg-muted/60 blur-2xl" />
          <Card className="overflow-hidden rounded-[24px] border bg-card p-2 shadow-xl md:p-3 md:rounded-[32px]">
            <CardContent className="p-0">
              <div className="flex items-center justify-between rounded-t-[16px] bg-muted px-4 py-3 md:rounded-t-[24px]">
                <div className="flex items-center gap-1.5">
                  <span className="size-3 rounded-full bg-border" />
                  <span className="size-3 rounded-full bg-border" />
                  <span className="size-3 rounded-full bg-border" />
                </div>
                <span className="text-xs font-medium tracking-wide text-muted-foreground">
                  youtube.com/watch?v=FR5e4r_QYfA
                </span>
                <span className="size-2 rounded-full bg-primary" />
              </div>

              {/* Responsive YouTube embed — theme only */}
              <div className="overflow-hidden rounded-b-[16px] bg-black md:rounded-b-[24px]">
                <div className="relative aspect-video w-full">
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src="https://www.youtube.com/embed/FR5e4r_QYfA?rel=0&modestbranding=1"
                    title="Post Bridge demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-card px-4 py-3 text-xs text-muted-foreground md:px-5">
                <span>post-bridge.com • 2 min avg time to post everywhere</span>
                <a
                  href="https://www.youtube.com/watch?v=FR5e4r_QYfA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-foreground hover:underline"
                >
                  Open on YouTube
                  <HugeiconsIcon icon={ArrowRight01Icon} className="size-3" />
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Featured on — muted brand logotypes, no cards */}
        <div className="mx-auto mt-14 max-w-5xl md:mt-16">
          <p className="text-center text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Featured on
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-12 lg:gap-16 opacity-60 grayscale">
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
              <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-[11px] font-bold text-background">S</span>
              Starter Story
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-tight text-foreground">
              <Icon icon="simple-icons:rocket" width={16} height={16} />
              TinyLaunch
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
              <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-[11px] font-bold text-background">P</span>
              Product Hunt
            </span>
            <span className="inline-flex items-center justify-center" title="X">
              <Icon icon="simple-icons:x" width={22} height={22} style={{ color: "#000" }} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
