const stats = [
  { value: "100+", label: "Communities Served" },
  { value: "5+", label: "Years of Impact" },
  { value: "50+", label: "Clients & Partners" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left: Content */}
          <div>
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
              About Us
            </span>
            <h2 className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Black- and Veteran-Owned.{" "}
              <span className="text-gradient-gold">Purpose-Driven.</span>
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-white/50">
              2 Kings Media is a media firm built on service, equity, and
              community. We partner with nonprofits, small businesses, and
              public organizations to strengthen their voice and expand their
              reach through strategic storytelling.
            </p>
            <p className="mb-10 text-lg leading-relaxed text-white/50">
              Our mission is simple: help the organizations that matter most tell
              their stories, amplify their impact, and foster meaningful
              engagement with the communities they serve.
            </p>

            <div className="divider-gold w-full" />

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-gold sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-white/40">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual element */}
          <div className="relative flex items-center justify-center">
            <div className="glow-gold relative aspect-square w-full max-w-md rounded-2xl border border-white/5 bg-surface-light p-8">
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-6 text-7xl font-bold text-gradient-gold">
                  2K
                </div>
                <div className="mb-2 text-xl font-semibold text-white/80">
                  Media
                </div>
                <div className="text-sm font-medium uppercase tracking-[0.3em] text-gold/60">
                  Est. 2019
                </div>
                <div className="mt-8 rounded-full border border-gold/20 bg-gold/5 px-6 py-2">
                  <span className="text-sm text-gold">
                    Veteran Owned. Community Driven.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
