"use client";

import {
  ArrowRight01Icon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Icon } from "@iconify/react";
import { easeOut } from "motion";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { platforms } from "./platforms";
import {
  BODY,
  HEADER_GAP,
  OVERLINE,
  PANEL_MEDIA,
  PANEL_PADDING,
  SOFT_CHIP,
} from "./rhythm";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

const AVATAR = { src: "/jack-avatar.jpg", initials: "J" };

function platform(label: string) {
  const match = platforms.find((item) => item.label === label);
  if (!match) throw new Error(`Unknown platform: ${label}`);
  return match;
}

const scheduledToday = [
  {
    time: "9:00 AM",
    caption: "Launch post is ready to go",
    labels: ["Instagram", "TikTok", "YouTube"],
  },
  {
    time: "12:30 PM",
    caption: "Founder note in the replies",
    labels: ["LinkedIn", "Twitter/X"],
  },
  {
    time: "6:00 PM",
    caption: "15s product clip from studio",
    labels: ["TikTok", "Instagram"],
  },
] as const;

const library = [
  {
    status: "Live",
    caption: "Take action on these and 1,000+ more hobbies.",
    labels: ["Instagram", "TikTok", "YouTube"],
  },
  {
    status: "Published",
    caption: "Same idea, rewritten for each platform.",
    labels: ["Instagram", "Twitter/X", "LinkedIn"],
  },
] as const;

const studioAccounts = ["Instagram", "TikTok", "YouTube"] as const;

const blocks = [
  {
    eyebrow: "Scheduling",
    title: "Write it once. Post it everywhere.",
    desc: "Write the post, pick a time, and send it to every account you run. Tweak the caption per platform if you want — or don't. We'll post it while you're doing something else.",
    ctaPrimary: "Start scheduling",
    ctaSecondary: "See it in action",
    art: "/hero-panel.png",
    preview: "schedule" as const,
  },
  {
    eyebrow: "Content management",
    title: "See everything that's going out.",
    desc: "Upcoming, live, and already posted sit in one place. Change a caption, move a time, or kill a post before it ships — without opening five apps.",
    ctaPrimary: "See your posts",
    ctaSecondary: "See pricing",
    art: "/cta-meadow.png",
    preview: "content" as const,
  },
  {
    eyebrow: "Content studio",
    title: "Make the video without leaving.",
    desc: "Start from a template, drop in your clip, and schedule it before you lose the tab. No extra editor. No extra export.",
    ctaPrimary: "Try studio",
    ctaSecondary: "View examples",
    art: "/features/studio-blooms.png",
    preview: "studio" as const,
  },
];

function PlatformMarks({ labels }: { labels: readonly string[] }) {
  return (
    <ul className="flex items-center gap-1.5 sm:gap-2">
      {labels.map((label) => {
        const account = platform(label);
        return (
          <li key={label} className="relative shrink-0" title={label}>
            <Avatar className="size-7 sm:size-8">
              <AvatarImage src={AVATAR.src} alt="" />
              <AvatarFallback className="text-[0.625rem] font-medium">
                {AVATAR.initials}
              </AvatarFallback>
            </Avatar>
            <span
              aria-hidden
              className="absolute -right-1 -bottom-1 grid size-[15px] place-items-center rounded-full bg-card ring-2 ring-card sm:size-4"
            >
              <Icon
                icon={account.icon}
                className="size-2 sm:size-[9px]"
                style={{ color: account.color }}
              />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function FeatureCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-x-5 top-1/2 -translate-y-1/2 rounded-card border bg-card p-4 shadow-2xl shadow-black/10 sm:inset-x-8 sm:p-5">
      {children}
    </div>
  );
}

function SchedulePreview() {
  return (
    <FeatureCard>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm leading-5 font-medium">Scheduled</p>
        <span className={SOFT_CHIP}>
          <HugeiconsIcon icon={Calendar03Icon} className="size-3" />
          Today
        </span>
      </div>

      <ul className="mt-4 divide-y">
        {scheduledToday.map((item) => (
          <li
            key={item.time}
            className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="text-xs leading-4 text-muted-foreground">
                {item.time}
              </p>
              <p className="mt-1 truncate text-sm leading-5 font-medium">
                {item.caption}
              </p>
            </div>
            <PlatformMarks labels={item.labels} />
          </li>
        ))}
      </ul>
    </FeatureCard>
  );
}

function ContentPreview() {
  return (
    <FeatureCard>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm leading-5 font-medium">Your posts</p>
        <span className={SOFT_CHIP}>
          <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-3" />
          All caught up
        </span>
      </div>

      <ul className="mt-4 space-y-3">
        {library.map((item) => (
          <li
            key={item.caption}
            className="rounded-[1.25rem] border bg-secondary/70 p-3"
          >
            <p className="text-xs leading-4 text-muted-foreground">
              {item.status}
            </p>
            <p className="mt-1 text-sm leading-5">{item.caption}</p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <PlatformMarks labels={item.labels} />
              <span className="text-xs leading-4 font-medium text-primary">
                View
              </span>
            </div>
          </li>
        ))}
      </ul>
    </FeatureCard>
  );
}

function StudioPreview() {
  return (
    <FeatureCard>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm leading-5 font-medium">New video</p>
        <span className={SOFT_CHIP}>9:16 · 15s</span>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Bloom template, ready to customize and schedule in one pass.
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t pt-4">
        <PlatformMarks labels={studioAccounts} />
        <span className="text-xs leading-4 text-muted-foreground">
          3 accounts
        </span>
      </div>
    </FeatureCard>
  );
}

function FeaturePreview({
  kind,
}: {
  kind: (typeof blocks)[number]["preview"];
}) {
  if (kind === "schedule") return <SchedulePreview />;
  if (kind === "content") return <ContentPreview />;
  return <StudioPreview />;
}

type FeatureBlock = (typeof blocks)[number];

function StickyFeatureCard({
  block,
  index,
  total,
}: {
  block: FeatureBlock;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, 0.94],
    { ease: easeOut },
  );
  const overlay = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 0.18],
    { ease: easeOut },
  );

  return (
    <article
      ref={ref}
      className="sticky"
      style={{
        top: `calc(5.75rem + ${index * 0.85}rem)`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale, transformOrigin: "top center" }}
        className={cn(
          "overflow-hidden rounded-panel bg-secondary p-2 sm:p-3",
          index < total - 1 && "mb-6 md:mb-8",
        )}
      >
        <div className="relative grid items-center overflow-hidden rounded-card bg-secondary md:grid-cols-2">
          <div
            className={cn(
              "flex min-w-0 flex-col",
              PANEL_PADDING,
              index % 2 === 1 && "md:order-2",
            )}
          >
            <p className={`text-muted-foreground ${OVERLINE}`}>
              {block.eyebrow}
            </p>
            <h3 className="font-heading mt-3 text-[1.75rem] leading-[1.12] font-medium tracking-[-0.03em] text-balance md:text-[2rem] md:leading-[1.1]">
              {block.title}
            </h3>
            <p className={`mt-4 max-w-[54ch] text-muted-foreground ${BODY}`}>
              {block.desc}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                size="sm"
                className="rounded-full [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5"
              >
                {block.ctaPrimary}
                <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full bg-card"
              >
                {block.ctaSecondary}
              </Button>
            </div>
          </div>

          <div
            className={cn(
              "relative h-full overflow-hidden bg-muted",
              PANEL_MEDIA,
            )}
          >
            <Image
              src={block.art}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center [filter:hue-rotate(-42deg)_saturate(0.55)_brightness(1.04)]"
            />
            <FeaturePreview kind={block.preview} />
          </div>

          <motion.div
            aria-hidden
            style={{ opacity: overlay }}
            className="pointer-events-none absolute inset-0 bg-background"
          />
        </div>
      </motion.div>
    </article>
  );
}

export default function Features() {
  return (
    <Section id="features">
      <SectionHeader
        eyebrow="Why post bridge"
        title="Posting shouldn't take an hour."
        titleMuted="With us it takes 30 seconds."
      />

      <div className={`${HEADER_GAP} relative`}>
        {blocks.map((block, index) => (
          <StickyFeatureCard
            key={block.title}
            block={block}
            index={index}
            total={blocks.length}
          />
        ))}
      </div>
    </Section>
  );
}
