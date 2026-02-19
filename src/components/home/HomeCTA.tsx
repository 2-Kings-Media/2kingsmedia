import Button from "@/components/ui/Button";
import FadeUp from "@/components/ui/FadeUp";

interface HomeCTAProps {
  heading?: string;
  goldText?: string;
  subtext?: string;
}

export default function HomeCTA({
  heading = "Ready to",
  goldText = "Amplify Your Impact?",
  subtext = "Book a free consultation and let's discuss how we can help your organization grow.",
}: HomeCTAProps) {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 translate-y-1/4 rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <FadeUp>
          <h2 className="mb-4 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {heading} <span className="text-gradient-gold">{goldText}</span>
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-white/50">
            {subtext}
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href="/contact">Get Started Today</Button>
            <Button href="/services" variant="secondary">
              Explore Services
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
