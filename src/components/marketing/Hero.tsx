"use client";

import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Icon } from "@iconify/react";
import { easeOut } from "motion";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PLATFORM_ICON, platforms } from "./platforms";
import { OVERLINE } from "./rhythm";
import Section from "./Section";

const agents = [
  { icon: "simple-icons:openai", color: "#412991", label: "OpenAI" },
  { icon: "devicon:cursor", color: "#000000", label: "Cursor" },
  { icon: "simple-icons:claude", color: "#D97706", label: "Muse" },
  { icon: "simple-icons:replicate", color: "#000000", label: "Replicate" },
  { icon: "simple-icons:anthropic", color: "#191919", label: "Anthropic" },
];

const EASE = "easeOut" as const;

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 56],
    { ease: easeOut },
  );

  const rise: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <Section className="overflow-hidden" containerClassName="relative">
      <motion.div
        initial="hidden"
        animate="show"
        variants={stack}
        className="relative mx-auto w-full min-w-0 max-w-5xl text-center"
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
                className={PLATFORM_ICON}
                style={{ color: p.color }}
              />
            </span>
          ))}
        </motion.div>

        {/* Headline — same display type as before. min-w-0 lets the first line
            wrap on a phone instead of clipping; sm+ still locks the second
            line so desktop is unchanged. */}
        <motion.h1
          variants={rise}
          className="font-heading mx-auto mt-6 w-full min-w-0 max-w-4xl text-[2.375rem] leading-[1.04] font-semibold tracking-[-0.035em] text-pretty text-foreground sm:text-[3rem] sm:text-balance md:mt-7 md:max-w-none md:text-[3.5rem] md:leading-[1.02] lg:text-[4rem] xl:text-[4.375rem]"
        >
          Post to all your social
          <span className="block sm:whitespace-nowrap">
            <span className="text-muted-foreground font-normal">accounts</span>{" "}
            <span className="font-normal text-muted-foreground">
              from one dashboard
            </span>
          </span>
        </motion.h1>

        <motion.p
          variants={rise}
          className="mx-auto mt-5 max-w-xl text-[1.0625rem] leading-8 text-pretty text-muted-foreground md:mt-6 md:text-[1.125rem]"
        >
          easy to use, fairly priced, with human support from{" "}
          <a
            href="#founder-story"
            className="inline-flex items-center gap-2 align-middle font-medium text-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            jack
            <Avatar className="size-7 border border-border shadow-sm">
              <AvatarImage src="/jack-avatar.jpg" alt="Jack" />
              <AvatarFallback className="text-[10px]">JF</AvatarFallback>
            </Avatar>
          </a>
          .
        </motion.p>

        <motion.div
          variants={rise}
          className="mt-9 flex justify-center md:mt-10"
        >
          <Button
            size="lg"
            className="w-full rounded-full px-8 has-[svg]:gap-2 sm:w-auto [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5"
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
              <Icon
                icon={a.icon}
                className="size-4"
                style={{ color: a.color }}
              />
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
        ref={stageRef}
        style={{ y: stageY }}
        initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
        className="relative mx-auto mt-20 w-full md:mt-24 lg:mt-28 xl:mt-32"
      >
        {/* Art panel the frame sits on — a defined, saturated surface, distinct
            from the soft page-wide wash behind it. Pinned to the section's
            content column so it lines up with every other panel on the page;
            the frame of visible art comes from the card's own margins below. */}
        <div className="absolute inset-x-0 -top-8 -bottom-8 overflow-hidden rounded-panel sm:-top-10 md:-top-12 lg:-top-16 xl:-top-20 xl:-bottom-10">
          <Image
            src="/hero-panel.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover object-center [filter:hue-rotate(-42deg)_saturate(0.55)_brightness(1.04)]"
          />
        </div>

        {/* Margins step 16 → 32 → 48 → 64 → 80px, which is how much of the art
            panel stays visible around the frame at each breakpoint. */}
        <Card className="relative mx-4 min-w-0 overflow-hidden rounded-card border-border/60 bg-card/95 p-1.5 shadow-[0_40px_90px_-50px_oklch(0_0_0/0.55)] backdrop-blur-sm sm:mx-8 md:mx-12 md:rounded-panel md:p-2 lg:mx-16 lg:rounded-[1.75rem] xl:mx-20">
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
          </CardContent>
        </Card>
      </motion.div>

      {/* Featured on — muted brand logotypes, no cards */}
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto mt-20 w-full min-w-0 max-w-5xl md:mt-24 lg:mt-28 xl:mt-32"
      >
        <p className={`text-center text-muted-foreground ${OVERLINE}`}>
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
