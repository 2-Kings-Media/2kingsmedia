import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";
import ProjectsGrid from "@/components/work/ProjectsGrid";
import HomeCTA from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "Work | 2 Kings Media",
  description:
    "Featured projects from 2 Kings Media — media partnerships, website builds, and brand storytelling for organizations making an impact.",
};

export default function WorkPage() {
  return (
    <>
      <div className="pt-24" />
      <section className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-1/4 h-[500px] w-[500px] translate-x-1/3 rounded-full bg-gold/3 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <FadeUp>
            <SectionHeader
              eyebrow="Our Work"
              heading="Projects That"
              goldText="Speak for Themselves"
              subtext="Real partnerships with real organizations. Here's a look at the work we're most proud of."
            />
          </FadeUp>

          <div className="mt-16">
            <ProjectsGrid />
          </div>
        </div>
      </section>
      <HomeCTA
        heading="Have a Project in"
        goldText="Mind?"
        subtext="Tell us about your organization and what you're looking to accomplish. We'd love to hear from you."
      />
    </>
  );
}
