import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Reveal from "@/components/motion/Reveal";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

const testimonials = [
  {
    name: "Sami Hindi",
    handle: "@DevBySami",
    text: "post bridge makes me 100x more productive",
    highlight: "100x more productive",
    initials: "SH",
  },
  {
    name: "Ollie Warren",
    handle: "@ollie_warren99",
    text: "My first ever 1M view video. This has been a monumental boost for my app ScoutR.",
    highlight: "1M view video",
    initials: "OW",
  },
  {
    name: "Moudjahid Moussa",
    handle: "@moudjaonline",
    text: "I got 2.6 Million views in 6 weeks. I have NEVER GOTTEN 10K VIEWS BEFORE THIS. We used post bridge to manage postings - posted 4 videos on every platform daily and did it EVERYDAY!",
    highlight: "2.6 Million views in 6 weeks",
    initials: "MM",
  },
  {
    name: "Ernesto Lopez",
    handle: "@ErnestoSOFTWARE",
    text: "Our channel was fully automated with post bridge and thanks to them we hit 100k on YouTube",
    highlight: "hit 100k on YouTube",
    initials: "EL",
  },
  {
    name: "David",
    handle: "@ninthdensity",
    text: "Finally, social media posting tool for the rest of us. Thanks Jack!",
    highlight: "for the rest of us",
    initials: "DA",
  },
  {
    name: "Julian",
    handle: "@BuiltByJulian",
    text: "post bridge is amazing, makes my life so much easier!",
    highlight: "so much easier",
    initials: "JU",
  },
  {
    name: "Nil Ni",
    handle: "@nilni",
    text: "Thank u for making this!!!! All current products with similar pricing are too expensive which priced out small entrepreneurs. Thank u for making such a great product!",
    highlight: "too expensive",
    initials: "NN",
  },
  {
    name: "Andrei Bogdan",
    handle: "@TheAndreiBogdan",
    text: "Amazing tool at an amazing price 🔥🔥",
    highlight: "amazing price",
    initials: "AB",
  },
  {
    name: "Noah Solomon",
    handle: "@noah_solomon1",
    text: "Literally no easier way to interface would multi-account posting. and for 10x cheaper. every creator should be using this",
    highlight: "10x cheaper",
    initials: "NS",
  },
  {
    name: "Fabian",
    handle: "@fabianbuilds",
    text: "Honestly postbridge has been such a life hack. Saves me at least 1h a day",
    highlight: "Saves me at least 1h a day",
    initials: "FA",
  },
  {
    name: "Rahul Kahani",
    handle: "@rahulkahani",
    text: "The UI is clean and easy to navigate. Easy as adding an event on a calendar. Similar apps I've found have a slightly higher learning curve when all you want to do is just schedule your damn content.",
    highlight: "clean and easy to navigate",
    initials: "RK",
  },
  {
    name: "Fer",
    handle: "@fer_chvs",
    text: "Post bridge is the best investment i've made in months. It's simple and works, exactly what i was searching to handle multiple channels.",
    highlight: "best investment",
    initials: "FE",
  },
  {
    name: "Yorgo Hoebeke",
    handle: "@yorgohoebeke",
    text: "Best price/quality of all platforms of this kind by far",
    highlight: "Best price/quality",
    initials: "YH",
  },
  {
    name: "Soto Montero",
    handle: "@thesotomontero",
    text: "Time is money, and using post bridge daily has been saving me both for the last two weeks 👌",
    highlight: "saving me both",
    initials: "SM",
  },
  {
    name: "Dominick",
    handle: "@dominickbdiaz",
    text: "I wanted to say thank you for creating post-bridge. Your content studio has saved me WEEKS of time in literally less than a couple hours. This software is goated brotha.",
    highlight: "saved me WEEKS of time",
    initials: "DO",
  },
  {
    name: "Paulius",
    handle: "@0xPaulius",
    text: "$9/month should not be legal for this level of app",
    highlight: "$9/month",
    initials: "PA",
  },
  {
    name: "Cyril",
    handle: "@SlamingDev",
    text: "Creating videos directly on Post-Bridge and scheduling it right away is a cheat code",
    highlight: "cheat code",
    initials: "CY",
  },
  {
    name: "Ryan Vogel",
    handle: "@ryandavogel",
    text: "I hate how every social media has a different scheduling and post management provider, thankfully post bridge solves that and I love the experience so far, it just works.",
    highlight: "it just works",
    initials: "RV",
  },
  {
    name: "Patty",
    handle: "@pattybuilds",
    text: "has slowly been bringing in customers tho and I appreciate you so much for that 🙏 + saves me soooo much time can spend days just building new shit cause all the marketing on autopilot. Love it",
    highlight: "marketing on autopilot",
    initials: "PA",
  },
  {
    name: "Santy Gegenschatz",
    handle: "@santygegen",
    text: "We use post bridge to keep doing our socials. Thank you so much @jackfriks (maker of post bridge) for helping us grow our startup. We gained more users 🔥",
    highlight: "gained more users",
    initials: "SG",
  },
  {
    name: "Allen",
    handle: "@alnwdnhlm",
    text: "super impressed by the UX. I went from 0 experience on the site to a scheduled post in less than 5 mins. very smooth.",
    highlight: "less than 5 mins",
    initials: "AL",
  },
  {
    name: "Max Blade",
    handle: "@_MaxBlade",
    text: "First posts made on YT and TT with post bridge. So happy I finally took the first step to prioritizing marketing daily. Jack built an amazing app here.",
    highlight: "amazing app",
    initials: "MB",
  },
];

// Twiffer-style marker in light primary (wraps across lines like a marker)
function Mark({ children }: { children: React.ReactNode }) {
  return (
    <mark
      className="rounded-[0.28em] bg-primary/14 px-[0.24em] py-[0.05em] leading-[1.45] font-medium text-foreground decoration-clone dark:bg-primary/22 dark:text-foreground"
      style={{ boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}
    >
      {children}
    </mark>
  );
}

function Quote({
  text,
  highlight,
}: {
  text: string;
  highlight?: string;
}) {
  if (!highlight || !text.includes(highlight)) {
    return <>&ldquo;{text}&rdquo;</>;
  }
  const idx = text.indexOf(highlight);
  const before = text.slice(0, idx);
  const after = text.slice(idx + highlight.length);
  return (
    <>
      &ldquo;{before}
      <Mark>{highlight}</Mark>
      {after}&rdquo;
    </>
  );
}

export default function Testimonials() {
  return (
    <Section id="reviews">
      <SectionHeader
        eyebrow="Testimonials"
        title="Loved by 1,405 users."
        titleMuted="Here's what they say."
      />

      <div className="mt-16 grid items-start gap-3 md:mt-20 md:grid-cols-2 md:gap-4 lg:mt-24 lg:grid-cols-3">
        {testimonials.map((t, idx) => (
          <Reveal
            key={`${t.name}-${t.handle}`}
            delay={(idx % 3) * 0.06}
            y={14}
          >
            <div className="flex flex-col rounded-card border-0 bg-secondary p-5 dark:bg-secondary">
              {/* Tighter measure — no flex-1 blank, compact like ref screenshot */}
              <p className="text-[0.9375rem] leading-[1.65] tracking-[-0.01em] text-foreground">
                <Quote text={t.text} highlight={t.highlight} />
              </p>

              <div className="mt-5 flex items-center gap-2.5">
                <Avatar
                  size="sm"
                  className="size-7 border border-black/[0.06] dark:border-white/10"
                >
                  <AvatarFallback className="bg-card text-[10px] font-medium tracking-wide text-foreground">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-[0.8125rem] leading-none font-medium tracking-[-0.01em] text-foreground">
                    {t.name}
                  </p>
                  <p className="mt-1.5 truncate text-xs leading-none text-muted-foreground">
                    {t.handle}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
