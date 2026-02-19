import type { Metadata } from "next";
import Story from "@/components/about/Story";
import Team from "@/components/about/Team";
import Values from "@/components/about/Values";
import HomeCTA from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "About | 2 Kings Media",
  description:
    "Meet the veteran-owned team behind 2 Kings Media. Our story, our people, and the values that drive everything we build.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page hero spacer for fixed navbar */}
      <div className="pt-24" />
      <Story />
      <Team />
      <Values />
      <HomeCTA
        heading="Want to Work"
        goldText="Together?"
        subtext="We're always looking for meaningful projects with organizations that are making a difference."
      />
    </>
  );
}
