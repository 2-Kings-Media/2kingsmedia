const testimonials = [
  {
    quote:
      "2 Kings Media transformed the way we communicate with our community. Their storytelling approach brought our mission to life in ways we never imagined.",
    author: "Community Partner",
    role: "Nonprofit Organization",
  },
  {
    quote:
      "Professional, dedicated, and truly passionate about making a difference. They don't just deliver services — they deliver results that matter.",
    author: "Local Business Owner",
    role: "Small Business",
  },
  {
    quote:
      "Working with 2 Kings Media was a game-changer. They understood our vision from day one and helped us amplify our impact across the entire region.",
    author: "Program Director",
    role: "Public Organization",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
            Testimonials
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Trusted by{" "}
            <span className="text-gradient-gold">Those Who Serve</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-white/50">
            Hear from the organizations and leaders we&apos;ve had the privilege
            to partner with.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="flex flex-col rounded-2xl border border-white/5 bg-surface-light p-8"
            >
              {/* Stars */}
              <div className="mb-6 flex gap-1 text-gold">
                {[...Array(5)].map((_, j) => (
                  <svg
                    key={j}
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="mb-6 flex-1 text-lg leading-relaxed text-white/60">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="border-t border-white/5 pt-6">
                <div className="font-semibold text-white/80">{t.author}</div>
                <div className="text-sm text-white/40">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
