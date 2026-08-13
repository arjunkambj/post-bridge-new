import Reveal from "@/components/motion/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { BODY, GRID_GAP, HEADER_GAP } from "./rhythm";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

const faqs = [
  {
    q: "Why switch from Buffer or Hootsuite?",
    a: "Same core features, 1/10th the price, actually simple to use. Tools like Buffer and Hootsuite charge $75-$200/month for features most people never use. Post bridge focuses on what matters: posting to all your platforms quickly and reliably. No bloated dashboards, no enterprise features you don't need. Just connect your accounts, create your post, and publish everywhere in 30 seconds. Plus you get human support from jack (the founder) instead of waiting days for ticket responses.",
  },
  {
    q: "What social platforms do you support?",
    a: "Currently we support Twitter/X, Instagram, LinkedIn, Facebook, TikTok, YouTube, Bluesky, Threads, Pinterest, Google Business for scheduled posting and instant posting. To see all platforms we offer and that are coming soon click the link at #platforms. If you have a request please email us.",
  },
  {
    q: "How many social accounts can I connect?",
    a: "Depends on your plan, see the pricing section for more details. Creator 15, Growth 50, Pro unlimited. You will not find a more fair price anywhere else.",
  },
  {
    q: "Can I connect 2 accounts to the same platform?",
    a: "Yes. Example: Starter plan can connect 5 total accounts, all of them can be tiktok accounts, or 3 of them could be tiktok and 2 instagram accounts for their cap of 5.",
  },
  {
    q: "How many posts can I make and schedule per month?",
    a: "Unlimited for paying users. 5 for free users. 1 post to 4 platforms = 4 posts total.",
  },
  {
    q: "What types of content can I post?",
    a: "You can create and schedule various types of posts including: videos, images, text posts, carousels (multiple images), and reels. This gives you the flexibility to share all types of content across your social media platforms.",
  },
  {
    q: "Will my posts get less reach using this app?",
    a: "No, you will have the same reach as if you posted manually. We understand you may be wary that the algorithm favors manual posting, we were too! However, under our own testing we have found no difference in reach between manual posting and posting from post bridge. Also checkout our blog post to make sure you are using a warm account with best practices for getting your content to go viral.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, there's no lock-in and you can cancel your subscription at anytime of the month. When cancelling it will cancel at the end of your current billing period; you can still use the pro features until the end of your billing period.",
  },
  {
    q: "Can I get a refund?",
    a: "Yes! You can request a refund within 7 days of being charged. Just reach out by email in this time frame: support@post-bridge.com.",
  },
  {
    q: "Do I need to share my social media passwords with you?",
    a: "No, we never ask for or store your passwords directly. We use official authentication methods provided by each social platform, which means you log in securely through their official login pages. This is the same secure method used by all legitimate social media management tools.",
  },
];

export default function FAQ() {
  return (
    <Section id="faq">
      <SectionHeader
        align="left"
        eyebrow="FAQ"
        title="You have questions."
        titleMuted="We have answers."
      />

      {/* Two columns of standalone cards; items-start keeps a card from
          stretching when its neighbour is open. */}
      <Reveal className={HEADER_GAP}>
        <Accordion
          className={cn(
            GRID_GAP,
            "grid overflow-visible rounded-none border-0 md:grid-cols-2 md:items-start",
          )}
        >
          {faqs.map((item) => (
            <AccordionItem
              key={item.q}
              value={item.q}
              className="rounded-card border-0 bg-secondary shadow-none ring-0 outline-none transition-colors not-last:border-0 data-open:bg-secondary"
            >
              {/* Trigger padding is the page's card padding; the panel adds its
                  own px-4, so px-2 here lands the answer on the same left edge. */}
              <AccordionTrigger
                indicator="plus"
                className="cursor-pointer items-start p-6 text-left text-[0.9375rem] leading-6 font-medium text-foreground hover:no-underline [&_svg]:mt-[1px]"
              >
                {item.q}
              </AccordionTrigger>
              <AccordionContent
                className={`max-w-[62ch] px-2 pb-6 text-muted-foreground ${BODY}`}
              >
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
