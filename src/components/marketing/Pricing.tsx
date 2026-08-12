import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  ArrowRight01Icon,
  StarIcon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

const tiers = [
  {
    name: "Creator",
    eyebrow: "Best for growing creators",
    price: "$29",
    period: "/month",
    highlight: false,
    badge: undefined,
    features: [
      "15 connected social accounts",
      "Multiple accounts per platform",
      "Unlimited posts",
      "Schedule posts",
      "MCP agent connect",
      "Carousel posts",
      "Bulk video scheduling",
      "Content studio access",
      "API add-on available",
      "Analytics (beta)",
      "Human support",
    ],
    cta: "Start 7 day free trial →",
    note: "$0.00 due today, cancel anytime",
    variant: "outline" as const,
  },
  {
    name: "Growth",
    eyebrow: "Best for growing teams & agencies",
    price: "$49",
    period: "/month",
    highlight: true,
    badge: "Most popular",
    features: [
      "50 connected social accounts",
      "Multiple accounts per platform",
      "Unlimited posts",
      "Schedule posts",
      "MCP agent connect",
      "Carousel posts",
      "Bulk video scheduling",
      "Content studio access",
      "API add-on available",
      "Analytics (beta)",
      "Viral growth consulting",
      "Priority human support",
      "Invite team members",
    ],
    cta: "Start 7 day free trial →",
    note: "$0.00 due today, cancel anytime",
    variant: "default" as const,
  },
  {
    name: "Pro",
    eyebrow: "Best for scaling brands",
    price: "$99",
    period: "/month",
    highlight: false,
    badge: "Best deal",
    features: [
      "Unlimited connected accounts",
      "Multiple accounts per platform",
      "Unlimited posts",
      "Schedule posts",
      "MCP agent connect",
      "Carousel posts",
      "Bulk video scheduling",
      "Content studio access",
      "API add-on available",
      "Analytics (beta)",
      "Viral growth consulting",
      "Priority human support",
      "Invite team members",
    ],
    cta: "Start 7 day free trial →",
    note: "$0.00 due today, cancel anytime",
    variant: "outline" as const,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-b bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="rounded-full">
            <HugeiconsIcon icon={StarIcon} className="size-3" />
            Pricing
          </Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Get more views, with less effort.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Same core features, 1/10th the price of Buffer & Hootsuite. Human support from Jack.
          </p>

          {/* Toggle — legacy Monthly / Yearly */}
          <div className="mt-6 inline-flex items-center gap-1 rounded-full border bg-muted p-1 text-sm">
            <span className="rounded-full bg-primary px-5 py-1.5 font-medium text-primary-foreground">
              Monthly
            </span>
            <span className="px-5 py-1.5 text-muted-foreground">
              Yearly • 1 month free
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={
                tier.highlight
                  ? "relative border-primary shadow-lg ring-1 ring-primary/20"
                  : "relative"
              }
            >
              {tier.badge && (
                <Badge
                  className={
                    tier.highlight
                      ? "absolute -top-3 left-1/2 -translate-x-1/2 rounded-full"
                      : "absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-secondary text-secondary-foreground"
                  }
                >
                  <HugeiconsIcon icon={ZapIcon} className="size-3" />
                  {tier.badge}
                </Badge>
              )}
              <CardHeader>
                <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                  {tier.name}
                </p>
                <CardDescription className="text-xs">
                  {tier.eyebrow}
                </CardDescription>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-semibold tracking-tight">
                    {tier.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {tier.period}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <Separator />
                <ul className="space-y-2.5">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm leading-snug"
                    >
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        className="mt-0.5 size-4 shrink-0 text-primary"
                      />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex-col items-stretch gap-2">
                <Button
                  variant={tier.variant}
                  className="w-full rounded-full"
                >
                  {tier.cta}
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    data-icon="inline-end"
                  />
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  {tier.note}
                </p>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Post to platforms icons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-muted-foreground mr-2">Post to:</span>
          {["X", "IG", "LI", "FB", "TT", "YT", "BS", "TH", "PI", "GB"].map((p) => (
            <span
              key={p}
              className="flex size-7 items-center justify-center rounded-full border bg-card text-[10px] font-semibold text-muted-foreground"
            >
              {p}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-3.5 text-primary" />
            7-day refund on any charge
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-3.5 text-primary" />
            Cancel at period end — keep pro until then
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-3.5 text-primary" />
            No passwords — OAuth only • support@post-bridge.com
          </span>
        </div>
      </div>
    </section>
  );
}
