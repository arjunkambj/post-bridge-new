import Image from "next/image";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import Section from "./Section";
import { BODY, PANEL_MEDIA, PANEL_PADDING } from "./rhythm";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Calendar03Icon,
  Facebook02Icon,
  InstagramIcon,
  Linkedin01Icon,
  NewTwitterIcon,
  TiktokIcon,
  YoutubeIcon,
} from "@hugeicons/core-free-icons";

const accounts = [
  InstagramIcon,
  NewTwitterIcon,
  TiktokIcon,
  Linkedin01Icon,
  YoutubeIcon,
  Facebook02Icon,
];

export default function ReadyCTA() {
  return (
    <Section>
      {/* No SectionHeader above this one, so the Section's own padding is the
          only top spacing it needs. */}
      <Reveal>
        <div className="overflow-hidden rounded-panel bg-secondary p-2 sm:p-3">
          <div className="grid items-center overflow-hidden rounded-card bg-secondary md:grid-cols-2">
            {/* Copy — same padding as founder note */}
            <div className={cn("flex flex-col", PANEL_PADDING)}>
              <h2 className="font-heading text-[1.875rem] leading-[1.08] font-medium tracking-[-0.032em] text-balance sm:text-[2.25rem] md:text-[2.5rem] md:leading-[1.06] lg:text-[2.75rem]">
                Give your mornings
                <span className="block font-normal text-muted-foreground">
                  back to yourself.
                </span>
              </h2>
              <p className={`mt-5 max-w-sm text-muted-foreground ${BODY}`}>
                Join thousands of busy founders who save hours every week with
                post bridge. Start your free trial today.
              </p>
              <Button
                size="lg"
                className="mt-8 rounded-full px-8 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5"
              >
                Try for free
                <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
              </Button>
            </div>

            {/* Painterly panel — same inset logic as founder note (outer p-2 + inner rounded-card) */}
            <div
              className={cn(
                "relative h-full overflow-hidden bg-muted",
                PANEL_MEDIA,
              )}
            >
              <Image
                src="/cta-meadow.png"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center [filter:hue-rotate(-42deg)_saturate(0.55)_brightness(1.04)]"
              />

              <div className="absolute top-1/2 -right-2 left-6 -translate-y-1/2 rounded-card border bg-card p-5 shadow-2xl shadow-black/10 sm:-right-4 md:-right-10">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">New post</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[0.6875rem] font-medium text-primary">
                    <HugeiconsIcon icon={Calendar03Icon} className="size-3" />
                    Today, 9:00 AM
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  Shipped the thing we&apos;ve been teasing for a month. Full
                  write-up in the replies 👇
                </p>

                <div className="mt-5 flex items-center justify-between border-t pt-4">
                  <div className="flex -space-x-2">
                    {accounts.map((icon, i) => (
                      <span
                        key={i}
                        className="flex size-8 items-center justify-center rounded-full border bg-card"
                      >
                        <HugeiconsIcon
                          icon={icon}
                          className="size-4 text-foreground"
                        />
                      </span>
                    ))}
                  </div>
                  <span className="hidden text-xs text-muted-foreground sm:inline">
                    6 accounts
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
