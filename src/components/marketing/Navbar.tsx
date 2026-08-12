import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ZapIcon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";

const links = [
  { label: "Features", href: "#features" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <HugeiconsIcon icon={ZapIcon} className="size-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight">
            Post Bridge
          </span>
          <Badge variant="secondary" className="hidden sm:inline-flex">
            Beta
          </Badge>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Sign in
          </Button>
          <Button size="sm" className="rounded-full">
            Start free
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              className="size-4"
              data-icon="inline-end"
            />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="md:hidden"
            aria-label="Menu"
          >
            <HugeiconsIcon icon={Menu01Icon} className="size-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
