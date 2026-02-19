import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const team = [
  {
    name: "Stephen Wolf",
    role: "Co-Founder & Web/Tech Lead",
    description:
      "Veteran, technologist, and builder. Leads web development, technology strategy, and digital infrastructure for 2KM and its clients.",
    initials: "SW",
  },
  {
    name: "Roy Brown Jr.",
    role: "Co-Founder & Community/Content Lead",
    description:
      "Veteran, storyteller, and community connector. Leads content strategy, community engagement, and client relationships.",
    initials: "RB",
  },
  {
    name: "Creative Network",
    role: "On-Call Photographers & Specialists",
    description:
      "A curated roster of photographers, videographers, and creative specialists we bring in for event coverage, editorial shoots, and specialized projects.",
    initials: "CN",
  },
];

export default function Team() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/3 h-[500px] w-[500px] -translate-x-1/3 rounded-full bg-gold/3 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="Our Team"
            heading="The People Behind"
            goldText="the Work"
            subtext="A small, focused team that punches above its weight. Veterans, creatives, and community builders."
          />
        </FadeUp>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {team.map((member, i) => (
            <FadeUp key={member.name} delay={i * 100}>
              <div className="group rounded-2xl border border-white/5 bg-surface-light p-8 transition-all duration-300 hover:border-gold/20">
                {/* Placeholder photo area */}
                <div className="mb-6 flex h-48 items-center justify-center rounded-xl bg-surface-lighter">
                  <span className="font-serif text-4xl font-bold text-gold/30">
                    {member.initials}
                  </span>
                </div>
                <h3 className="mb-1 text-xl font-semibold">{member.name}</h3>
                <p className="mb-4 text-sm font-medium text-gold">
                  {member.role}
                </p>
                <p className="text-sm leading-relaxed text-white/50">
                  {member.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
