import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Reveal from "@/components/motion/Reveal";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

const platforms = [
  { name: "Twitter/X", icon: "simple-icons:x", color: "#000000" },
  { name: "Instagram", icon: "simple-icons:instagram", color: "#E4405F" },
  { name: "LinkedIn", icon: "simple-icons:linkedin", color: "#0A66C2" },
  { name: "Facebook", icon: "simple-icons:facebook", color: "#1877F2" },
  { name: "TikTok", icon: "simple-icons:tiktok", color: "#000000" },
  { name: "YouTube", icon: "simple-icons:youtube", color: "#FF0000" },
  { name: "Bluesky", icon: "simple-icons:bluesky", color: "#1185FE" },
  { name: "Threads", icon: "simple-icons:threads", color: "#000000" },
  { name: "Pinterest", icon: "simple-icons:pinterest", color: "#E60023" },
  { name: "Google Business", icon: "simple-icons:google", color: "#4285F4" },
];

export default function Integrations() {
  return (
    <Section id="integrations">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          align="left"
          eyebrow="Integrations"
          title="Every platform."
          titleMuted="One place to post."
          className="max-w-2xl"
        />
        <Button
          size="sm"
          className="shrink-0 rounded-full [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5 active:[&_svg]:translate-x-0"
        >
          View all platforms
          <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
        </Button>
      </div>

      {/* Platform grid — color icons without bg, like hero; generous gaps */}
      <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-20 md:grid-cols-5 md:gap-4 lg:mt-24">
        {platforms.map((p, idx) => (
          <Reveal key={p.name} delay={(idx % 5) * 0.05} y={14}>
            <div className="flex h-full flex-col items-center gap-3 rounded-card border-0 bg-secondary px-5 py-7 text-center shadow-none md:py-8">
              <Icon
                icon={p.icon}
                className="size-7"
                style={{ color: p.color }}
              />
              <span className="text-sm leading-5 font-medium">{p.name}</span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Developer API — more breathing room, same CTA language, wider gap to grid */}
      <Reveal className="mt-8 md:mt-10">
        <div
          id="api"
          className="flex scroll-mt-20 flex-col gap-8 rounded-panel border-0 bg-secondary p-7 shadow-none md:flex-row md:items-center md:justify-between md:gap-10 md:p-10 lg:gap-12"
        >
          <div className="max-w-xl">
            <Badge variant="secondary" className="rounded-full bg-card">
              Developer API
            </Badge>
            <h3 className="font-heading mt-4 text-[1.375rem] leading-[1.2] font-medium tracking-[-0.025em]">
              Build with post bridge
            </h3>
            <p className="mt-4 text-[0.9375rem] leading-7 text-pretty text-muted-foreground">
              Integrate multi-platform posting into your apps and workflows, or
              use MCP to manage posts directly from AI assistants like Claude.
              Perfect for agencies, custom tools, and automation.
            </p>
            <p className="mt-3 text-[0.8125rem] leading-5 font-medium text-muted-foreground">
              $5/month or $50/year • Requires active subscription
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
            <Button variant="outline" size="sm" className="rounded-full bg-card">
              Get API Keys
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
