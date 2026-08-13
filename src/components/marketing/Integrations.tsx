import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Icon } from "@iconify/react";
import Reveal from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { platforms } from "./platforms";
import {
  BODY,
  CARD_PADDING,
  EYEBROW,
  GRID_GAP,
  HEADER_GAP,
  PANEL_HEADING,
} from "./rhythm";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

export default function Integrations() {
  return (
    <Section id="integrations">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          align="left"
          eyebrow="Integrations"
          title="Every platform."
          titleMuted="One place to post."
        />
        <Reveal>
          <Button
            size="sm"
            className="shrink-0 rounded-full [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5 active:[&_svg]:translate-x-0"
          >
            View all platforms
            <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
          </Button>
        </Reveal>
      </div>

      {/* Platform grid — color icons without bg, like hero; generous gaps */}
      <div
        className={cn(
          HEADER_GAP,
          GRID_GAP,
          "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
        )}
      >
        {platforms.map((p, idx) => (
          <Reveal key={p.label} delay={(idx % 5) * 0.05}>
            <div
              className={cn(
                "flex h-full flex-col items-center gap-3 rounded-card border-0 bg-secondary text-center shadow-none",
                CARD_PADDING,
              )}
            >
              <Icon
                icon={p.icon}
                className="size-7"
                style={{ color: p.color }}
              />
              <span className="text-sm leading-5 font-medium">{p.label}</span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Developer API — reads as the grid's last row rather than a separate
          slab: same fill, same radius, same gap as the tiles above it. */}
      <Reveal className="mt-3 md:mt-4">
        <div
          id="api"
          className={cn(
            "flex scroll-mt-20 flex-col gap-6 rounded-card border-0 bg-secondary shadow-none md:flex-row md:items-center md:justify-between md:gap-10",
            CARD_PADDING,
            "md:p-8",
          )}
        >
          <div className="max-w-lg">
            <p className={cn("flex items-center gap-2.5", EYEBROW)}>
              <span className="h-[5px] w-2.5 shrink-0 rounded-full bg-muted-foreground" />
              Developer API
            </p>
            <h3 className={`mt-3 ${PANEL_HEADING}`}>Build with post bridge</h3>
            <p className={`mt-3 text-muted-foreground ${BODY}`}>
              Post from your own app — or straight from Claude over MCP.{" "}
              <span className="whitespace-nowrap">$5/mo, $50/yr</span> on any
              plan.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button
              size="sm"
              className="rounded-full [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5"
            >
              View API Docs
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full bg-card"
            >
              Get API Keys
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
