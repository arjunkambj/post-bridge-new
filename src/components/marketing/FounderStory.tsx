import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import { HEADER_GAP, PANEL_MEDIA, PANEL_PADDING } from "./rhythm";

export default function FounderStory() {
  return (
    <Section id="founder-story">
      <SectionHeader
        align="left"
        eyebrow="Founder note"
        title="I was losing an hour every day"
        titleMuted="so I built Post Bridge."
      />

      {/* Both outer and inner use bg-secondary so no color split — just the
          rounded inset. Shell radius is the page's panel size. */}
      <Reveal className={HEADER_GAP}>
        <div className="overflow-hidden rounded-panel bg-secondary p-2 sm:p-3">
          <div className="grid overflow-hidden rounded-card bg-secondary md:grid-cols-[380px_1fr] lg:grid-cols-[440px_1fr]">
            {/* Left — founder media, no play affordance */}
            <div className="relative overflow-hidden bg-muted">
              <img
                src="/jack-avatar.jpg"
                alt="Jack, founder of Post Bridge"
                className={cn("h-full w-full object-cover", PANEL_MEDIA)}
              />
            </div>

            {/* Right — same bg as shell, no split */}
            <div className={cn("flex flex-col bg-secondary", PANEL_PADDING)}>
              <blockquote className="font-heading max-w-[560px] text-[1.375rem] leading-[1.28] font-medium tracking-[-0.025em] text-balance text-foreground sm:text-[1.5rem] lg:text-[1.75rem]">
                <span>
                  &ldquo;Before Post Bridge, I drowned in repetitive posting and
                  switching accounts for hours.
                </span>{" "}
                <span className="font-normal text-muted-foreground">
                  Now most posts ship themselves — and I finally focus on
                  building the product that matters.&rdquo;
                </span>
              </blockquote>

              {/* attribution */}
              <div className="mt-7">
                <p className="text-[0.9375rem] leading-6 font-medium text-foreground">
                  Jack
                </p>
                <p className="mt-0.5 text-sm leading-5 text-muted-foreground">
                  Founder of Post Bridge
                </p>
              </div>

              {/* stats — same type scale as other sections, muted labels */}
              <div className="mt-auto grid grid-cols-3 gap-6 pt-12 md:pt-16">
                <div>
                  <p className="font-heading text-[1.75rem] leading-none font-[350] tracking-[-0.03em] text-foreground sm:text-[2rem]">
                    1 hr
                  </p>
                  <p className="mt-2.5 text-[0.8125rem] leading-5 text-muted-foreground">
                    Saved every day
                  </p>
                </div>
                <div>
                  <p className="font-heading text-[1.75rem] leading-none font-[350] tracking-[-0.03em] text-foreground sm:text-[2rem]">
                    100M+
                  </p>
                  <p className="mt-2.5 text-[0.8125rem] leading-5 text-muted-foreground">
                    Views generated
                  </p>
                </div>
                <div>
                  <p className="font-heading text-[1.75rem] leading-none font-[350] tracking-[-0.03em] text-foreground sm:text-[2rem]">
                    1,400+
                  </p>
                  <p className="mt-2.5 text-[0.8125rem] leading-5 text-muted-foreground">
                    Founders onboard
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
