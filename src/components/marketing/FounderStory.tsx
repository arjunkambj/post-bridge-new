import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

export default function FounderStory() {
  return (
    <section id="founder-story" className="border-b bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-[320px_1fr] md:gap-12 items-start">
          <Card className="overflow-hidden bg-muted/40 p-3">
            <CardContent className="p-0">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border bg-muted flex items-center justify-center">
                <Avatar className="size-24">
                  <AvatarFallback className="text-xl">JK</AvatarFallback>
                </Avatar>
              </div>
              <div className="p-4 text-center">
                <p className="text-sm font-semibold">Jack — Founder of post bridge</p>
                <p className="text-xs text-muted-foreground">Built this for himself, now for 1,405 users</p>
                <Badge variant="secondary" className="mt-3 rounded-full">
                  Human support
                </Badge>
              </div>
            </CardContent>
          </Card>

          <div>
            <Badge variant="secondary" className="rounded-full">
              Heyo! it&apos;s jack
            </Badge>
            <p className="mt-2 text-xs text-muted-foreground">(the guy who made post bridge)</p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
              I was spending over 1 hour every single day posting the same content
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                going from one app to another, then switching accounts multiple times, switching back and forth… it
                sucked.
              </p>
              <p>
                and what also sucked was the existing tools that i needed… they were way too expensive
                ($150-$300/month) for my needs and way too damn complex.
              </p>
              <p>
                i needed something lightweight and simple, something affordable.
              </p>
              <p className="font-medium text-foreground">
                i searched far and wide but couldn&apos;t find what i needed, so i built it myself. and thats how i
                made post bridge
              </p>
              <p>
                turns out thousands of others, like you, are just like me! so i made it into a business
              </p>
              <p>
                since then i&apos;ve used post bridge daily to grow my own mobile app (now at 100k+ downloads) and to
                generate 100M+ views just on my accounts alone
              </p>
              <p>
                all while spending less time than ever managing my socials, using post bridge.
              </p>
              <p className="font-medium text-foreground">
                and there are 1000+ founders using it to save hours every week too
              </p>
              <p>if you want to join them and save an hour this week you can try it for FREE, just click the button below</p>
            </div>
            <Button className="mt-8 rounded-full" size="lg">
              Try it for free
              <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
