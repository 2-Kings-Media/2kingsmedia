import Hero from "@/components/home/Hero";
import StatsStrip from "@/components/home/StatsStrip";
import FeaturedServices from "@/components/home/FeaturedServices";
import FeaturedWork from "@/components/home/FeaturedWork";
import Manifesto from "@/components/home/Manifesto";
import FAQ from "@/components/home/FAQ";
import FacebookFeed from "@/components/home/FacebookFeed";
import HomeCTA from "@/components/home/HomeCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <FeaturedServices />
      <FeaturedWork />
      <Manifesto />
      <FAQ />
      <FacebookFeed />
      <HomeCTA />
    </>
  );
}
