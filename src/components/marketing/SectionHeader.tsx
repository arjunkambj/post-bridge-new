import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  /** Small label above the heading, preceded by a brand rule. */
  eyebrow: string;
  /** First heading line — rendered in foreground. */
  title: string;
  /** Second heading line — rendered muted, for the "question / answer" cadence. */
  titleMuted?: string;
  /** Supporting copy below the heading. */
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  titleMuted,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        centered ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {/* Rule and label share the muted tone — the eyebrow is a quiet label,
          not an accent, so it stays out of the headline's way. */}
      <p
        className={cn(
          "flex items-center gap-2.5 text-[0.9375rem] text-muted-foreground",
          centered && "justify-center",
        )}
      >
        <span className="h-[5px] w-2.5 shrink-0 rounded-full bg-muted-foreground" />
        {eyebrow}
      </p>

      {/* Same display treatment as ReadyCTA so every large heading on the page
          is one type style: medium first line, regular muted second line. */}
      <h2 className="font-heading mt-4 text-[2rem] leading-[1.06] font-medium tracking-[-0.032em] text-balance md:text-[2.75rem]">
        {title}
        {titleMuted && (
          <span className="block font-normal text-muted-foreground">
            {titleMuted}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-pretty text-muted-foreground",
            // Left-aligned headers get a shorter measure; centered ones already
            // inherit the wrapper's max-w-2xl.
            !centered && "max-w-xl",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
