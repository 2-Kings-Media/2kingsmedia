import FadeUp from "@/components/ui/FadeUp";

export default function Manifesto() {
  return (
    <section className="relative overflow-hidden py-32 sm:py-40">
      {/* Subtle gold glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/4 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <FadeUp>
          <p className="mb-8 text-sm font-semibold uppercase tracking-[0.3em] text-gold/60">
            One Mission. One Standard.
          </p>
          <h2 className="font-serif text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-8xl">
            Treat People Right.
          </h2>
        </FadeUp>

        <FadeUp delay={150}>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
            <p className="text-lg leading-relaxed text-white/50 lg:col-span-2">
              Whatever the shoot — a family&apos;s celebration, a nonprofit&apos;s
              big day, a business promo, a workforce forum — the approach never
              changes. Show up prepared. Capture it honestly. Deliver media the
              community can be proud of.
            </p>
            <div className="flex items-end">
              <a
                href="/about"
                className="group inline-flex items-center gap-3 text-sm font-semibold text-gold transition-all hover:gap-4"
              >
                Our story
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </a>
            </div>
          </div>
        </FadeUp>

        {/* Divider line */}
        <FadeUp delay={200}>
          <div className="mt-20 h-px w-full bg-gradient-to-r from-gold/20 via-gold/5 to-transparent" />
          <div className="mt-8 flex flex-wrap gap-6 text-xs font-medium uppercase tracking-widest text-white/20">
            <span>Henderson, NC</span>
            <span>&middot;</span>
            <span>Photo</span>
            <span>&middot;</span>
            <span>Video</span>
            <span>&middot;</span>
            <span>Drone</span>
            <span>&middot;</span>
            <span>Web</span>
            <span>&middot;</span>
            <span>Brand</span>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
