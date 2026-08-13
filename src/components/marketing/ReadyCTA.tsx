import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Reveal from "@/components/motion/Reveal";
import Section from "./Section";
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
      <Reveal>
        <Card className="overflow-hidden rounded-panel border-0 bg-secondary p-0 shadow-none">
          <div className="grid items-center md:grid-cols-2">
            {/* Copy */}
            <div className="px-6 py-7 md:py-10 md:pr-4 md:pl-9">
              <h2 className="font-heading text-[1.875rem] leading-[1.08] font-medium tracking-[-0.032em] text-balance sm:text-[2.25rem] md:text-[2.5rem] md:leading-[1.06] lg:text-[2.75rem]">
                Give your mornings
                <span className="block font-normal text-muted-foreground">
                  back to yourself.
                </span>
              </h2>
              <p className="mt-5 max-w-sm text-[0.9375rem] leading-7 text-pretty text-muted-foreground">
                Join thousands of busy founders who save hours every week with
                post bridge. Start your free trial today.
              </p>
              <Button size="lg" className="mt-8 rounded-full px-8 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5">
                Try for free
                <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
              </Button>
            </div>

            {/* Painterly panel with the composer floating on top */}
            <div className="relative h-[280px] overflow-hidden sm:h-[320px] md:my-5 md:mr-5 md:h-[400px] md:rounded-card">
              <Image
                src="/cta-meadow.png"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover [filter:hue-rotate(-42deg)_saturate(0.85)]"
              />

              <div className="absolute top-1/2 -right-4 left-6 -translate-y-1/2 rounded-card border bg-card p-5 shadow-2xl shadow-black/10 md:-right-10">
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
        </Card>
      </Reveal>
    </Section>
  );
}
