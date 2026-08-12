import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  href?: string;
  textClassName?: string;
};

export default function Logo({
  className,
  href,
  textClassName,
}: LogoProps) {
  const text = (
    <span
      className={cn(
        "text-[1.35rem] font-bold tracking-[-0.03em] leading-none",
        textClassName
      )}
    >
      Post Bridge
    </span>
  );

  if (href) {
    return (
      <a href={href} className={cn("flex items-center", className)}>
        {text}
      </a>
    );
  }

  return <div className={cn("flex items-center", className)}>{text}</div>;
}
