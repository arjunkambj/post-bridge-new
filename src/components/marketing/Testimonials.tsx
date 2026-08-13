import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Reveal from "@/components/motion/Reveal";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import { cn } from "@/lib/utils";

type Source = "x" | "producthunt";

const testimonials: Array<{
  name: string;
  handle: string;
  text: string;
  highlight: string;
  initials: string;
  source: Source;
}> = [
  { name: "Sami Hindi", handle: "@DevBySami", text: "post bridge makes me 100x more productive", highlight: "100x more productive", initials: "SH", source: "x" },
  { name: "Ollie Warren", handle: "@ollie_warren99", text: "My first ever 1M view video. This has been a monumental boost for my app ScoutR.", highlight: "1M view video", initials: "OW", source: "x" },
  { name: "Moudjahid Moussa", handle: "@moudjaonline", text: "I got 2.6 Million views in 6 weeks. I have NEVER GOTTEN 10K VIEWS BEFORE THIS. We used post bridge to manage postings - posted 4 videos on every platform daily and did it EVERYDAY!", highlight: "2.6 Million views in 6 weeks", initials: "MM", source: "x" },
  { name: "Ernesto Lopez", handle: "@ErnestoSOFTWARE", text: "Our channel was fully automated with post bridge and thanks to them we hit 100k on YouTube", highlight: "hit 100k on YouTube", initials: "EL", source: "x" },
  { name: "David", handle: "@ninthdensity", text: "Finally, social media posting tool for the rest of us. Thanks Jack!", highlight: "for the rest of us", initials: "DA", source: "producthunt" },
  { name: "Julian", handle: "@BuiltByJulian", text: "post bridge is amazing, makes my life so much easier!", highlight: "so much easier", initials: "JU", source: "x" },
  { name: "Nil Ni", handle: "@nilni", text: "Thank u for making this!!!! All current products with similar pricing are too expensive which priced out small entrepreneurs. Thank u for making such a great product!", highlight: "too expensive", initials: "NN", source: "producthunt" },
  { name: "Andrei Bogdan", handle: "@TheAndreiBogdan", text: "Amazing tool at an amazing price 🔥🔥", highlight: "amazing price", initials: "AB", source: "x" },
  { name: "Noah Solomon", handle: "@noah_solomon1", text: "Literally no easier way to interface would multi-account posting. and for 10x cheaper. every creator should be using this", highlight: "10x cheaper", initials: "NS", source: "x" },
  { name: "Fabian", handle: "@fabianbuilds", text: "Honestly postbridge has been such a life hack. Saves me at least 1h a day", highlight: "Saves me at least 1h a day", initials: "FA", source: "x" },
  { name: "Rahul Kahani", handle: "@rahulkahani", text: "The UI is clean and easy to navigate. Easy as adding an event on a calendar. Similar apps I've found have a slightly higher learning curve when all you want to do is just schedule your damn content.", highlight: "clean and easy to navigate", initials: "RK", source: "producthunt" },
  { name: "Fer", handle: "@fer_chvs", text: "Post bridge is the best investment i've made in months. It's simple and works, exactly what i was searching to handle multiple channels.", highlight: "best investment", initials: "FE", source: "x" },
  { name: "Yorgo Hoebeke", handle: "@yorgohoebeke", text: "Best price/quality of all platforms of this kind by far", highlight: "Best price/quality", initials: "YH", source: "producthunt" },
  { name: "Soto Montero", handle: "@thesotomontero", text: "Time is money, and using post bridge daily has been saving me both for the last two weeks 👌", highlight: "saving me both", initials: "SM", source: "x" },
  { name: "Dominick", handle: "@dominickbdiaz", text: "I wanted to say thank you for creating post-bridge. Your content studio has saved me WEEKS of time in literally less than a couple hours. This software is goated brotha.", highlight: "saved me WEEKS of time", initials: "DO", source: "x" },
  { name: "Paulius", handle: "@0xPaulius", text: "$9/month should not be legal for this level of app", highlight: "$9/month", initials: "PA", source: "x" },
  { name: "Cyril", handle: "@SlamingDev", text: "Creating videos directly on Post-Bridge and scheduling it right away is a cheat code", highlight: "cheat code", initials: "CY", source: "x" },
  { name: "Ryan Vogel", handle: "@ryandavogel", text: "I hate how every social media has a different scheduling and post management provider, thankfully post bridge solves that and I love the experience so far, it just works.", highlight: "it just works", initials: "RV", source: "producthunt" },
  { name: "Patty", handle: "@pattybuilds", text: "has slowly been bringing in customers tho and I appreciate you so much for that 🙏 + saves me soooo much time can spend days just building new shit cause all the marketing on autopilot. Love it", highlight: "marketing on autopilot", initials: "PA", source: "x" },
  { name: "Santy Gegenschatz", handle: "@santygegen", text: "We use post bridge to keep doing our socials. Thank you so much @jackfriks (maker of post bridge) for helping us grow our startup. We gained more users 🔥", highlight: "gained more users", initials: "SG", source: "x" },
  { name: "Allen", handle: "@alnwdnhlm", text: "super impressed by the UX. I went from 0 experience on the site to a scheduled post in less than 5 mins. very smooth.", highlight: "less than 5 mins", initials: "AL", source: "producthunt" },
  { name: "Max Blade", handle: "@_MaxBlade", text: "First posts made on YT and TT with post bridge. So happy I finally took the first step to prioritizing marketing daily. Jack built an amazing app here.", highlight: "amazing app", initials: "MB", source: "x" },
];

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

function SourceBadge({ source, size = "sm" }: { source: Source; size?: "sm" | "md" }) {
  const iconClass = size === "md" ? "size-[18px]" : "size-[18px]";
  // Footer icons are intentionally large — requested bigger X + PH
  return (
    <span
      className={
        size === "md"
          ? "inline-flex shrink-0 items-center gap-1.5 text-muted-foreground"
          : "inline-flex shrink-0 items-center gap-1.5 text-muted-foreground"
      }
      aria-label={source === "producthunt" ? "Product Hunt" : "X (Twitter)"}
      title={source === "producthunt" ? "Product Hunt" : "X"}
    >
      {source === "producthunt" ? (
        <span className="inline-flex items-center justify-center rounded-full bg-[#DA552F] text-white" style={{ width: 18, height: 18 }}>
          <span className="text-[10px] font-bold leading-none">P</span>
        </span>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden className={iconClass}>
          <path d="M18.9 3H21.8L14.3 11.5L23 21H16.9L12.2 14.9L6.8 21H3.9L12 11.9L3.7 3H9.9L14.1 8.6L18.9 3ZM17.9 19.2H19.5L8.9 4.7H7.1L17.9 19.2Z" />
        </svg>
      )}
    </span>
  );
}

function Quote({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>&ldquo;{text}&rdquo;</>;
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

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div className="flex break-inside-avoid flex-col rounded-card border-0 bg-secondary p-6 dark:bg-secondary">
      <span aria-hidden className="select-none font-heading text-[42px] font-bold leading-none tracking-[-0.04em] text-primary">
        “
      </span>

      <p className="mt-3 text-[15px] leading-[1.7] tracking-[-0.015em] text-foreground">
        <Quote text={t.text} highlight={t.highlight} />
      </p>

      {/* Divider — same stroke as the reference, uses existing foreground opacity, no new color */}
      <div className="mt-4 border-t border-foreground/[0.07] dark:border-white/[0.06]" />

      <div className="flex items-center gap-3 pt-4">
        <Avatar size="sm" className="size-12 shrink-0 border border-black/[0.06] shadow-sm dark:border-white/10">
          <AvatarFallback className="bg-card text-xs font-semibold tracking-wide text-foreground ring-1 ring-black/[0.06] dark:ring-white/10">
            {t.initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[13.5px] leading-none font-medium tracking-[-0.01em] text-foreground">{t.name}</p>
            <SourceBadge source={t.source} size="md" />
          </div>
          <p className="mt-0.5 truncate text-xs leading-none text-muted-foreground">{t.handle}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  // Split into 3 columns so the middle column can be offset lower — matches the Corebit/Flare/Northstar stagger
  const cols: Array<typeof testimonials> = [[], [], []];
  testimonials.forEach((t, i) => {
    cols[i % 3].push(t);
  });

  return (
    <Section id="reviews" className="relative">
      <SectionHeader eyebrow="Testimonials" title="Loved by 1,405 users." titleMuted="Here's what they say." />

      {/* Mobile / tablet: keep masonry columns for tight packing */}
      <div className="mt-10 columns-1 gap-3 space-y-3 md:mt-12 md:columns-2 md:gap-4 md:space-y-4 lg:hidden">
        {testimonials.map((t, idx) => (
          <Reveal key={`${t.name}-${t.handle}`} delay={(idx % 3) * 0.06} y={14} className="break-inside-avoid">
            <Card t={t} />
          </Reveal>
        ))}
      </div>

      {/* Desktop: 3-column grid with middle column offset lower — space/UX only, no color change */}
      <div className="mt-10 hidden gap-4 lg:mt-12 lg:grid lg:grid-cols-3 lg:items-start">
        {cols.map((col, colIdx) => (
          <div key={colIdx} className={cn("flex flex-col gap-4", colIdx === 1 && "lg:mt-8")}>
            {col.map((t, idx) => (
              <Reveal key={`${t.name}-${t.handle}`} delay={(idx % 3) * 0.06} y={14}>
                <Card t={t} />
              </Reveal>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom fade — last cards gently fade into page bg, like the Meyoo reference */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent via-background/70 to-background"
      />
    </Section>
  );
}
