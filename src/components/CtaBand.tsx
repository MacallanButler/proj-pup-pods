import React from "react";
import Link from "next/link";

interface CtaBandProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  href?: string;
}

const CtaBand: React.FC<CtaBandProps> = ({
  title = "Ready for stress-free errands?",
  subtitle = "Join our waitlist today to secure priority access to your local Pup Pod.",
  buttonText = "Join the Waitlist",
  href = "/waitlist",
}) => {
  return (
    <section className="bg-forest py-16 md:py-20 relative overflow-hidden">
      {/* Muted background design elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <circle cx="10%" cy="20%" r="150" fill="white" />
        <circle cx="90%" cy="80%" r="200" fill="white" />
      </div>

      <div className="mx-auto max-w-4xl px-6 text-center relative z-10">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-cream tracking-tight leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-xl text-base md:text-lg text-cream/90 font-sans leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="mt-8 flex items-center justify-center">
          <Link
            href={href}
            className="inline-flex items-center justify-center rounded-custom-btn bg-terracotta px-6 py-3 text-base font-semibold text-cream shadow-sm hover:bg-terracotta-hover transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta duration-300"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CtaBand;
