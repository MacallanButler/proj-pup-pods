import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Home", href: "/" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Locations", href: "/locations" },
    { name: "About", href: "/about" },
  ];

  return (
    <footer className="bg-cream border-t border-warm-gray-light py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-y-8">
          
          {/* Logo & Info */}
          <div className="flex flex-col gap-y-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-xl font-bold text-forest tracking-tight">
                Pup Pods
              </span>
            </Link>
            <p className="text-sm text-warm-gray leading-normal max-w-xs">
              Safe, climate-controlled, UVC-sterilized dog holding pods outside your favorite retail locations.
            </p>
          </div>

          {/* Navigation Links & Business Link */}
          <div className="flex flex-col gap-y-4 md:items-end">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-ink/75 hover:text-forest transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            {/* Business Partner Link */}
            <div>
              <Link
                href="/host"
                className="text-xs font-semibold text-terracotta hover:text-terracotta-hover transition-colors inline-flex items-center gap-x-1"
              >
                Are you a business? Partner with us &rarr;
              </Link>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-10 pt-6 border-t border-warm-gray-light/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-y-4">
          <p className="text-xs text-warm-gray">
            &copy; {currentYear} Pup Pods Inc. All rights reserved.
          </p>
          <p className="text-xs text-warm-gray/80">
            Designed for dogs, engineered for safety.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
