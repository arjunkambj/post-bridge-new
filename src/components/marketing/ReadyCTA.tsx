import Image from "next/image";
import { Icon } from "@iconify/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import Section from "./Section";
import { platforms } from "./platforms";
import { BODY, PANEL_MEDIA, PANEL_PADDING } from "./rhythm";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Calendar03Icon } from "@hugeicons/core-free-icons";

/**
 * The accounts this mock post fans out to. One avatar per connected account,
 * badged with the platform it posts to — the same "who + where" pairing the
 * testimonial authors use, so the row reads as *your accounts across
 * platforms* rather than as a list of platform logos.
 */
const accounts = [
  { platform: "Instagram", avatar: "/avatars/a1.jpg", initials: "AK" },
  { platform: "Twitter/X", avatar: "/avatars/a2.jpg", initials: "ND" },
  { platform: "TikTok", avatar: "/avatars/a3.jpg", initials: "AB" },
  { platform: "LinkedIn", avatar: "/avatars/a4.jpg", initials: "FE" },
  { platform: "YouTube", avatar: "/avatars/a5.jpg", initials: "JS" },
].map((account) => {
  const platform = platforms.find((p) => p.label === account.platform);
  if (!platform) throw new Error(`Unknown platform: ${account.platform}`);
  return { ...account, ...platform };
});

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

              {/* Inset on both sides: the panel above clips overflow, so a card
                  that overhangs the edge gets its right-hand content cut off. */}
              <div className="absolute inset-x-5 top-1/2 -translate-y-1/2 rounded-card border bg-card p-4 shadow-2xl shadow-black/10 sm:inset-x-8 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm leading-5 font-medium">New post</p>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[0.6875rem] leading-4 font-medium text-primary">
                    <HugeiconsIcon icon={Calendar03Icon} className="size-3" />
                    Today, 9:00 AM
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  Shipped the thing we&apos;ve been teasing for a month. Full
                  write-up in the replies 👇
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t pt-4">
                  {/* Not overlapped — each avatar carries a badge, and an
                      overlap would hide the badge underneath the next one. */}
                  <ul className="flex items-center gap-1.5 sm:gap-2">
                    {accounts.map((account) => (
                      <li
                        key={account.platform}
                        className="relative shrink-0"
                        title={`Posting to ${account.platform}`}
                      >
                        <Avatar className="size-7 sm:size-8">
                          <AvatarImage src={account.avatar} alt="" />
                          <AvatarFallback className="text-[0.625rem] font-medium">
                            {account.initials}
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
                    ))}
                  </ul>
                  <span className="text-xs leading-4 text-muted-foreground">
                    {accounts.length} accounts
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
