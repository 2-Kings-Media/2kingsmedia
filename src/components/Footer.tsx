export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <span className="text-xl font-bold">
              <span className="text-gold">2 Kings</span>{" "}
              <span className="text-white/80">Media</span>
            </span>
            <p className="mt-1 text-sm text-white/30">
              Veteran Owned. Community Driven.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#home"
              className="text-sm text-white/40 transition-colors hover:text-gold"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-sm text-white/40 transition-colors hover:text-gold"
            >
              About
            </a>
            <a
              href="#services"
              className="text-sm text-white/40 transition-colors hover:text-gold"
            >
              Services
            </a>
            <a
              href="#contact"
              className="text-sm text-white/40 transition-colors hover:text-gold"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="divider-gold mt-8" />

        <div className="mt-8 text-center text-sm text-white/20">
          &copy; {new Date().getFullYear()} 2 Kings Media. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
