import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/motion/Reveal";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

const blocks = [
  {
    eyebrow: "Scheduling",
    title: "Schedule posts effortlessly",
    desc: "Plan your content strategy ahead of time. Schedule posts across all platforms. Customize your posts perfectly per platform. Queue up your posts and let post bridge handle the rest.",
    ctaPrimary: "Start scheduling",
    ctaSecondary: "View demo",
    anchor: "#demo",
    // Each block gets its own painting so the three panels never repeat.
    image: "/features/scheduling.png",
    imagePosition: "object-center",
  },
  {
    eyebrow: "Content management",
    title: "Manage content efficiently",
    desc: "View all your scheduled and published posts in one place. Track what's been posted, edit upcoming posts, and stay on top of your content strategy.",
    ctaPrimary: "Get started",
    ctaSecondary: "See pricing",
    anchor: "#pricing",
    image: "/features/content.png",
    imagePosition: "object-left",
  },
  {
    eyebrow: "Content studio",
    title: "Create videos easily",
    desc: "Proven templates to quickly create videos for your brand. Basic drag-and-drop editor to customize for your needs.",
    ctaPrimary: "Try studio",
    ctaSecondary: "View Examples",
    anchor: "#",
    image: "/features/studio-blooms.png",
    imagePosition: "object-bottom",
  },
];

export default function Features() {
  return (
    <Section id="features">
      {/* Intro — legacy social proof fallback kept for SEO */}
      <SectionHeader
        eyebrow="Why post bridge"
        title="Posting shouldn't take an hour."
        titleMuted="With us it takes 30 seconds."
      />

      <div className="mt-10 space-y-6 md:mt-12 md:space-y-8">
        {blocks.map((b, idx) => (
          <Reveal key={b.title}>
            <Card className="overflow-hidden rounded-panel border-0 bg-secondary p-0 shadow-none">
              <div className="grid items-center md:grid-cols-2">
                {/* Text — mirrors ReadyCTA copy column */}
                <div
                  className={
                    idx % 2 === 1
                      ? "px-6 py-7 md:order-2 md:py-10 md:pr-9 md:pl-10"
                      : "px-6 py-7 md:py-10 md:pr-10 md:pl-9"
                  }
                >
                  <p className="text-sm leading-5 font-medium text-muted-foreground">
                    {b.eyebrow}
                  </p>
                  <h3 className="font-heading mt-3 text-[1.375rem] leading-[1.2] font-medium tracking-[-0.025em] text-balance md:text-[1.625rem]">
                    {b.title}
                  </h3>
                  <p className="mt-4 max-w-prose text-[0.9375rem] leading-7 text-pretty text-muted-foreground">
                    {b.desc}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button
                      size="sm"
                      className="rounded-full [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5"
                    >
                      {b.ctaPrimary}
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        data-icon="inline-end"
                      />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full bg-card"
                    >
                      {b.ctaSecondary}
                    </Button>
                  </div>
                </div>

                {/* Painterly panel — one painting per block, same colour grade */}
                <div
                  className={
                    idx % 2 === 1
                      ? "relative h-[240px] overflow-hidden sm:h-[300px] md:my-5 md:ml-5 md:h-[400px] md:rounded-card"
                      : "relative h-[240px] overflow-hidden sm:h-[300px] md:my-5 md:mr-5 md:h-[400px] md:rounded-card"
                  }
                >
                  <Image
                    src={b.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    // Same colour grade on all three paintings so different
                    // art still reads as one family with the CTA panel.
                    className={`object-cover ${b.imagePosition} [filter:hue-rotate(-42deg)_saturate(0.55)_brightness(1.04)]`}
                  />
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
