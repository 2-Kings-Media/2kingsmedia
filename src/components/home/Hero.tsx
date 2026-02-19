import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* Background gradient effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[600px] translate-x-1/4 translate-y-1/4 rounded-full bg-gold/3 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <Badge className="mb-8">
          <span className="h-2 w-2 rounded-full bg-gold" />
          Veteran Owned &middot; Community Driven
        </Badge>

        <h1 className="mb-6 font-serif text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-8xl">
          Amplify Your Story.
          <br />
          <span className="text-gradient-gold">Strengthen Your Community.</span>
        </h1>

        <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-white/50 sm:text-xl">
          Full-service media company delivering web development, branding, video
          production, and strategic storytelling for organizations that make a
          difference.
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button href="/contact">Book a Consultation</Button>
          <Button href="/services" variant="secondary">
            Our Services
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="h-10 w-6 rounded-full border-2 border-white/20 p-1">
          <div className="h-2 w-1.5 rounded-full bg-gold" />
        </div>
      </div>
    </section>
  );
}
