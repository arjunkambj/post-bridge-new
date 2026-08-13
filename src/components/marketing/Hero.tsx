"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Section from "./Section";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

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

const agents = [
  { icon: "simple-icons:openai", color: "#412991", label: "OpenAI" },
  { icon: "devicon:cursor", color: "#000000", label: "Cursor" },
  { icon: "simple-icons:claude", color: "#D97706", label: "Muse" },
  { icon: "simple-icons:replicate", color: "#000000", label: "Replicate" },
  { icon: "simple-icons:anthropic", color: "#191919", label: "Anthropic" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const rise: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <Section
      className="overflow-hidden"
      containerClassName="relative pt-4 pb-16 md:pt-6 md:pb-20 lg:pt-8 lg:pb-24 xl:pt-10 xl:pb-28"
    >
      {/* Painterly canvas: one panel the full width of the 7xl container,
          sitting behind the copy and the video. It fades to page background at
          the top and bottom so the headline still reads on flat colour. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -inset-x-5 overflow-hidden rounded-[2.5rem] sm:-inset-x-6 lg:-inset-x-8"
      >
        <Image
          src="/hero-wash.png"
          alt=""
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-center opacity-55 [filter:hue-rotate(-42deg)_saturate(0.45)_brightness(1.06)]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_0%,color-mix(in_oklab,var(--background)_80%,transparent)_18%,color-mix(in_oklab,var(--background)_45%,transparent)_45%,color-mix(in_oklab,var(--background)_40%,transparent)_70%,color-mix(in_oklab,var(--background)_85%,transparent)_90%,var(--background)_99%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--background)_0%,transparent_18%,transparent_82%,var(--background)_100%)]" />
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={stack}
        className="relative mx-auto max-w-5xl text-center"
      >
        {/* Platform icons — flat, no card/border, like legacy header strip */}
        <motion.div
          variants={rise}
          className="flex flex-wrap items-center justify-center gap-3.5 md:gap-4"
        >
          {platforms.map((p) => (
            <span
              key={p.label}
              aria-label={p.label}
              title={p.label}
              className="inline-flex cursor-pointer items-center justify-center opacity-90 transition-all duration-200 hover:scale-110 hover:opacity-100"
            >
              <Icon
                icon={p.icon}
                className="size-[22px] md:size-6"
                style={{ color: p.color }}
              />
            </span>
          ))}
        </motion.div>

        {/* Headline — one tracking value, tight leading that opens up slightly
            at display sizes so the two lines read as a single block. */}
        <motion.h1
          variants={rise}
          className="font-heading mx-auto mt-6 max-w-4xl text-[2.375rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-foreground sm:text-[3rem] md:mt-7 md:max-w-none md:text-[3.5rem] md:leading-[1.02] lg:text-[4rem] xl:text-[4.375rem]"
        >
          Post to all your social
          <span className="block sm:whitespace-nowrap">
            <span className="text-foreground">accounts</span>{" "}
            <span className="font-normal text-muted-foreground">
              from one dashboard
            </span>
          </span>
        </motion.h1>

        <motion.p
          variants={rise}
          className="mx-auto mt-5 flex max-w-xl flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-[1.0625rem] leading-8 text-pretty text-muted-foreground md:mt-6 md:text-[1.125rem]"
        >
          <span>easy to use, fairly priced, with human support from</span>
          <a
            href="#founder-story"
            className="inline-flex items-center gap-2 font-medium text-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            jack
            <Avatar className="size-7 border border-border shadow-sm">
              <AvatarImage src="/jack-avatar.jpg" alt="Jack" />
              <AvatarFallback className="text-[10px]">JF</AvatarFallback>
            </Avatar>
          </a>
          <span className="text-muted-foreground">.</span>
        </motion.p>

        <motion.div variants={rise} className="mt-9 flex justify-center md:mt-10">
          <Button
            size="lg"
            className="w-full rounded-full px-8 text-[0.9375rem] has-[svg]:gap-2 sm:w-auto [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5"
          >
            Try it for free
            <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
          </Button>
        </motion.div>

        {/* Agent line and its logo row read as one unit, so they sit closer to
            each other than to the button above. */}
        <motion.p
          variants={rise}
          className="mt-7 text-[0.8125rem] leading-5 text-muted-foreground"
        >
          posting with an AI agent?{" "}
          <a
            href="#"
            className="font-medium text-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            click here →
          </a>
        </motion.p>

        {/* Agent icons — flat Iconify, like the old hero's row */}
        <motion.div
          variants={rise}
          className="mt-3 flex flex-wrap items-center justify-center gap-3 text-muted-foreground"
        >
          {agents.map((a) => (
            <span
              key={a.label}
              title={a.label}
              className="inline-flex cursor-pointer items-center justify-center opacity-80 transition-all duration-200 hover:scale-110 hover:opacity-100"
            >
              <Icon icon={a.icon} className="size-4" style={{ color: a.color }} />
            </span>
          ))}
        </motion.div>

        {/* Social proof — the hero's closing beat, so it gets a full step of air */}
        <motion.div
          variants={rise}
          className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 md:mt-10"
        >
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
          <span className="text-sm leading-5 font-medium text-foreground">
            Used by <span className="font-semibold">1,773</span>{" "}
            <span className="font-normal text-muted-foreground">
              happy customers
            </span>
          </span>
        </motion.div>
      </motion.div>

      {/* Video mockup, set on the same painterly canvas the section panels use */}
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
        className="relative mx-auto mt-16 max-w-5xl md:mt-20"
      >
        {/* Art panel the frame sits on — a defined, saturated surface, distinct
            from the soft page-wide wash behind it. */}
        <div className="absolute -inset-x-4 -top-8 -bottom-4 overflow-hidden rounded-panel sm:-inset-x-8 sm:-top-10 md:-inset-x-12 md:-top-12 md:-bottom-6">
          <Image
            src="/hero-panel.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover object-center [filter:hue-rotate(-42deg)_saturate(0.6)_brightness(1.02)]"
          />
        </div>

        <Card className="relative overflow-hidden rounded-card border-border/60 bg-card/95 p-1.5 shadow-[0_40px_90px_-50px_oklch(0_0_0/0.55)] backdrop-blur-sm md:rounded-panel md:p-2">
          <CardContent className="overflow-hidden rounded-[1.125rem] border border-border/60 bg-card p-0 md:rounded-[1.5rem]">
            {/* No browser chrome — the frame itself is the window, so the video
                reads as product, not as a screenshot of a browser. */}
            <div className="bg-black">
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

            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border/60 bg-card px-4 py-3 text-xs leading-5 text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary ring-4 ring-primary/12" />
                post-bridge.com • 2 min avg time to post everywhere
              </span>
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
      </motion.div>

      {/* Featured on — muted brand logotypes, no cards */}
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto mt-14 max-w-5xl md:mt-16"
      >
        <p className="text-center text-[0.6875rem] leading-4 font-semibold tracking-[0.12em] text-muted-foreground uppercase">
          Featured on
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 opacity-60 grayscale sm:gap-x-10 md:gap-x-12 lg:gap-x-16">
          <span className="inline-flex items-center gap-2 text-sm leading-5 font-semibold tracking-tight text-foreground">
            <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-[11px] font-bold text-background">
              S
            </span>
            Starter Story
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm leading-5 font-semibold tracking-tight text-foreground">
            <Icon icon="simple-icons:rocket" className="size-4" />
            TinyLaunch
          </span>
          <span className="inline-flex items-center gap-2 text-sm leading-5 font-semibold tracking-tight text-foreground">
            <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-[11px] font-bold text-background">
              P
            </span>
            Product Hunt
          </span>
          <span className="inline-flex items-center justify-center" title="X">
            <Icon
              icon="simple-icons:x"
              className="size-[22px]"
              style={{ color: "#000" }}
            />
          </span>
        </div>
      </motion.div>
    </Section>
  );
}
