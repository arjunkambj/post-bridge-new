"use client";

import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Icon } from "@iconify/react";
import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { PLATFORM_ICON, platforms } from "./platforms";
import { CARD_PADDING, GRID_GAP, HEADER_GAP, OVERLINE } from "./rhythm";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

type Cycle = "monthly" | "yearly";

type FeatureGroup = { label: string; items: string[] };

type Tier = {
  name: string;
  eyebrow: string;
  badge?: string;
  highlight: boolean;
  price: { monthly: number; yearly: number };
  groups: FeatureGroup[];
  cta: string;
  note: string;
  variant: "default" | "outline";
};

/* Shared feature blocks — identical across tiers, so they stay in one place. */
const publishing = [
  "Unlimited posts",
  "Schedule posts",
  "Carousel posts",
  "Bulk video scheduling",
  "Content studio access",
];

const automation = [
  "MCP agent connect",
  "API add-on available",
  "Analytics (beta)",
];

const tiers: Tier[] = [
  {
    name: "Creator",
    eyebrow: "Best for growing creators",
    highlight: false,
    price: {
      monthly: 29,
      yearly: 319,
    },
    groups: [
      {
        label: "Accounts",
        items: [
          "15 connected social accounts",
          "Multiple accounts per platform",
        ],
      },
      { label: "Publishing", items: publishing },
      { label: "Agents and automations", items: automation },
      { label: "Support", items: ["Human support"] },
    ],
    cta: "Start 7 day free trial",
    note: "$0.00 due today, cancel anytime",
    variant: "outline",
  },
  {
    name: "Growth",
    eyebrow: "Best for growing teams & agencies",
    badge: "Popular",
    highlight: true,
    price: {
      monthly: 49,
      yearly: 539,
    },
    groups: [
      {
        label: "Accounts",
        items: [
          "50 connected social accounts",
          "Multiple accounts per platform",
          "Invite team members",
        ],
      },
      { label: "Publishing", items: publishing },
      { label: "Agents and automations", items: automation },
      {
        label: "Support",
        items: ["Viral growth consulting", "Priority human support"],
      },
    ],
    cta: "Start 7 day free trial",
    note: "$0.00 due today, cancel anytime",
    variant: "default",
  },
  {
    name: "Pro",
    eyebrow: "Best for scaling brands",
    highlight: false,
    price: {
      monthly: 99,
      yearly: 990,
    },
    groups: [
      {
        label: "Accounts",
        items: [
          "Unlimited connected accounts",
          "Multiple accounts per platform",
          "Invite team members",
        ],
      },
      { label: "Publishing", items: publishing },
      { label: "Agents and automations", items: automation },
      {
        label: "Support",
        items: ["Viral growth consulting", "Priority human support"],
      },
    ],
    cta: "Start 7 day free trial",
    note: "$0.00 due today, cancel anytime",
    variant: "outline",
  },
];

function PriceCard({ tier, cycle }: { tier: Tier; cycle: Cycle }) {
  const isYearly = cycle === "yearly";
  const monthlyEquiv = isYearly ? tier.price.yearly / 12 : tier.price.monthly;
  const dollars = Math.floor(monthlyEquiv);
  const cents = (monthlyEquiv - dollars).toFixed(2).slice(1);
  const showCents = isYearly || cents !== ".00";
  const billed = `Billed as $${tier.price.yearly.toLocaleString("en-US")}/year`;

  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-card border border-transparent bg-secondary transition-colors duration-200 hover:border-primary/20 hover:shadow-sm",
        CARD_PADDING,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[1.0625rem] leading-6 font-semibold tracking-[-0.015em] text-foreground">
          {tier.name}
        </h3>
        {(() => {
          const badgeLabel =
            tier.name === "Pro"
              ? isYearly
                ? "2 months free"
                : null
              : tier.badge;
          if (!badgeLabel) return null;
          const isOrange = badgeLabel === "2 months free";
          return (
            <span
              className={cn(
                "shrink-0 rounded-full px-2.5 py-1 text-[0.6875rem] leading-4 font-medium",
                isOrange
                  ? "bg-orange-500 text-white"
                  : tier.highlight
                    ? "bg-primary text-primary-foreground"
                    : "border bg-card text-muted-foreground",
              )}
            >
              {badgeLabel}
            </span>
          );
        })()}
      </div>

      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="font-heading text-[2.25rem] leading-none font-semibold tracking-[-0.04em] text-foreground md:text-[2.5rem]">
          ${dollars}
          {showCents && (
            <span className="text-[0.62em] font-semibold tracking-[-0.02em]">
              {cents}
            </span>
          )}
        </span>
        <span className="text-sm leading-5 text-muted-foreground">
          /month
          {isYearly && (
            <span className="ml-1 text-[0.6875rem]">({billed})</span>
          )}
        </span>
      </div>

      <p className="mt-3 text-[0.8125rem] leading-5 text-pretty text-muted-foreground">
        {tier.eyebrow}
      </p>

      <div className="mt-6 flex-1">
        {tier.groups.map((group, index) => (
          <div
            key={group.label}
            className={cn(
              index === 0 && "pt-0",
              index > 0 &&
                "mt-5 border-t border-dashed border-foreground/[0.08] pt-5",
            )}
          >
            {/* One label style for the whole list — the first group says what
                the list is, the rest name their group. */}
            <p className={`text-muted-foreground ${OVERLINE}`}>
              {index === 0 ? "Includes" : group.label}
            </p>
            <ul className="mt-3 space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[0.8125rem] leading-5"
                >
                  <Icon
                    icon="lucide:check"
                    width={14}
                    height={14}
                    className="mt-[3px] shrink-0 text-primary"
                  />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-7">
        <Button
          size="lg"
          className={cn(
            "w-full rounded-full [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5 active:[&_svg]:translate-x-0",
            tier.highlight
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "border bg-card text-foreground shadow-none hover:bg-card/80",
          )}
        >
          {tier.cta}
          <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
        </Button>
        <p className="mt-2.5 text-center text-[0.6875rem] leading-4 text-muted-foreground">
          {tier.note}
        </p>
      </div>
    </div>
  );
}

function PriceGrid({ cycle }: { cycle: Cycle }) {
  return (
    <div className={cn("grid items-stretch md:grid-cols-3", GRID_GAP)}>
      {tiers.map((tier, idx) => (
        <Reveal key={tier.name} delay={idx * 0.07} className="h-full">
          <PriceCard tier={tier} cycle={cycle} />
        </Reveal>
      ))}
    </div>
  );
}

export default function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  return (
    <Section id="pricing">
      <SectionHeader
        eyebrow="Pricing"
        title="Get more views,"
        titleMuted="with less effort."
      />

      <div
        className={cn(HEADER_GAP, "flex flex-col items-center gap-8 md:gap-10")}
      >
        <Reveal>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setCycle("monthly")}
              className={cn(
                "text-sm leading-5 font-medium transition-colors",
                cycle === "monthly"
                  ? "text-foreground"
                  : "text-muted-foreground",
              )}
            >
              Monthly
            </button>
            <Switch
              checked={cycle === "yearly"}
              onCheckedChange={(checked) =>
                setCycle(checked ? "yearly" : "monthly")
              }
              aria-label="Bill yearly"
            />
            <button
              type="button"
              onClick={() => setCycle("yearly")}
              className={cn(
                "flex items-center gap-2 text-sm leading-5 font-medium transition-colors",
                cycle === "yearly"
                  ? "text-foreground"
                  : "text-muted-foreground",
              )}
            >
              Yearly
              <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[0.6875rem] leading-4 font-semibold text-primary">
                1 month free
              </span>
            </button>
          </div>
        </Reveal>

        <div className="w-full self-stretch">
          <PriceGrid cycle={cycle} />
        </div>
      </div>

      {/* Same strip as the hero — one list, one icon set, one size. */}
      <Reveal
        className={cn(
          HEADER_GAP,
          "flex flex-wrap items-center justify-center gap-4",
        )}
      >
        <span className={`text-muted-foreground ${OVERLINE}`}>Post to</span>
        <ul className="flex flex-wrap items-center justify-center gap-3.5 md:gap-4">
          {platforms.map((platform) => (
            <li key={platform.label}>
              <span
                role="img"
                title={platform.label}
                aria-label={platform.label}
                className="flex cursor-pointer items-center justify-center transition-transform duration-200 hover:scale-[1.12] active:scale-95"
                style={{ color: platform.color, transform: "translateZ(0)" }}
              >
                <Icon
                  icon={platform.icon}
                  className={`block shrink-0 ${PLATFORM_ICON}`}
                />
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
