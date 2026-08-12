import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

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
    q: "What is a social account?",
    a: "Social accounts are accounts of supported social media platforms. For example: Connecting your instagram account = connecting 1 social account.",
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
  {
    q: "I have another question",
    a: "Cool, contact us by email: support@post-bridge.com 👋",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="border-b bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto max-w-2xl">
          <div className="text-center">
            <Badge variant="secondary" className="rounded-full">FAQ</Badge>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">Frequently asked questions</h2>
            <p className="mt-2 text-sm text-muted-foreground">FAQ — Frequently Asked Questions</p>
          </div>

          <Accordion className="mt-8">
            {faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="text-left text-sm">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
