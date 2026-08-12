const logos = ["Starter Story", "Tiny Launch", "Product Hunt", "X (Twitter)"];

export default function BrandLogos() {
  return (
    <section className="border-b bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-8 md:py-10">
        <p className="text-center text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Featured on • Used by 1,405 happy customers
        </p>
        <div className="mt-6 grid grid-cols-2 items-center gap-4 md:grid-cols-4">
          {logos.map((logo) => (
            <div
              key={logo}
              className="flex items-center justify-center rounded-xl border bg-card px-4 py-3 text-sm font-semibold tracking-tight text-muted-foreground"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
