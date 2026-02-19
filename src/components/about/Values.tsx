import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const values = [
  {
    title: "Service First",
    description:
      "We exist to serve the organizations that serve communities. Our work is driven by impact, not just invoices. Every project starts with the question: how does this make a difference?",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ),
  },
  {
    title: "Veteran Discipline",
    description:
      "We bring military precision to creative work. Deadlines are met, communication is clear, and quality is non-negotiable. You can count on us to deliver exactly what we promise.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
  },
  {
    title: "Community Rooted",
    description:
      "Henderson, North Carolina is home. We understand rural communities, small-town dynamics, and the organizations that hold them together. Our work reflects the places we come from.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
      </svg>
    ),
  },
];

export default function Values() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="Our Values"
            heading="What We"
            goldText="Stand For"
            subtext="Three principles that guide every decision, project, and partnership."
          />
        </FadeUp>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {values.map((value, i) => (
            <FadeUp key={value.title} delay={i * 100}>
              <div className="rounded-2xl border border-white/5 bg-surface-light p-8 transition-all duration-300 hover:border-gold/20">
                <div className="mb-5 inline-flex rounded-xl bg-gold/10 p-3 text-gold">
                  {value.icon}
                </div>
                <h3 className="mb-3 text-xl font-semibold">{value.title}</h3>
                <p className="leading-relaxed text-white/50">
                  {value.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
