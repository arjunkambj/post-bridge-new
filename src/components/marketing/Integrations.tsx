import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  NewTwitterIcon,
  InstagramIcon,
  Linkedin01Icon,
  Facebook02Icon,
  TiktokIcon,
  YoutubeIcon,
  Globe02Icon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

const platforms = [
  { name: "Twitter/X", icon: NewTwitterIcon, abbr: "X" },
  { name: "Instagram", icon: InstagramIcon, abbr: "IG" },
  { name: "LinkedIn", icon: Linkedin01Icon, abbr: "LI" },
  { name: "Facebook", icon: Facebook02Icon, abbr: "FB" },
  { name: "TikTok", icon: TiktokIcon, abbr: "TT" },
  { name: "YouTube", icon: YoutubeIcon, abbr: "YT" },
  { name: "Bluesky", icon: Globe02Icon, abbr: "BS" },
  { name: "Threads", icon: Globe02Icon, abbr: "TH" },
  { name: "Pinterest", icon: Globe02Icon, abbr: "PI" },
  { name: "Google Business", icon: Globe02Icon, abbr: "GB" },
];

export default function Integrations() {
  return (
    <section id="platforms" className="border-b bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <Badge variant="secondary" className="rounded-full">
              Supported Platforms
            </Badge>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              These are all the platforms
              <span className="block text-muted-foreground">
                you can post to from within post bridge
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Connect via official OAuth. Mix multiple accounts per platform. More to come.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right md:block">
              <p className="text-sm font-medium">10 platforms supported</p>
              <p className="text-xs text-muted-foreground">+ Developer API</p>
            </div>
            <Button variant="outline" className="rounded-full" size="sm">
              View all platforms
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {platforms.map((p) => (
            <Card key={p.name} className="group hover:bg-card transition-colors">
              <CardContent className="flex flex-col items-center gap-3 p-5 text-center">
                <span className="flex size-10 items-center justify-center rounded-2xl border bg-background group-hover:bg-muted transition-colors">
                  <HugeiconsIcon icon={p.icon} className="size-5" />
                </span>
                <span className="text-sm font-medium leading-none">{p.name}</span>
                <Badge variant="secondary" className="rounded-full text-[11px]">
                  {p.abbr} • OAuth
                </Badge>
              </CardContent>
            </Card>
          ))}
          <Card className="border-dashed bg-background">
            <CardContent className="flex flex-col items-center justify-center p-5 text-center">
              <span className="flex size-10 items-center justify-center rounded-2xl border bg-muted">
                <HugeiconsIcon icon={ZapIcon} className="size-5 text-muted-foreground" />
              </span>
              <span className="mt-3 text-sm font-medium">More to come</span>
              <Badge variant="outline" className="mt-2 rounded-full text-[11px]">
                + API
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Developer API — legacy */}
        <Card className="mt-8 bg-card">
          <CardContent className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="max-w-xl">
              <Badge variant="secondary" className="rounded-full">
                Developer API
              </Badge>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">Build with post bridge</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Integrate multi-platform posting into your apps and workflows, or use MCP to manage posts directly from AI assistants like Claude. Perfect for agencies, custom tools, and automation.
              </p>
              <p className="mt-2 text-xs font-medium text-muted-foreground">
                $5/month or $50/year • Requires active subscription
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="sm" className="rounded-full">
                View API Docs
                <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
              </Button>
              <Button variant="outline" size="sm" className="rounded-full">
                Get API Keys
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          <Card>
            <CardContent className="p-5">
              <p className="inline-flex items-center gap-1.5 text-sm font-medium">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4 text-primary" />
                Bulk scheduling
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Upload CSV or drag weeks of content onto the calendar.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <p className="inline-flex items-center gap-1.5 text-sm font-medium">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4 text-primary" />
                Per-platform previews
              </p>
              <p className="mt-1 text-sm text-muted-foreground">See exactly how captions & media look before you publish.</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <p className="inline-flex items-center gap-1.5 text-sm font-medium">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-4 text-primary" />
                MCP • AI agents
              </p>
              <p className="mt-1 text-sm text-muted-foreground">OpenClaw, Hermes, Cursor — manage posts via AI.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
