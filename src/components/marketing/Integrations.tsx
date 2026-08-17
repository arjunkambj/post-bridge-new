import { Icon } from "@iconify/react";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { platforms } from "./platforms";
import { BODY, CARD_PADDING, GRID_GAP, HEADER_GAP } from "./rhythm";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

export default function Integrations() {
  return (
    <Section id="integrations">
      <SectionHeader
        eyebrow="Integrations"
        title="Every platform."
        titleMuted="One place to post."
        description="Connect the accounts you already run. Write once, send it everywhere."
      />

      <Reveal className={HEADER_GAP}>
        <ul
          className={cn(
            GRID_GAP,
            "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
          )}
        >
          {platforms.map((p) => (
            <li
              key={p.label}
              className={cn(
                "flex flex-col items-center justify-center gap-3 rounded-card bg-secondary text-center",
                CARD_PADDING,
              )}
            >
              <Icon
                icon={p.icon}
                className="size-8"
                style={{ color: p.color }}
              />
              <span className="text-[0.9375rem] leading-5 font-medium">
                {p.label}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-8 md:mt-10">
        <p className={`text-center text-muted-foreground ${BODY}`}>
          One caption. Every account you connect.
        </p>
      </Reveal>
    </Section>
  );
}
