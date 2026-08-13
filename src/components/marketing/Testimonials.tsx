import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Reveal from "@/components/motion/Reveal";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import { BODY, CARD_PADDING, GRID_GAP, HEADER_GAP } from "./rhythm";
import { cn } from "@/lib/utils";

type Source = "x" | "producthunt";

type Media =
  | { kind: "image"; src: string; width: number; height: number; alt: string }
  | {
      kind: "video";
      src: string;
      poster: string;
      width: number;
      height: number;
      alt: string;
    };

type Testimonial = {
  name: string;
  handle: string;
  text: string;
  highlight: string;
  initials: string;
  avatar: string;
  source: Source;
  url: string;
  media?: Media;
};

const testimonials: Testimonial[] = [
  {
    name: "Sami Hindi",
    handle: "@DevBySami",
    text: "post bridge makes me 100x more productive",
    highlight: "100x more productive",
    initials: "SH",
    avatar: "/testimonials/sami.webp",
    source: "x",
    url: "https://x.com/DevBySami/status/1957117836968493521",
    media: {
      kind: "video",
      src: "/testimonials/media/sami-testimonial.mp4",
      poster: "/testimonials/media/sami-poster.jpg",
      width: 720,
      height: 1280,
      alt: "Sami Hindi talking about post bridge",
    },
  },
  {
    name: "Ollie Warren",
    handle: "@ollie_warren99",
    text: "My first ever 1M view video. This has been a monumental boost for my app ScoutR.",
    highlight: "1M view video",
    initials: "OW",
    avatar: "/testimonials/ollie.webp",
    source: "x",
    url: "https://x.com/ollie_warren99/status/1864567347748491733",
    media: {
      kind: "image",
      src: "/testimonials/media/ollie-1m.webp",
      width: 392,
      height: 528,
      alt: "Instagram achievement screen showing 1M views on a reel",
    },
  },
  {
    name: "Moudjahid Moussa",
    handle: "@moudjaonline",
    text: "I got 2.6 Million views in 6 weeks. I have NEVER GOTTEN 10K VIEWS BEFORE THIS. We used post bridge to manage postings - posted 4 videos on every platform daily and did it EVERYDAY!",
    highlight: "2.6 Million views in 6 weeks",
    initials: "MM",
    avatar: "/testimonials/moudja.webp",
    source: "x",
    url: "https://x.com/moudjaonline/status/1956352080215744733",
    media: {
      kind: "image",
      src: "/testimonials/media/moudja-views.webp",
      width: 760,
      height: 570,
      alt: "Analytics screenshot showing 2.6 million views in six weeks",
    },
  },
  {
    name: "Ernesto Lopez",
    handle: "@ErnestoSOFTWARE",
    text: "Our channel was fully automated with post bridge and thanks to them we hit 100k on YouTube",
    highlight: "hit 100k on YouTube",
    initials: "EL",
    avatar: "/testimonials/ernesto.webp",
    source: "x",
    url: "https://x.com/ErnestoSOFTWARE/status/2061534929951805893",
    media: {
      kind: "image",
      src: "/testimonials/media/ernesto-100k.webp",
      width: 675,
      height: 1200,
      alt: "YouTube Silver Play Button award for passing 100,000 subscribers",
    },
  },
  {
    name: "David",
    handle: "@ninthdensity",
    text: "Finally, social media posting tool for the rest of us. Thanks Jack!",
    highlight: "for the rest of us",
    initials: "DA",
    avatar: "/testimonials/david.webp",
    source: "x",
    url: "https://x.com/ninthdensity/status/1856817175295922573",
  },
  {
    name: "Julian",
    handle: "@BuiltByJulian",
    text: "post bridge is amazing, makes my life so much easier!",
    highlight: "so much easier",
    initials: "JU",
    avatar: "/testimonials/julian.webp",
    source: "x",
    url: "https://x.com/BuiltByJulian",
  },
  {
    name: "Nil Ni",
    handle: "@nilni",
    text: "Thank u for making this!!!! All current products with similar pricing are too expensive which priced out small entrepreneurs. Thank u for making such a great product!",
    highlight: "too expensive",
    initials: "NN",
    avatar: "/testimonials/nil.webp",
    source: "producthunt",
    url: "https://www.producthunt.com/products/post-bridge?comment=4028700#post-bridge",
  },
  {
    name: "Andrei Bogdan",
    handle: "@TheAndreiBogdan",
    text: "Amazing tool at an amazing price 🔥🔥",
    highlight: "amazing price",
    initials: "AB",
    avatar: "/testimonials/andrei.webp",
    source: "x",
    url: "https://x.com/TheAndreiBogdan",
  },
  {
    name: "Noah Solomon",
    handle: "@noah_solomon1",
    text: "Literally no easier way to interface would multi-account posting. and for 10x cheaper. every creator should be using this",
    highlight: "10x cheaper",
    initials: "NS",
    avatar: "/testimonials/noah.webp",
    source: "producthunt",
    url: "https://www.producthunt.com/products/post-bridge/reviews",
  },
  {
    name: "Fabian",
    handle: "@fabianbuilds",
    text: "Honestly postbridge has been such a life hack. Saves me at least 1h a day",
    highlight: "Saves me at least 1h a day",
    initials: "FA",
    avatar: "/testimonials/fabian.webp",
    source: "x",
    url: "https://x.com/fabianbuilds/status/1932795886658019572",
  },
  {
    name: "Rahul Kahani",
    handle: "@rahulkahani",
    text: "The UI is clean and easy to navigate. Easy as adding an event on a calendar. Similar apps I've found have a slightly higher learning curve when all you want to do is just schedule your damn content.",
    highlight: "clean and easy to navigate",
    initials: "RK",
    avatar: "/testimonials/rahul.webp",
    source: "producthunt",
    url: "https://www.producthunt.com/products/post-bridge?comment=4028583#post-bridge",
  },
  {
    name: "Fer",
    handle: "@fer_chvs",
    text: "Post bridge is the best investment i've made in months. It's simple and works, exactly what i was searching to handle multiple channels.",
    highlight: "best investment",
    initials: "FE",
    avatar: "/testimonials/fer.webp",
    source: "x",
    url: "https://x.com/fer_chvs/status/1851987537062986203",
  },
  {
    name: "Yorgo Hoebeke",
    handle: "@yorgohoebeke",
    text: "Best price/quality of all platforms of this kind by far",
    highlight: "Best price/quality",
    initials: "YH",
    avatar: "/testimonials/yorgo.webp",
    source: "x",
    url: "https://x.com/yorgohoebeke/status/1856770400803225686",
  },
  {
    name: "Soto Montero",
    handle: "@thesotomontero",
    text: "Time is money, and using post bridge daily has been saving me both for the last two weeks 👌",
    highlight: "saving me both",
    initials: "SM",
    avatar: "/testimonials/soto.webp",
    source: "x",
    url: "https://x.com/thesotomontero/status/1856864768188969287",
  },
  {
    name: "Dominick",
    handle: "@dominickbdiaz",
    text: "I wanted to say thank you for creating post-bridge. Your content studio has saved me WEEKS of time in literally less than a couple hours. This software is goated brotha.",
    highlight: "saved me WEEKS of time",
    initials: "DO",
    avatar: "/testimonials/dominick.webp",
    source: "x",
    url: "https://x.com/dominickbdiaz",
  },
  {
    name: "Paulius",
    handle: "@0xPaulius",
    text: "$9/month should not be legal for this level of app",
    highlight: "$9/month",
    initials: "PA",
    avatar: "/testimonials/paulius.webp",
    source: "x",
    url: "https://x.com/0xPaulius/status/1856860177841983953",
  },
  {
    name: "Cyril",
    handle: "@SlamingDev",
    text: "Creating videos directly on Post-Bridge and scheduling it right away is a cheat code",
    highlight: "cheat code",
    initials: "CY",
    avatar: "/testimonials/cyril.webp",
    source: "x",
    url: "https://x.com/slamingdev/status/1863651830489554978",
  },
  {
    name: "Ryan Vogel",
    handle: "@ryandavogel",
    text: "I hate how every social media has a different scheduling and post management provider, thankfully post bridge solves that and I love the experience so far, it just works.",
    highlight: "it just works",
    initials: "RV",
    avatar: "/testimonials/ryan.webp",
    source: "x",
    url: "https://x.com/ryandavogel/status/1856870315793539201",
  },
  {
    name: "Patty",
    handle: "@pattybuilds",
    text: "The content studio has slowly been bringing in customers tho and I appreciate you so much for that 🙏 + saves me soooo much time can spend days just building new shit cause all the marketing on autopilot. Love it",
    highlight: "marketing on autopilot",
    initials: "PA",
    avatar: "/testimonials/patty.webp",
    source: "x",
    url: "https://x.com/pattybuilds",
    media: {
      kind: "image",
      src: "/testimonials/media/patty-studio.webp",
      width: 682,
      height: 565,
      alt: "post bridge dashboard screenshot shared by Patty",
    },
  },
  {
    name: "Santy Gegenschatz",
    handle: "@santygegen",
    text: "We use post bridge to keep doing our socials. Thank you so much @jackfriks (maker of post bridge) for helping us grow our startup. We gained more users 🔥",
    highlight: "gained more users",
    initials: "SG",
    avatar: "/testimonials/santy.webp",
    source: "x",
    url: "https://x.com/santygegen/status/1888755154733662410",
  },
  {
    name: "Allen",
    handle: "@alnwdnhlm",
    text: "super impressed by the UX. I went from 0 experience on the site to a scheduled post in less than 5 mins. very smooth.",
    highlight: "less than 5 mins",
    initials: "AL",
    avatar: "/testimonials/allen.webp",
    source: "x",
    url: "https://x.com/alnwdnhlm/status/1926907035011969334",
  },
  {
    name: "Max Blade",
    handle: "@_MaxBlade",
    text: "First posts made on YT and TT with post bridge. So happy I finally took the first step to prioritizing marketing daily. Jack built an amazing app here.",
    highlight: "amazing app",
    initials: "MB",
    avatar: "/testimonials/maxblade.webp",
    source: "x",
    url: "https://x.com/_MaxBlade/status/1870538781046235264",
  },
];

const sourceLabel: Record<Source, string> = {
  x: "X",
  producthunt: "Product Hunt",
};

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

function SourceIcon({
  source,
  className,
}: {
  source: Source;
  className?: string;
}) {
  if (source === "producthunt") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
        className={cn("text-[#DA552F]", className)}
      >
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0Zm1.6 14.4h-3.4V18H7.8V6h5.8a4.2 4.2 0 1 1 0 8.4Zm0-6H10.2V12h3.4a1.8 1.8 0 0 0 0-3.6Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M18.9 3H21.8L14.3 11.5L23 21H16.9L12.2 14.9L6.8 21H3.9L12 11.9L3.7 3H9.9L14.1 8.6L18.9 3ZM17.9 19.2H19.5L8.9 4.7H7.1L17.9 19.2Z" />
    </svg>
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

/**
 * Sits flush at the top of the card — no frame, no inset. Kept at the media's
 * own ratio so nothing is cropped: these are proof shots, and a crop would eat
 * the numbers that make them proof.
 */
function MediaFrame({ media }: { media: Media }) {
  return (
    <div
      className="relative w-full"
      style={{ aspectRatio: media.width / media.height }}
    >
      {media.kind === "video" ? (
        <video
          className="absolute inset-0 size-full object-cover"
          poster={media.poster}
          preload="none"
          controls
          playsInline
          aria-label={media.alt}
        >
          <source src={media.src} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1024px) 44vw, 380px"
          className="object-cover"
        />
      )}
    </div>
  );
}

function Author({ t }: { t: Testimonial }) {
  return (
    <a
      href={t.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Read ${t.name}'s post on ${sourceLabel[t.source]}`}
      className="group/author -mx-2 -mb-1 flex items-center gap-3 rounded-[12px] px-2 py-2 transition-colors hover:bg-foreground/[0.045] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:hover:bg-white/[0.05]"
    >
      <span className="relative shrink-0">
        <Avatar className="size-11 after:border-black/[0.08] dark:after:border-white/10">
          <AvatarImage src={t.avatar} alt="" width={128} height={128} />
          <AvatarFallback className="bg-card text-xs font-semibold tracking-wide text-foreground">
            {t.initials}
          </AvatarFallback>
        </Avatar>

        {/* Platform badge sits on the avatar so "who" and "where" read as one unit */}
        <span
          className="absolute -right-1 -bottom-1 grid size-[21px] place-items-center rounded-full bg-background shadow-[0_1px_2px_rgba(0,0,0,0.12)] ring-2 ring-secondary"
          title={sourceLabel[t.source]}
        >
          <SourceIcon source={t.source} className="size-[11px]" />
        </span>
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm leading-5 font-semibold text-foreground">
          {t.name}
        </span>
        <span className="mt-0.5 block truncate text-xs leading-4 text-muted-foreground">
          {t.handle}
        </span>
      </span>
    </a>
  );
}

function Card({ t }: { t: Testimonial }) {
  return (
    <div className="flex break-inside-avoid flex-col overflow-hidden rounded-card border-0 bg-secondary dark:bg-secondary">
      {/* Media leads the card, flush to its edges — the screenshot is the hook, the quote explains it */}
      {t.media ? <MediaFrame media={t.media} /> : null}

      <div className={cn("flex flex-1 flex-col", CARD_PADDING)}>
        <span
          aria-hidden
          className="select-none font-heading text-[42px] font-bold leading-none tracking-[-0.04em] text-primary"
        >
          “
        </span>

        <p className={`mt-3 text-foreground ${BODY}`}>
          <Quote text={t.text} highlight={t.highlight} />
        </p>

        {/* Divider — same stroke as the reference, uses existing foreground opacity, no new color */}
        <div className="mt-4 border-t border-foreground/[0.07] dark:border-white/[0.06]" />

        <div className="pt-3">
          <Author t={t} />
        </div>
      </div>
    </div>
  );
}

// Measured at the lg breakpoint: ~390px card, ~44 characters per line of quote.
const CARD_WIDTH = 390;
const CHARS_PER_LINE = 44;
const LINE_HEIGHT = 28; // 0.9375rem/leading-7, the page's body copy step
const CARD_CHROME = 190; // padding, quote glyph, divider, author row

/** Rough rendered height, only ever compared against other cards. */
function estimateHeight(t: Testimonial) {
  const lines = Math.ceil(t.text.length / CHARS_PER_LINE);
  const media = t.media ? CARD_WIDTH / (t.media.width / t.media.height) : 0;
  return CARD_CHROME + lines * LINE_HEIGHT + media;
}

export default function Testimonials() {
  // Split into 3 columns so the middle column can be offset lower — matches the Corebit/Flare/Northstar stagger.
  // Round-robin would drop every media card into the same column (they sit 3 apart), so pack the
  // shortest column instead and the three columns end up roughly level.
  const cols: Array<typeof testimonials> = [[], [], []];
  const heights = [0, 32, 0]; // col 1 starts lower because of the stagger offset
  testimonials.forEach((t) => {
    const target = heights.indexOf(Math.min(...heights));
    cols[target].push(t);
    heights[target] += estimateHeight(t) + 16;
  });

  return (
    <Section id="reviews" className="relative">
      <SectionHeader
        eyebrow="Testimonials"
        title="Loved by 1,405 users."
        titleMuted="Here's what they say."
      />

      {/* Mobile / tablet: keep masonry columns for tight packing */}
      <div
        className={cn(
          HEADER_GAP,
          GRID_GAP,
          "columns-1 space-y-3 md:columns-2 md:space-y-4 lg:hidden",
        )}
      >
        {testimonials.map((t, idx) => (
          <Reveal
            key={`${t.name}-${t.handle}`}
            delay={(idx % 3) * 0.06}
            className="break-inside-avoid"
          >
            <Card t={t} />
          </Reveal>
        ))}
      </div>

      {/* Desktop: 3-column grid with middle column offset lower — space/UX only, no color change */}
      <div
        className={cn(
          HEADER_GAP,
          GRID_GAP,
          "hidden lg:grid lg:grid-cols-3 lg:items-start",
        )}
      >
        {cols.map((col, colIdx) => (
          <div
            key={colIdx}
            className={cn("flex flex-col", GRID_GAP, colIdx === 1 && "lg:mt-8")}
          >
            {col.map((t, idx) => (
              <Reveal key={`${t.name}-${t.handle}`} delay={(idx % 3) * 0.06}>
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
