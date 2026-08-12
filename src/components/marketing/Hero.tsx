"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  PlayIcon,
  CheckmarkCircle02Icon,
  StarIcon,
} from "@hugeicons/core-free-icons";

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20 xl:pt-20 xl:pb-20 2xl:pt-24 2xl:pb-24">
        {/* Eyebrow */}
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="secondary"
            className="gap-1.5 rounded-full px-3 py-1"
          >
            <span className="size-2 rounded-full bg-primary animate-pulse" />
            Used by 1,405 happy customers
            <HugeiconsIcon icon={StarIcon} className="size-3" />
          </Badge>

          {/* Legacy headline */}
          <h1 className="font-heading mt-6 text-4xl leading-[1.06] font-medium tracking-[-0.035em] text-foreground md:text-5xl lg:text-[56px]">
            Post to all your social accounts
            <span className="block text-muted-foreground/70">
              from one dashboard
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            easy to use, fairly priced, with human support from{" "}
            <a href="#founder-story" className="font-medium text-foreground underline underline-offset-4">jack</a>.
          </p>

          {/* Platform icons row — legacy uses 10 icons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {["X", "IG", "LI", "FB", "TT", "YT", "BS", "TH", "PI", "GB"].map((p) => (
              <span
                key={p}
                className="flex size-8 items-center justify-center rounded-xl border bg-muted text-[10px] font-semibold tracking-tight text-muted-foreground"
              >
                {p}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto rounded-full px-8">
              Try it for free
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto rounded-full px-8"
              onClick={() =>
                window.open(
                  "https://www.youtube.com/watch?v=FR5e4r_QYfA",
                  "_blank"
                )
              }
            >
              <HugeiconsIcon icon={PlayIcon} data-icon="inline-start" />
              Watch demo
            </Button>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            posting with an AI agent?{" "}
            <a href="#" className="font-medium text-foreground underline underline-offset-4">
              click here →
            </a>
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4 text-primary" />
              No credit card required
            </span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4 text-primary" />
              Cancel anytime
            </span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4 text-primary" />
              7-day refund
            </span>
          </div>

          {/* Avatar stack social proof */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="flex -space-x-2">
              <Avatar size="sm" className="size-8 border-2 border-background">
                <AvatarFallback className="text-xs">AK</AvatarFallback>
              </Avatar>
              <Avatar size="sm" className="size-8 border-2 border-background">
                <AvatarFallback className="text-xs">ND</AvatarFallback>
              </Avatar>
              <Avatar size="sm" className="size-8 border-2 border-background">
                <AvatarFallback className="text-xs">AB</AvatarFallback>
              </Avatar>
              <Avatar size="sm" className="size-8 border-2 border-background">
                <AvatarFallback className="text-xs">FE</AvatarFallback>
              </Avatar>
              <Avatar size="sm" className="size-8 border-2 border-background">
                <AvatarFallback className="text-xs">+1k</AvatarFallback>
              </Avatar>
            </div>
            <span className="text-sm font-medium">Used by 1,405 happy customers</span>
          </div>
        </div>

        {/* Video mockup — replaces dashboard preview */}
        <div className="relative mx-auto mt-10 max-w-5xl md:mt-14">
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

        {/* Featured on — legacy social proof */}
        <div className="mx-auto mt-10 max-w-5xl">
          <p className="text-center text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Featured on
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              "Starter Story",
              "Tiny Launch",
              "Product Hunt",
              "X (Twitter)",
            ].map((label) => (
              <div
                key={label}
                className="flex items-center justify-center rounded-xl border bg-card px-4 py-3 text-sm font-medium text-muted-foreground"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
