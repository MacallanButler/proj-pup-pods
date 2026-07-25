"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Locations", href: "/locations" },
    { name: "About", href: "/about" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-warm-gray-light">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8 h-20 flex items-center justify-between" aria-label="Global">
        {/* Logo Wordmark */}
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="font-serif text-2xl font-bold text-forest tracking-tight hover:opacity-90 transition-opacity">
              Pup Pods
            </span>
          </Link>
        </div>

        {/* Hamburger Toggle (Mobile Only) */}
        <div className="flex md:hidden items-center gap-x-4">
          <Link
            href="/waitlist"
            className="inline-flex items-center justify-center rounded-custom-btn bg-forest px-4 py-2 text-sm font-semibold text-cream shadow-sm hover:bg-forest-hover transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Join Waitlist
          </Link>
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-ink hover:text-forest transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Center Nav Links (Desktop Only) */}
        <div className="hidden md:flex md:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-forest relative py-1 ${
                isActive(item.href)
                  ? "text-forest font-semibold"
                  : "text-ink/80"
              }`}
            >
              {item.name}
              {isActive(item.href) && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* CTA (Desktop Only) */}
        <div className="hidden md:flex md:flex-1 md:justify-end">
          <Link
            href="/waitlist"
            className="inline-flex items-center justify-center rounded-custom-btn bg-forest px-5 py-2.5 text-sm font-semibold text-cream shadow-sm hover:bg-forest-hover transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Join Waitlist
          </Link>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-warm-gray-light bg-cream px-6 py-6 transition-all animate-fadeIn">
          <div className="space-y-2 flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-md px-3 py-2.5 text-base font-medium transition-all ${
                  isActive(item.href)
                    ? "bg-forest/5 text-forest font-bold"
                    : "text-ink hover:bg-warm-gray-light/30"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-warm-gray-light">
              <Link
                href="/waitlist"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center block rounded-custom-btn bg-forest py-3 text-base font-semibold text-cream shadow-sm hover:bg-forest-hover transition-all"
              >
                Join Waitlist
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
