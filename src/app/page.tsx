import React from "react";
import Link from "next/link";
import { Thermometer, ShieldCheck, Smartphone, MapPin, QrCode, LogIn } from "lucide-react";
import { HeroIllustration } from "@/components/illustrations";
import ProcessStrip from "@/components/ProcessStrip";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  const features = [
    {
      icon: <Thermometer className="h-8 w-8 text-forest" />,
      title: "Climate Control",
      description: "Auto-regulated heating and cooling keeps the pod at the perfect temperature, regardless of the weather outside.",
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-forest" />,
      title: "UVC Sterilization",
      description: "Medical-grade UVC light cycle runs between every single stay to ensure a sanitized, germ-free den for your dog.",
    },
    {
      icon: <Smartphone className="h-8 w-8 text-forest" />,
      title: "App-Based Check-In",
      description: "Lock, unlock, and monitor the pod directly from your smartphone, with live updates throughout your errands.",
    },
  ];

  const teaserSteps = [
    {
      number: "1",
      icon: <MapPin className="h-7 w-7" />,
      label: "Find a Pod",
    },
    {
      number: "2",
      icon: <QrCode className="h-7 w-7" />,
      label: "Reserve & Scan",
    },
    {
      number: "3",
      icon: <LogIn className="h-7 w-7" />,
      label: "Secure Check-In",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Text & CTA */}
            <div className="max-w-xl text-left">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-ink tracking-tight leading-tight">
                Where dogs wait, <br />
                <span className="text-forest">without waiting.</span>
              </h1>
              <p className="mt-6 text-lg text-warm-gray font-sans leading-relaxed">
                Pup Pods are app-controlled, climate-regulated, and UVC-sterilized dog holding dens placed outside your favorite shops and restaurants.
              </p>
              <div className="mt-8">
                <Link
                  href="/waitlist"
                  className="inline-flex items-center justify-center rounded-custom-btn bg-forest px-6 py-3.5 text-base font-semibold text-cream shadow-sm hover:bg-forest-hover transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest duration-300"
                >
                  Join the Waitlist
                </Link>
              </div>
            </div>

            {/* Right Column: Illustration */}
            <div className="flex justify-center items-center">
              <HeroIllustration className="w-full max-w-md lg:max-w-lg" />
            </div>

          </div>
        </div>
      </section>

      {/* 2. Problem Statement Section */}
      <section className="bg-warm-gray-light/30 py-16 md:py-24 border-y border-warm-gray-light/60">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink tracking-tight">
            Errands shouldn&apos;t mean leaving your dog behind or tied up outside.
          </h2>
          <p className="mt-6 text-base md:text-lg text-ink/80 font-sans leading-relaxed">
            Running errands with your dog often leads to a stressful compromise: keeping them in a warm car, leaving them home alone, or tying them to a post outside. Pup Pods provides a safe, welcoming, and climate-controlled environment right at the shop door, giving both you and your pup complete peace of mind.
          </p>
        </div>
      </section>

      {/* 3. Feature Highlights Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-ink tracking-tight">
              Engineered for dog safety & comfort
            </h2>
            <p className="mt-4 text-base text-warm-gray">
              Every pod is built to the highest safety standards to guarantee a stress-free experience.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex flex-col bg-cream border border-warm-gray-light/60 p-8 rounded-custom-card shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="rounded-lg bg-forest/10 p-3 w-fit mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-ink mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-ink/80 leading-relaxed flex-grow">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. How It Works Teaser */}
      <section className="bg-cream py-16 md:py-24 border-t border-warm-gray-light/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl font-bold text-ink tracking-tight">
              Simple, secure, and stress-free
            </h2>
            <p className="mt-4 text-base text-warm-gray">
              Just a few taps in the app to secure your dog&apos;s private den.
            </p>
          </div>

          {/* Process Strip */}
          <ProcessStrip steps={teaserSteps} />

          {/* Details Link */}
          <div className="mt-12 text-center">
            <Link
              href="/how-it-works"
              className="text-sm font-semibold text-forest hover:text-forest-hover transition-colors inline-flex items-center gap-x-1"
            >
              See full step-by-step process &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Secondary CTA Band */}
      <CtaBand />

    </div>
  );
}
