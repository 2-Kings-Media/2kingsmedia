import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const stats = [
  { value: "2019", label: "Founded" },
  { value: "50+", label: "Projects Delivered" },
  { value: "4", label: "Counties Served" },
];

export default function Story() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <FadeUp>
            <SectionHeader
              eyebrow="Our Story"
              heading="Built on Service."
              goldText="Driven by Purpose."
              align="left"
            />
            <p className="mt-6 text-lg leading-relaxed text-white/50">
              2 Kings Media was born from a simple belief: the organizations that
              serve our communities deserve world-class media support. Founded by
              two veterans in Henderson, North Carolina, we set out to bridge the
              gap between mission-driven organizations and the storytelling they
              need to thrive.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-white/50">
              What started with covering local festivals for a community action
              agency grew into a full-service media company — web development,
              branding, video production, and strategic content for nonprofits,
              small businesses, and public organizations across the region.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-white/50">
              We bring a veteran&apos;s discipline, a creative&apos;s eye, and a
              community advocate&apos;s heart to every project. Because every
              story worth telling deserves to be told right.
            </p>
          </FadeUp>

          <FadeUp delay={200}>
            <div className="flex items-center justify-center">
              <div className="glow-gold relative w-full max-w-md rounded-2xl border border-white/5 bg-surface-light p-10">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 font-serif text-7xl font-bold text-gradient-gold">
                    2K
                  </div>
                  <div className="mb-2 text-xl font-semibold text-white/80">
                    Media
                  </div>
                  <div className="text-sm font-medium uppercase tracking-[0.3em] text-gold/60">
                    Henderson, NC
                  </div>
                </div>

                <div className="divider-gold my-8" />

                <div className="grid grid-cols-3 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-2xl font-bold text-gold">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs text-white/40">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
