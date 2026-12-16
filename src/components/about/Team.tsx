import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const team = [
  {
    name: "Roy Brown Jr.",
    role: "Owner & General Manager",
    description:
      "U.S. Navy veteran, Certified Peer Support Specialist, and community connector. Roy leads all creative direction, client relationships, photography, and video — bringing a veteran's precision and a storyteller's heart to every project. Instagram: @unk_el_roy252",
    initials: "RB",
  },
  {
    name: "Stephen Wolf",
    role: "Web & Technology Partner",
    description:
      "Technologist and builder. Handles web development, digital infrastructure, and technology strategy for 2KM and its clients.",
    initials: "SW",
  },
  {
    name: "Creative Network",
    role: "On-Call Photographers & Specialists",
    description:
      "A curated roster of photographers, videographers, and creative specialists brought in for event coverage, editorial shoots, and specialized projects.",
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
