export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Background gradient effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[600px] translate-x-1/4 translate-y-1/4 rounded-full bg-gold/3 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-gold" />
          <span className="text-sm font-medium text-gold">
            Veteran Owned &middot; Community Driven
          </span>
        </div>

        {/* Headline */}
        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Amplify Your Story.
          <br />
          <span className="text-gradient-gold">Strengthen Your Community.</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-white/50 sm:text-xl">
          We help nonprofits, small businesses, and public organizations tell
          their stories, amplify their impact, and build lasting connections
          through strategic media.
        </p>

        {/* CTAs */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="rounded-full bg-gold px-8 py-4 text-base font-semibold text-black transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/25"
          >
            Book a Consultation
          </a>
          <a
            href="#services"
            className="rounded-full border border-white/10 px-8 py-4 text-base font-medium text-white/70 transition-all hover:border-gold/30 hover:text-gold"
          >
            Our Services
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="h-10 w-6 rounded-full border-2 border-white/20 p-1">
          <div className="h-2 w-1.5 rounded-full bg-gold" />
        </div>
      </div>
    </section>
  );
}
