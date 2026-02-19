import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const projects = [
  {
    title: "Franklin Vance Warren Opportunity",
    tag: "Media Partnership",
    description:
      "Full media partnership with a 50+ year community action agency serving 4 counties. From festival coverage to comprehensive brand storytelling.",
  },
  {
    title: "ElevIQ Foundation",
    tag: "Web & Brand Strategy",
    description:
      "Website rebuild, brand storytelling, and content strategy for an AI-powered soft-skills assessment nonprofit serving veterans and underserved communities.",
  },
];

export default function FeaturedWork() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/2 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/2 rounded-full bg-gold/3 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="Our Work"
            heading="Projects That"
            goldText="Make a Difference"
            subtext="Partnering with organizations that strengthen communities and create lasting impact."
          />
        </FadeUp>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <FadeUp key={project.title} delay={i * 150}>
              <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface-light p-10 transition-all duration-300 hover:border-gold/20">
                <span className="mb-4 inline-block rounded-full border border-gold/20 bg-gold/5 px-3 py-1 text-xs font-medium text-gold">
                  {project.tag}
                </span>
                <h3 className="mb-4 font-serif text-2xl font-bold sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mb-6 leading-relaxed text-white/50">
                  {project.description}
                </p>
                <Link
                  href="/work"
                  className="text-sm font-medium text-gold transition-colors hover:text-gold-light"
                >
                  View project &rarr;
                </Link>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
