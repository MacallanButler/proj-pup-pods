import React from "react";
import {
  CalendarRange,
  Cookie,
  ShieldAlert,
  Award,
  Video,
  Map,
} from "lucide-react";
import {
  StepOneIllustration,
  StepTwoIllustration,
  StepThreeIllustration,
  StepFourIllustration,
} from "@/components/illustrations";
import CtaBand from "@/components/CtaBand";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Locate a pod in real time",
      description:
        "Open the Pup Pods app to search for nearby pods. The interactive geomap shows real-time availability, current pod status, and walking distance from your exact location.",
      illustration: <StepOneIllustration />,
    },
    {
      number: "02",
      title: "Reserve in advance",
      description:
        "Claim your pod with a simple click. You will receive a secure check-in screen in your app showing your unique unit number and a check-in QR code.",
      illustration: <StepTwoIllustration />,
    },
    {
      number: "03",
      title: "Secure check-in",
      description:
        "Scan the QR code at the pod to open the door. Once your dog is inside, the safety latch engages automatically, and climate control regulates to a cozy 68°F. You can monitor them via a live high-definition webcam feed in the app.",
      illustration: <StepThreeIllustration />,
    },
    {
      number: "04",
      title: "Dryer mode & easy pickup",
      description:
        "When you finish your errand, check out via the app. If it is raining, our Weather-API integration activates a gentle dog dryer cycle, ensuring your pup is dry and comfortable when you retrieve them.",
      illustration: <StepFourIllustration />,
    },
  ];

  const detailedFeatures = [
    {
      icon: <CalendarRange className="h-6 w-6 text-forest flex-shrink-0" />,
      title: "Recurring Bookings",
      description: "Schedule sessions weekly to align with regular grocery trips or gym hours.",
    },
    {
      icon: <Cookie className="h-6 w-6 text-forest flex-shrink-0" />,
      title: "Treat Add-Ons",
      description: "Dispense a organic, hypoallergenic snack to your pup directly from the app.",
    },
    {
      icon: <ShieldAlert className="h-6 w-6 text-forest flex-shrink-0" />,
      title: "Vaccination Verification",
      description: "One-time upload of immunization records at signup ensures a clean environment.",
    },
    {
      icon: <Award className="h-6 w-6 text-forest flex-shrink-0" />,
      title: "Loyalty Punchcard",
      description: "Earn free pod hours and partner discount codes automatically as you use the pods.",
    },
    {
      icon: <Video className="h-6 w-6 text-forest flex-shrink-0" />,
      title: "Live Webcam Monitoring",
      description: "HD camera stream with night-vision lets you check on your pup at any second.",
    },
    {
      icon: <Map className="h-6 w-6 text-forest flex-shrink-0" />,
      title: "Real-Time Availability",
      description: "Live geo-tracking guarantees you never walk up to a full location.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Page Header */}
      <section className="py-16 md:py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink tracking-tight">
            How Pup Pods Works
          </h1>
          <p className="mt-6 text-lg md:text-xl text-warm-gray font-sans leading-relaxed">
            A seamless, safe, and intuitive experience designed from the ground up for you and your dog.
          </p>
        </div>
      </section>

      {/* 2. Step-by-Step Flow (Zigzag) */}
      <section className="py-12 md:py-16 bg-warm-gray-light/10 border-t border-warm-gray-light/40">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="space-y-20 md:space-y-32">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className={`flex flex-col md:flex-row items-center gap-12 md:gap-16 ${
                  idx % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Illustration Column */}
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="hover:scale-105 transition-transform duration-300">
                    {step.illustration}
                  </div>
                </div>

                {/* Text Column */}
                <div className="w-full md:w-1/2 text-left">
                  <div className="inline-flex items-center justify-center rounded-full bg-terracotta/10 px-4 py-1 text-xs font-serif font-semibold text-terracotta border border-terracotta/20 mb-4">
                    Step {step.number}
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-ink tracking-tight mb-4">
                    {step.title}
                  </h3>
                  <p className="text-base text-ink/80 leading-relaxed font-sans">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Detailed Feature Grid */}
      <section className="py-20 md:py-28 bg-cream border-t border-warm-gray-light/40">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl font-bold text-ink tracking-tight">
              Thoughtful extras standard with every stay
            </h2>
            <p className="mt-4 text-base text-warm-gray">
              We&apos;ve anticipated every need to ensure complete dog comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {detailedFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start gap-x-4 bg-cream p-6 rounded-custom-card border border-warm-gray-light/40 shadow-sm"
              >
                <div className="rounded-lg bg-forest/10 p-2.5">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-ink mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-ink/85 leading-relaxed font-sans">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Closing CTA */}
      <CtaBand />
    </div>
  );
}
