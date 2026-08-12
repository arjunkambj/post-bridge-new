import { icons as simpleIcons } from "@iconify-json/simple-icons";
import { Icon } from "@iconify/react/offline";
import { Separator } from "@/components/ui/separator";
import Logo from "@/components/layout/Logo";

type FooterLink = { label: string; href: string };

/**
 * Resolve a Simple Icons brand mark to icon data at build time. Only the six
 * icons below reach the client — `@iconify/react/offline` never calls the
 * Iconify API, so nothing is fetched at runtime.
 */
function brandIcon(name: string) {
  const icon = simpleIcons.icons[name];
  if (!icon) throw new Error(`Unknown Simple Icons brand mark: ${name}`);
  return {
    ...icon,
    width: simpleIcons.width ?? 24,
    height: simpleIcons.height ?? 24,
  };
}

const socials = [
  { label: "Twitter/X", href: "#", icon: brandIcon("x") },
  { label: "Instagram", href: "#", icon: brandIcon("instagram") },
  { label: "TikTok", href: "#", icon: brandIcon("tiktok") },
  { label: "YouTube", href: "#", icon: brandIcon("youtube") },
];

const legal: FooterLink[] = [
  { label: "Terms of services", href: "#" },
  { label: "Privacy policy", href: "#" },
];

const sections: { title: string; links: FooterLink[] }[] = [
  {
    title: "Links",
    links: [
      { label: "Support", href: "mailto:support@post-bridge.com" },
      { label: "Pricing", href: "#pricing" },
      { label: "Blog", href: "#" },
      { label: "Affiliates", href: "https://post-bridge.affonso.io/post-bridge-affiliates" },
      { label: "Billing", href: "https://billing.stripe.com/p/login/00g28WfgQ9GnfL2288" },
      { label: "AI Agents", href: "#" },
      { label: "MCP", href: "#" },
      { label: "OpenClaw", href: "#" },
      { label: "Agent Skill", href: "https://github.com/post-bridge-hq/agent-mode" },
    ],
  },
  {
    title: "Platforms",
    links: [
      { label: "Social media scheduler", href: "#" },
      { label: "Cross posting", href: "#" },
      { label: "Twitter/X scheduler", href: "#" },
      { label: "Instagram scheduler", href: "#" },
      { label: "LinkedIn scheduler", href: "#" },
      { label: "Facebook scheduler", href: "#" },
      { label: "TikTok scheduler", href: "#" },
      { label: "YouTube scheduler", href: "#" },
      { label: "Bluesky scheduler", href: "#" },
      { label: "Threads scheduler", href: "#" },
      { label: "Pinterest scheduler", href: "#" },
      { label: "Google Business scheduler", href: "#" },
    ],
  },
  {
    title: "Free Tools",
    links: [
      { label: "Growth Guide", href: "#" },
      { label: "Instagram Grid Maker", href: "#" },
      { label: "Instagram Carousel Splitter", href: "#" },
      { label: "Instagram Handle Checker", href: "#" },
      { label: "TikTok Username Checker", href: "#" },
      { label: "TikTok Caption Generator", href: "#" },
      { label: "LinkedIn Text Formatter", href: "#" },
      { label: "YouTube Title Checker", href: "#" },
      { label: "YouTube Tag Generator", href: "#" },
      { label: "Timeline Blocker for X/Twitter", href: "#" },
    ],
  },
  {
    title: "Compare",
    links: [
      { label: "Buffer alternative", href: "#" },
      { label: "Hootsuite alternative", href: "#" },
      { label: "Later alternative", href: "#" },
      { label: "Publer alternative", href: "#" },
      { label: "Postiz alternative", href: "#" },
      { label: "Best scheduling APIs", href: "#" },
      { label: "Claude social media manager", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        {/* Row 1 — about + social */}
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <Logo textClassName="text-[1.5rem]" />
            <p className="mt-4 text-[0.9375rem] leading-7 text-pretty text-muted-foreground">
              Post content to multiple social media platforms at the same time, all-in one place. Cross posting made easy.
            </p>
          </div>

          <div className="md:text-right">
            <h3 className="font-sans text-[0.8125rem] leading-5 font-semibold tracking-[-0.005em] text-foreground">
              Follow along
            </h3>
            <ul className="-mx-2 mt-4 flex flex-wrap items-center gap-1 md:justify-end">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    title={social.label}
                    className="flex items-center justify-center rounded-sm p-2 text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:ring-ring/50 focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <Icon icon={social.icon} className="size-[1.125rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Row 2 — legacy footer grid, exact legacy sections */}
        <nav
          aria-label="Footer"
          className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-[repeat(4,max-content)] lg:justify-between"
        >
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-sans text-[0.8125rem] leading-5 font-semibold tracking-[-0.005em] text-foreground">
                {section.title}
              </h3>
              <ul className="mt-4">
                {section.links.map((link) => (
                  <li key={link.label} className="pb-2.5 break-inside-avoid">
                    <a
                      href={link.href}
                      className="inline-block rounded-sm text-sm leading-5 text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:ring-ring/50 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <Separator className="mt-14 mb-8" />

        {/* Row 3 — legal + copyright */}
        <div className="flex flex-col gap-4 text-xs leading-5 tracking-[0.01em] text-muted-foreground md:flex-row-reverse md:items-center md:justify-between">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legal.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-block rounded-sm transition-colors duration-200 hover:text-foreground focus-visible:ring-ring/50 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <p>© {new Date().getFullYear()} Post Bridge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
