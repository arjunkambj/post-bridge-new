import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ZapIcon,
  Calendar03Icon,
  LayoutGridIcon,
  PlayIcon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";

const blocks = [
  {
    eyebrow: "CROSS-POSTING",
    title: "Post to all platforms instantly",
    desc: "Publish everywhere in 30 seconds, not 30 minutes. Manage all your personal and brand accounts without switching back and forth. Connect your social media accounts and publish your content across all platforms with a single click — no learning curve required.",
    ctaPrimary: "Start posting",
    ctaSecondary: "View platforms",
    anchor: "#platforms",
  },
  {
    eyebrow: "SCHEDULING",
    title: "Schedule posts effortlessly",
    desc: "Plan your content strategy ahead of time. Schedule posts across all platforms. Customize your posts perfectly per platform. Queue up your posts and let post bridge handle the rest.",
    ctaPrimary: "Start scheduling",
    ctaSecondary: "View demo",
    anchor: "#demo",
  },
  {
    eyebrow: "CONTENT MANAGEMENT",
    title: "Manage content efficiently",
    desc: "View all your scheduled and published posts in one place. Track what's been posted, edit upcoming posts, and stay on top of your content strategy.",
    ctaPrimary: "Get started",
    ctaSecondary: "See pricing",
    anchor: "#pricing",
  },
  {
    eyebrow: "CONTENT STUDIO",
    title: "Create videos easily",
    desc: "Proven templates to quickly create videos for your brand. Basic drag-and-drop editor to customize for your needs.",
    ctaPrimary: "Try studio",
    ctaSecondary: "View Examples",
    anchor: "#",
  },
];

export default function Features() {
  return (
    <section id="features">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        {/* Intro — legacy social proof fallback kept for SEO */}
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="rounded-full">
            Why Post Bridge
          </Badge>
          <h2 className="font-heading mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Posting shouldn&apos;t take an hour
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            Same core features as Buffer & Hootsuite — 1/10th the price,
            actually simple to use.
          </p>
        </div>

        <div className="mt-12 space-y-16">
          {blocks.map((b, idx) => (
            <div
              key={b.title}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
            >
              {/* Text */}
              <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                <p className="text-xs font-semibold tracking-widest text-muted-foreground">
                  {b.eyebrow}
                </p>
                <h3 className="font-heading mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  {b.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {b.desc}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button size="sm" className="rounded-full">
                    {b.ctaPrimary}
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      data-icon="inline-end"
                    />
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full">
                    {b.ctaSecondary}
                  </Button>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      className="size-3.5 text-primary"
                    />
                    No passwords stored
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      className="size-3.5 text-primary"
                    />
                    OAuth only
                  </span>
                </div>
              </div>

              {/* Mock video / media — theme Card */}
              <Card className="overflow-hidden bg-muted/40 p-2 md:p-3">
                <CardContent className="p-0">
                  <div className="aspect-video overflow-hidden rounded-2xl border bg-black">
                    {/* Legacy videos replaced with YouTube demo when available; fallback placeholder */}
                    {idx === 1 ? (
                      <iframe
                        className="h-full w-full"
                        src="https://www.youtube.com/embed/FR5e4r_QYfA?rel=0&modestbranding=1"
                        title={b.title}
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-muted p-6 text-center">
                        <span className="flex size-12 items-center justify-center rounded-2xl bg-card border">
                          <HugeiconsIcon
                            icon={
                              idx === 0
                                ? ZapIcon
                                : idx === 2
                                  ? LayoutGridIcon
                                  : PlayIcon
                            }
                            className="size-6 text-muted-foreground"
                          />
                        </span>
                        <p className="text-sm font-medium">Legacy demo video</p>
                        <p className="max-w-xs text-xs text-muted-foreground">
                          Your browser doesn&apos;t support this video. Preview
                          of {b.eyebrow.toLowerCase()} workflow.
                        </p>
                        <Badge variant="secondary" className="rounded-full">
                          <HugeiconsIcon
                            icon={Calendar03Icon}
                            className="size-3"
                          />
                          post-bridge.com {b.eyebrow.toLowerCase()}
                        </Badge>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between px-2 pt-3 text-xs text-muted-foreground">
                    <span className="inline-flex gap-1">
                      {["X", "IG", "LI", "FB"].map((p) => (
                        <span
                          key={p}
                          className="rounded-full border bg-card px-2 py-0.5 text-[10px] font-medium"
                        >
                          {p}
                        </span>
                      ))}
                    </span>
                    <span>30 seconds → all platforms</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Stats — legacy: 9 platforms, 0 posts, 2 min */}
        <Card className="mt-16 bg-muted/40">
          <CardContent className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
            <div className="text-center">
              <p className="text-3xl font-semibold tracking-tight">9</p>
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Social platforms supported
              </p>
            </div>
            <div className="text-center border-t pt-6 md:border-t-0 md:border-l md:pt-0">
              <p className="text-3xl font-semibold tracking-tight">3M+</p>
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Posts published by users
              </p>
            </div>
            <div className="text-center border-t pt-6 md:border-t-0 md:border-l md:pt-0">
              <p className="text-3xl font-semibold tracking-tight">2 min</p>
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Average time to post everywhere
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
