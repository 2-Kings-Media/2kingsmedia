import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden pb-16 pt-28">
      {/* Animated film grain */}
      <div className="hero-grain" />

      {/* Atmospheric gold glows */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-[700px] w-[700px] -translate-x-1/3 translate-y-1/4 rounded-full bg-gold/8 blur-[220px]" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] translate-x-1/2 rounded-full bg-gold/4 blur-[160px]" />

      {/* Top — status bar */}
      <div className="relative z-10 flex items-center gap-4 px-8 sm:px-12">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
          Now Booking
        </span>
        <span className="h-3 w-px bg-white/10" />
        <span className="text-xs font-medium uppercase tracking-widest text-white/30">
          Henderson, NC &mdash; Triangle &amp; Beyond
        </span>
      </div>

      {/* Center — headline */}
      <div className="relative z-10 mt-auto px-8 sm:px-12">
        {/* Decorative X marks — scattered, hand-drawn feel */}
        <div
          className="hero-deco pointer-events-none absolute right-10 top-2"
          style={{ animationDelay: "1.1s" }}
        >
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <path
              d="M4 4L26 26M26 4L4 26"
              stroke="rgba(201,168,76,0.28)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div
          className="hero-deco pointer-events-none absolute right-36 top-2/3"
          style={{ animationDelay: "1.5s" }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M3 3L15 15M15 3L3 15"
              stroke="rgba(201,168,76,0.18)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div
          className="hero-deco pointer-events-none absolute right-20 top-1/3"
          style={{ animationDelay: "1.8s" }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <circle cx="5" cy="5" r="3" stroke="rgba(201,168,76,0.2)" strokeWidth="1" />
          </svg>
        </div>

        <h1 className="font-display uppercase leading-[0.88]">
          {/* Line 1 */}
          <span
            className="hero-line block text-[12vw] text-white/85 sm:text-[9.5vw]"
            style={{ animationDelay: "0.05s" }}
          >
            Media That
          </span>
          {/* Line 2 — gold, oversized, bleeds right edge */}
          <span
            className="hero-line block whitespace-nowrap text-[16vw] text-gradient-gold sm:text-[14vw]"
            style={{ animationDelay: "0.18s" }}
          >
            Makes Your
          </span>
          {/* Line 3 — white */}
          <span
            className="hero-line block text-[12vw] text-white/85 sm:text-[9.5vw]"
            style={{ animationDelay: "0.3s" }}
          >
            Community
          </span>
          {/* Line 4 — gold, biggest, bleeds hard right, draw-in underline */}
          <span
            className="hero-line relative block whitespace-nowrap text-[19vw] text-gradient-gold sm:text-[16vw]"
            style={{ animationDelay: "0.42s" }}
          >
            Impossible.
            <svg
              className="hero-underline absolute -bottom-1 left-0 w-[78%] overflow-visible"
              height="6"
              viewBox="0 0 800 6"
              preserveAspectRatio="none"
              fill="none"
              style={{ animationDelay: "1s" }}
            >
              <path
                d="M4 3.5 Q200 1 400 4 Q600 6.5 796 2.5"
                stroke="#c9a84c"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
      </div>

      {/* Bottom — descriptor + CTAs */}
      <div className="relative z-10 mt-10 flex flex-col gap-8 px-8 sm:flex-row sm:items-end sm:justify-between sm:px-12">
        <div>
          <p className="mb-1 text-sm uppercase tracking-widest text-white/25">
            Photo &middot; Video &middot; Drone &middot; Web &middot; Brand
          </p>
          <p className="max-w-sm text-base leading-relaxed text-white/40">
            Shot and delivered by a local crew that treats your story like its own.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Book a Shoot</Button>
          <Button href="/services" variant="secondary">Our Services</Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
        <div className="h-10 w-6 rounded-full border border-white/20 p-1">
          <div className="h-2 w-1.5 rounded-full bg-gold/50" />
        </div>
      </div>
    </section>
  );
}
