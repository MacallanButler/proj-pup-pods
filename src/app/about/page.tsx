import React from "react";
import { ShieldAlert, Sparkles, Heart } from "lucide-react";
import CtaBand from "@/components/CtaBand";

export default function About() {
  const values = [
    {
      icon: <ShieldAlert className="h-7 w-7 text-forest" />,
      title: "Safety First",
      description:
        "Every material, lock system, and software protocol is built and redundantly tested to guarantee absolute pet security.",
    },
    {
      icon: <Sparkles className="h-7 w-7 text-forest" />,
      title: "Built for Real Life",
      description:
        "Designed to fit seamlessly into daily errands, integrating with weather API data and live mobile webcams.",
    },
    {
      icon: <Heart className="h-7 w-7 text-forest" />,
      title: "Designed with Care",
      description:
        "Warm lighting, rounded architecture, and calming acoustics make each pod a soothing, stress-free shelter.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Page Header */}
      <section className="py-16 md:py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink tracking-tight">
            Our Mission
          </h1>
          <p className="mt-6 text-lg md:text-xl text-warm-gray font-sans leading-relaxed">
            Redefining urban convenience for dogs and the people who love them.
          </p>
        </div>
      </section>

      {/* 2. Mission Statement Block */}
      <section className="py-12 md:py-16 bg-warm-gray-light/10 border-t border-warm-gray-light/40">
        <div className="mx-auto max-w-3xl px-6 text-left">
          <div className="max-w-[650px] mx-auto space-y-6 text-base md:text-lg text-ink/90 leading-relaxed font-sans">
            <p>
              Today, dogs are far more than just pets—they are cherished members of our families. We take their comfort, safety, and emotional well-being seriously. Yet, our urban infrastructure hasn&apos;t kept pace. We still find ourselves forced to choose between leaving our dogs at home or tying them up outside shops and restaurants, vulnerable to theft, weather, and traffic.
            </p>
            <p>
              At Pup Pods, we believe the errands-with-a-dog dilemma deserves a modern solution. We build climate-controlled, UVC-sanitized, and app-secured holding pods placed right outside businesses. Every pod is engineered with the same rigor and safety standards as any premium family-safety product, offering complete comfort for dogs and absolute peace of mind for owners.
            </p>
            <p>
              Our goal is simple: to make cities more dog-friendly, support local retail ecosystems, and ensure that your best friend is always safe, relaxed, and close by.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Values Row */}
      <section className="py-20 md:py-28 bg-cream border-t border-warm-gray-light/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl font-bold text-ink tracking-tight">
              Values that guide us
            </h2>
            <p className="mt-4 text-base text-warm-gray">
              We design with safety at the center of every decision.
            </p>
          </div>

          <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              {values.map((val, idx) => (
                <div key={idx} className="flex flex-col items-center px-4">
                  <div className="rounded-full bg-forest/10 p-4 mb-6">
                    {val.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-ink mb-3">
                    {val.title}
                  </h3>
                  <p className="text-sm text-ink/80 leading-relaxed font-sans">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Closing CTA */}
      <CtaBand />

    </div>
  );
}
