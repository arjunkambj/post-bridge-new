"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Logo from "@/components/layout/Logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Menu01Icon } from "@hugeicons/core-free-icons";

const links = [
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "Integrations", href: "#integrations" },
  { label: "FAQ", href: "#faq" },
  { label: "Tools", href: "#tools" },
  { label: "API", href: "#api" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  // Single threshold with a small dead zone so the bar can't flicker between
  // states while the page settles after a scroll.
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled((was) => (was ? y > 8 : y > 24));
  });

  return (
    <header className="pointer-events-none sticky top-0 z-50 flex h-20 w-full min-w-0 items-center px-4 sm:px-5 lg:px-6">
      <motion.div
        initial={false}
        animate={{
          maxWidth: scrolled ? "64rem" : "80rem",
          y: scrolled ? 6 : 0,
        }}
        transition={{ type: "spring", stiffness: 240, damping: 30, mass: 0.9 }}
        className={cn(
          "pointer-events-auto mx-auto grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-[1.25rem] border pr-3 pl-4 sm:pl-5",
          "shadow-none transition-[background-color,border-color] duration-300 ease-out",
          scrolled
            ? "border-border/60 bg-card/85 backdrop-blur-xl supports-[backdrop-filter]:bg-card/75"
            : "border-transparent bg-transparent",
        )}
      >
        <Logo href="#" />

        {/* Desktop nav — centred column, so the bar stays balanced in both states */}
        <nav className="hidden items-center gap-1 justify-self-center lg:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm leading-5 font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="col-start-3 flex items-center gap-2 justify-self-end">
          <Button className="rounded-full px-5 text-sm [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5">
            Log in
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              className="size-4"
              data-icon="inline-end"
            />
          </Button>
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="lg:hidden"
                  aria-label="Menu"
                >
                  <HugeiconsIcon icon={Menu01Icon} className="size-4" />
                </Button>
              }
            />
            <SheetContent
              side="right"
              className="w-[300px] gap-0 p-0"
              aria-label="Navigation menu"
            >
              <div className="flex h-16 items-center border-b px-6">
                <Logo href="#" />
                <SheetTitle className="sr-only">Navigation</SheetTitle>
              </div>
              <nav className="flex flex-col gap-1 p-6">
                {links.map((l) => (
                  <SheetClose
                    key={l.label}
                    nativeButton={false}
                    render={
                      <a
                        href={l.href}
                        className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {l.label}
                      </a>
                    }
                  />
                ))}
              </nav>
              <div className="mt-auto border-t p-6">
                <Button className="w-full rounded-full [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5">
                  Log in
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    className="size-4"
                    data-icon="inline-end"
                  />
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </motion.div>
    </header>
  );
}
