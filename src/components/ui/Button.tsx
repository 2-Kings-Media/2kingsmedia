import Link from "next/link";

interface ButtonProps {
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
  className?: string;
}

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
}: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-full font-semibold transition-all text-base";

  const variants = {
    primary:
      "bg-gold px-8 py-4 text-black hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20",
    secondary:
      "border border-white/10 px-8 py-4 text-white/70 hover:border-gold/30 hover:text-gold",
    ghost:
      "text-gold hover:text-gold-light px-0 py-0",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
