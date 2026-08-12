"use client";

import { Icon } from "@iconify/react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import SectionHeader from "./SectionHeader";

type Cycle = "monthly" | "yearly";

type FeatureGroup = { label: string; items: string[] };

type Tier = {
  name: string;
  eyebrow: string;
  badge?: string;
  highlight: boolean;
  price: Record<Cycle, { amount: string; period: string; was?: string }>;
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
      monthly: { amount: "$29", period: "/month" },
      yearly: { amount: "$319", period: "/year", was: "$348" },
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
      { label: "Automation & data", items: automation },
      { label: "Support", items: ["Human support"] },
    ],
    cta: "Start 7 day free trial",
    note: "$0.00 due today, cancel anytime",
    variant: "outline",
  },
  {
    name: "Growth",
    eyebrow: "Best for growing teams & agencies",
    badge: "Most popular",
    highlight: true,
    price: {
      monthly: { amount: "$49", period: "/month" },
      yearly: { amount: "$539", period: "/year", was: "$588" },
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
      { label: "Automation & data", items: automation },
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
    badge: "Best deal",
    highlight: false,
    price: {
      monthly: { amount: "$99", period: "/month" },
      yearly: { amount: "$1,089", period: "/year", was: "$1,188" },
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
      { label: "Automation & data", items: automation },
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

const platforms = [
  { label: "Twitter/X", icon: "simple-icons:x" },
  { label: "Instagram", icon: "simple-icons:instagram" },
  { label: "LinkedIn", icon: "simple-icons:linkedin" },
  { label: "Facebook", icon: "simple-icons:facebook" },
  { label: "TikTok", icon: "simple-icons:tiktok" },
  { label: "YouTube", icon: "simple-icons:youtube" },
  { label: "Bluesky", icon: "simple-icons:bluesky" },
  { label: "Threads", icon: "simple-icons:threads" },
  { label: "Pinterest", icon: "simple-icons:pinterest" },
  { label: "Google Business", icon: "simple-icons:google" },
];

const guarantees = [
  { icon: "lucide:receipt-text", label: "7-day refund on any charge" },
  {
    icon: "lucide:calendar-clock",
    label: "Cancel at period end — keep pro until then",
  },
  {
    icon: "lucide:shield-check",
    label: "No passwords — OAuth only • support@post-bridge.com",
  },
];

function PriceCard({ tier, cycle }: { tier: Tier; cycle: Cycle }) {
  const price = tier.price[cycle];

  return (
    <Card
      className={cn(
        "h-full transition-shadow duration-200",
        tier.highlight
          ? "border-primary/30 shadow-lg shadow-primary/5 ring-1 ring-primary/15"
          : "hover:shadow-sm",
      )}
    >
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-heading text-[1.0625rem] leading-6 font-semibold tracking-[-0.01em] text-foreground">
            {tier.name}
          </h3>
          {tier.badge && (
            <Badge
              variant={tier.highlight ? "default" : "secondary"}
              className="rounded-full px-2.5 tracking-[0.005em]"
            >
              {tier.highlight && <Icon icon="lucide:sparkles" />}
              {tier.badge}
            </Badge>
          )}
        </div>

        <p className="text-[0.8125rem] leading-5 tracking-[0.005em] text-muted-foreground">
          {tier.eyebrow}
        </p>

        <div className="mt-5 flex items-baseline gap-1.5">
          <span className="font-heading text-[2.5rem] leading-none font-semibold tracking-[-0.035em] text-foreground">
            {price.amount}
          </span>
          <span className="text-[0.875rem] leading-5 text-muted-foreground">
            {price.period}
          </span>
        </div>

        {/* Fixed height so the three cards keep a shared baseline in both cycles. */}
        <p className="mt-2 h-4 text-[0.75rem] leading-4 tracking-[0.01em] text-muted-foreground">
          {price.was && (
            <>
              <span className="line-through">{price.was}</span> · 1 month free
            </>
          )}
        </p>
      </CardHeader>

      <CardContent className="flex-1 border-t pt-(--card-spacing)">
        {tier.groups.map((group, index) => (
          <div
            key={group.label}
            className={cn(index > 0 && "mt-5 border-t border-dashed pt-5")}
          >
            <p className="text-[0.6875rem] leading-4 font-semibold tracking-[0.12em] text-muted-foreground/80 uppercase">
              {group.label}
            </p>
            <ul className="mt-3 space-y-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[0.875rem] leading-6 tracking-[-0.003em]"
                >
                  <span
                    className={cn(
                      "mt-1 flex size-4 shrink-0 items-center justify-center rounded-full",
                      tier.highlight
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/10 text-primary",
                    )}
                  >
                    <Icon icon="lucide:check" width={11} />
                  </span>
                  <span className="text-foreground/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-2.5 border-t pt-(--card-spacing)">
        <Button
          variant={tier.variant}
          size="lg"
          className="w-full rounded-full"
        >
          {tier.cta}
          <Icon icon="lucide:arrow-right" data-icon="inline-end" />
        </Button>
        <p className="text-center text-[0.75rem] leading-5 tracking-[0.01em] text-muted-foreground">
          {tier.note}
        </p>
      </CardFooter>
    </Card>
  );
}

function PriceGrid({ cycle }: { cycle: Cycle }) {
  return (
    <div className="grid items-stretch gap-4 md:grid-cols-3 lg:gap-6">
      {tiers.map((tier) => (
        <PriceCard key={tier.name} tier={tier} cycle={cycle} />
      ))}
    </div>
  );
}

export default function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  return (
    <section id="pricing">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32">
        <SectionHeader
          eyebrow="Pricing"
          title="Get more views,"
          titleMuted="with less effort."
          description="Same core features, 1/10th the price of Buffer & Hootsuite. Human support from Jack."
        />

        <div className="mt-10 md:mt-12 flex flex-col items-center gap-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCycle("monthly")}
              className={cn(
                "text-sm font-medium tracking-[0.005em] transition-colors",
                cycle === "monthly" ? "text-foreground" : "text-muted-foreground"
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
                "flex items-center gap-2 text-sm font-medium tracking-[0.005em] transition-colors",
                cycle === "yearly" ? "text-foreground" : "text-muted-foreground"
              )}
            >
              Yearly
              <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[0.6875rem] leading-4 font-semibold tracking-[0.01em] text-primary">
                1 month free
              </span>
            </button>
          </div>

          <div className="w-full">
            <PriceGrid cycle={cycle} />
          </div>
        </div>

        {/* Post to platforms */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <span className="text-[0.6875rem] leading-4 font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            Post to
          </span>
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {platforms.map((platform) => (
              <li key={platform.label}>
                <span
                  role="img"
                  title={platform.label}
                  aria-label={platform.label}
                  className="flex size-9 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  <Icon icon={platform.icon} width={15} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {guarantees.map((guarantee) => (
            <span
              key={guarantee.label}
              className="inline-flex items-center gap-2 rounded-full border bg-card px-3.5 py-2 text-[0.75rem] leading-5 tracking-[0.005em] text-muted-foreground"
            >
              <Icon
                icon={guarantee.icon}
                width={14}
                className="shrink-0 text-primary"
              />
              {guarantee.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
