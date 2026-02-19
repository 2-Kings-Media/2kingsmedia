import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";
import ServicesGrid from "@/components/services/ServicesGrid";
import HomeCTA from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "Services | 2 Kings Media",
  description:
    "Web development, branding, video production, social media, content creation, photography, and drone footage. Full-service media for organizations that matter.",
};

export default function ServicesPage() {
  return (
    <>
      <div className="pt-24" />
      <section className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-gold/3 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <FadeUp>
            <SectionHeader
              eyebrow="Our Services"
              heading="Everything You Need to"
              goldText="Tell Your Story"
              subtext="Seven core capabilities, three engagement tiers. We build custom solutions for organizations that are making a difference."
            />
          </FadeUp>

          <div className="mt-16">
            <ServicesGrid />
          </div>
        </div>
      </section>
      <HomeCTA
        heading="Not Sure Where to"
        goldText="Start?"
        subtext="Book a free consultation. We'll help you figure out exactly what your organization needs — no pressure, no commitment."
      />
    </>
  );
}
