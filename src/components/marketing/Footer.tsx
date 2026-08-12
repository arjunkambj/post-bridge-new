import { Separator } from "@/components/ui/separator";
import { HugeiconsIcon } from "@hugeicons/react";
import { ZapIcon } from "@hugeicons/core-free-icons";

export default function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Brand + tagline — legacy copy */}
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <HugeiconsIcon icon={ZapIcon} className="size-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight">post bridge</span>
        </div>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          Post content to multiple social media platforms at the same time, all-in one place. Cross posting made easy.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">Copyright © 2026 - All rights reserved</p>

        {/* Legacy footer grid — exact legacy sections */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase">Links</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="mailto:support@post-bridge.com" className="hover:text-foreground">Support</a></li>
              <li><a href="#pricing" className="hover:text-foreground">Pricing</a></li>
              <li><a href="#" className="hover:text-foreground">Blog</a></li>
              <li><a href="https://post-bridge.affonso.io/post-bridge-affiliates" className="hover:text-foreground">Affiliates</a></li>
              <li><a href="https://billing.stripe.com/p/login/00g28WfgQ9GnfL2288" className="hover:text-foreground">Billing</a></li>
              <li><a href="#" className="hover:text-foreground">AI Agents</a></li>
              <li><a href="#" className="hover:text-foreground">MCP</a></li>
              <li><a href="#" className="hover:text-foreground">OpenClaw</a></li>
              <li><a href="https://github.com/post-bridge-hq/agent-mode" className="hover:text-foreground">Agent Skill</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase">Platforms</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">Social media scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">Cross posting</a></li>
              <li><a href="#" className="hover:text-foreground">Twitter/X scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">Instagram scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">LinkedIn scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">Facebook scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">TikTok scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">YouTube scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">Bluesky scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">Threads scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">Pinterest scheduler</a></li>
              <li><a href="#" className="hover:text-foreground">Google Business scheduler</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase">Free Tools</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">Growth Guide</a></li>
              <li><a href="#" className="hover:text-foreground">Instagram Grid Maker</a></li>
              <li><a href="#" className="hover:text-foreground">Instagram Carousel Splitter</a></li>
              <li><a href="#" className="hover:text-foreground">Instagram Handle Checker</a></li>
              <li><a href="#" className="hover:text-foreground">TikTok Username Checker</a></li>
              <li><a href="#" className="hover:text-foreground">TikTok Caption Generator</a></li>
              <li><a href="#" className="hover:text-foreground">LinkedIn Text Formatter</a></li>
              <li><a href="#" className="hover:text-foreground">YouTube Title Checker</a></li>
              <li><a href="#" className="hover:text-foreground">YouTube Tag Generator</a></li>
              <li><a href="#" className="hover:text-foreground">Timeline Blocker for X/Twitter</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase">Compare</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">Buffer alternative</a></li>
              <li><a href="#" className="hover:text-foreground">Hootsuite alternative</a></li>
              <li><a href="#" className="hover:text-foreground">Later alternative</a></li>
              <li><a href="#" className="hover:text-foreground">Publer alternative</a></li>
              <li><a href="#" className="hover:text-foreground">Postiz alternative</a></li>
              <li><a href="#" className="hover:text-foreground">Best scheduling APIs</a></li>
              <li><a href="#" className="hover:text-foreground">Claude social media manager</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">Terms of services</a></li>
              <li><a href="#" className="hover:text-foreground">Privacy policy</a></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-3 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Post Bridge. All rights reserved.</p>

        </div>
      </div>
    </footer>
  );
}
