import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

const testimonials = [
  {
    name: "Sami Hindi",
    handle: "@DevBySami",
    text: "post bridge makes me 100x more productive",
    initials: "SH",
  },
  {
    name: "Ollie Warren",
    handle: "@ollie_warren99",
    text: "My first ever 1M view video. This has been a monumental boost for my app ScoutR.",
    initials: "OW",
  },
  {
    name: "Moudjahid Moussa",
    handle: "@moudjaonline",
    text: "I got 2.6 Million views in 6 weeks. I have NEVER GOTTEN 10K VIEWS BEFORE THIS. We used post bridge to manage postings - posted 4 videos on every platform daily and did it EVERYDAY!",
    initials: "MM",
  },
  {
    name: "Ernesto Lopez",
    handle: "@ErnestoSOFTWARE",
    text: "Our channel was fully automated with post bridge and thanks to them we hit 100k on YouTube",
    initials: "EL",
  },
  {
    name: "David",
    handle: "@ninthdensity",
    text: "Finally, social media posting tool for the rest of us. Thanks Jack!",
    initials: "DA",
  },
  {
    name: "Julian",
    handle: "@BuiltByJulian",
    text: "post bridge is amazing, makes my life so much easier!",
    initials: "JU",
  },
  {
    name: "Nil Ni",
    handle: "@nilni",
    text: "Thank u for making this!!!! All current products with similar pricing are too expensive which priced out small entrepreneurs. Thank u for making such a great product!",
    initials: "NN",
  },
  {
    name: "Andrei Bogdan",
    handle: "@TheAndreiBogdan",
    text: "Amazing tool at an amazing price 🔥🔥",
    initials: "AB",
  },
  {
    name: "Noah Solomon",
    handle: "@noah_solomon1",
    text: "Literally no easier way to interface would multi-account posting. and for 10x cheaper. every creator should be using this",
    initials: "NS",
  },
  {
    name: "Fabian",
    handle: "@fabianbuilds",
    text: "Honestly postbridge has been such a life hack. Saves me at least 1h a day",
    initials: "FA",
  },
  {
    name: "Rahul Kahani",
    handle: "@rahulkahani",
    text: "The UI is clean and easy to navigate. Easy as adding an event on a calendar. Similar apps I've found have a slightly higher learning curve when all you want to do is just schedule your damn content.",
    initials: "RK",
  },
  {
    name: "Fer",
    handle: "@fer_chvs",
    text: "Post bridge is the best investment i've made in months. It's simple and works, exactly what i was searching to handle multiple channels.",
    initials: "FE",
  },
  {
    name: "Yorgo Hoebeke",
    handle: "@yorgohoebeke",
    text: "Best price/quality of all platforms of this kind by far",
    initials: "YH",
  },
  {
    name: "Soto Montero",
    handle: "@thesotomontero",
    text: "Time is money, and using post bridge daily has been saving me both for the last two weeks 👌",
    initials: "SM",
  },
  {
    name: "Dominick",
    handle: "@dominickbdiaz",
    text: "I wanted to say thank you for creating post-bridge. Your content studio has saved me WEEKS of time in literally less than a couple hours. This software is goated brotha.",
    initials: "DO",
  },
  {
    name: "Paulius",
    handle: "@0xPaulius",
    text: "$9/month should not be legal for this level of app",
    initials: "PA",
  },
  {
    name: "Cyril",
    handle: "@SlamingDev",
    text: "Creating videos directly on Post-Bridge and scheduling it right away is a cheat code",
    initials: "CY",
  },
  {
    name: "Ryan Vogel",
    handle: "@ryandavogel",
    text: "I hate how every social media has a different scheduling and post management provider, thankfully post bridge solves that and I love the experience so far, it just works.",
    initials: "RV",
  },
  {
    name: "Patty",
    handle: "@pattybuilds",
    text: "has slowly been bringing in customers tho and I appreciate you so much for that 🙏 + saves me soooo much time can spend days just building new shit cause all the marketing on autopilot. Love it",
    initials: "PA",
  },
  {
    name: "Santy Gegenschatz",
    handle: "@santygegen",
    text: "We use post bridge to keep doing our socials. Thank you so much @jackfriks (maker of post bridge) for helping us grow our startup. We gained more users 🔥",
    initials: "SG",
  },
  {
    name: "Allen",
    handle: "@alnwdnhlm",
    text: "super impressed by the UX. I went from 0 experience on the site to a scheduled post in less than 5 mins. very smooth.",
    initials: "AL",
  },
  {
    name: "Max Blade",
    handle: "@_MaxBlade",
    text: "First posts made on YT and TT with post bridge. So happy I finally took the first step to prioritizing marketing daily. Jack built an amazing app here.",
    initials: "MB",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <HugeiconsIcon
          key={i}
          icon={StarIcon}
          className="size-3.5 text-primary fill-primary"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="border-b bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="rounded-full">Social proof</Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            post bridge is loved by 1,405 users.
          </h2>
          <p className="mt-2 text-muted-foreground">Here&apos;s what they are saying.</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={`${t.name}-${t.handle}`} className="bg-card">
              <CardContent className="p-6">
                <Stars />
                <p className="mt-3 text-sm leading-relaxed text-foreground">
                  “{t.text}”
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Avatar size="sm">
                    <AvatarFallback>{t.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium leading-none">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.handle}</p>
                  </div>
                  <Badge variant="outline" className="ml-auto rounded-full">
                    Verified
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="https://www.youtube.com/watch?v=FR5e4r_QYfA" target="_blank" rel="noopener noreferrer" className="text-sm font-medium underline underline-offset-4">
            Watch more on YouTube →
          </a>
        </div>
      </div>
    </section>
  );
}
