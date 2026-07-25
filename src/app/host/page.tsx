"use client";

import React, { useState } from "react";
import {
  Users,
  Smile,
  Megaphone,
  FileText,
  Wrench,
  Award,
  BarChart2,
  DollarSign,
  Activity,
  PieChart,
  Share2,
  CheckCircle2,
} from "lucide-react";
import ProcessStrip from "@/components/ProcessStrip";
import supabase from "@/lib/supabase";

export default function Host() {
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const valueProps = [
    {
      icon: <Users className="h-8 w-8 text-forest" />,
      title: "Increased Foot Traffic",
      description: "Draw dog owners directly to your location, encouraging them to spend time and browse inside.",
    },
    {
      icon: <Smile className="h-8 w-8 text-forest" />,
      title: "Customer Satisfaction",
      description: "Provide a much-appreciated convenience for dog owners, improving loyalty and repeat visits.",
    },
    {
      icon: <Megaphone className="h-8 w-8 text-forest" />,
      title: "Co-Marketing Opportunities",
      description: "Gain premium placement inside the app map, showing special retail promotions directly to active users.",
    },
  ];

  const hostSteps = [
    {
      number: "1",
      icon: <FileText className="h-7 w-7" />,
      label: "Apply online",
    },
    {
      number: "2",
      icon: <Wrench className="h-7 w-7" />,
      label: "Free installation",
    },
    {
      number: "3",
      icon: <Award className="h-7 w-7" />,
      label: "Attract & benefit",
    },
  ];

  const dashboardFeatures = [
    { icon: <BarChart2 className="h-5 w-5 text-forest" />, label: "Foot traffic and customer volume data" },
    { icon: <DollarSign className="h-5 w-5 text-forest" />, label: "Revenue share visibility and metrics" },
    { icon: <Activity className="h-5 w-5 text-forest" />, label: "Real-time maintenance status and notifications" },
    { icon: <PieChart className="h-5 w-5 text-forest" />, label: "Occupancy and check-in duration statistics" },
    { icon: <Share2 className="h-5 w-5 text-forest" />, label: "Co-marketing tools and promotion launchers" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Honeypot spam check
    if (honeypot) {
      setStatus("success");
      return;
    }

    if (!businessName.trim() || !email.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in all fields.");
      return;
    }

    // Basic email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const { error } = await supabase.from("host_inquiries").insert([
        {
          business_name: businessName.trim(),
          email: email.trim().toLowerCase(),
        },
      ]);

      if (error) {
        throw error;
      }

      setStatus("success");
      setBusinessName("");
    } catch (err: unknown) {
      console.error("Supabase insert error:", err);
      const errorObject = err as { message?: string };
      setStatus("error");
      setErrorMessage(
        errorObject.message || "An error occurred while submitting your application. Please try again."
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Page Header */}
      <section className="py-16 md:py-24 text-center bg-cream">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-forest tracking-tight">
            Bring more customers to your door
          </h1>
          <p className="mt-6 text-lg md:text-xl text-warm-gray font-sans leading-relaxed">
            Host a Pup Pod at your retail location. Increase foot traffic, build customer goodwill, and earn revenue share.
          </p>
        </div>
      </section>

      {/* 2. Value Proposition Grid */}
      <section className="py-20 md:py-28 bg-warm-gray-light/10 border-y border-warm-gray-light/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl font-bold text-ink tracking-tight">
              Why host a Pup Pod?
            </h2>
            <p className="mt-4 text-base text-warm-gray">
              Partnering with us benefits your customer experience and your bottom line.
            </p>
          </div>

          <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {valueProps.map((prop, idx) => (
                <div
                  key={idx}
                  className="flex flex-col bg-cream border border-warm-gray-light/40 p-8 rounded-custom-card shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="rounded-lg bg-forest/10 p-3 w-fit mb-6">
                    {prop.icon}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-ink mb-3">
                    {prop.title}
                  </h3>
                  <p className="text-sm text-ink/80 leading-relaxed font-sans flex-grow">
                    {prop.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. How hosting works - 3-step strip */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl font-bold text-ink tracking-tight">
              A frictionless onboarding process
            </h2>
            <p className="mt-4 text-base text-warm-gray">
              We handle the logistics so you can focus on running your business.
            </p>
          </div>

          <ProcessStrip steps={hostSteps} />
        </div>
      </section>

      {/* 4. Host Dashboard Preview Section */}
      <section className="py-20 md:py-28 bg-warm-gray-light/10 border-t border-warm-gray-light/40">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Column: Text & Features list */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-ink tracking-tight mb-6">
                Host Dashboard Analytics
              </h2>
              <p className="text-base text-ink/80 leading-relaxed font-sans mb-8">
                Every business partner receives private access to our custom host portal. Track usage patterns, verify financial performance, and push tailored co-marketing messages directly to dog owners in your vicinity.
              </p>
              
              <ul className="space-y-4">
                {dashboardFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-x-3 text-sm font-medium text-ink/90 font-sans">
                    <span className="flex-shrink-0 rounded-full bg-forest/10 p-1.5">
                      {feat.icon}
                    </span>
                    {feat.label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Mini Dashboard visualization */}
            <div className="bg-cream border border-warm-gray-light/60 p-8 rounded-custom-card shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-forest/5 rounded-full -mr-8 -mt-8" />
              
              <div className="flex items-center justify-between pb-4 border-b border-warm-gray-light/40 mb-6">
                <span className="text-xs font-bold text-forest tracking-wider uppercase font-sans">
                  Live occupancy
                </span>
                <span className="inline-flex items-center rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-semibold text-forest">
                  2 / 3 Active
                </span>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-warm-gray mb-1">
                    <span>Weekly check-ins</span>
                    <span className="font-bold text-ink">142 visits</span>
                  </div>
                  <div className="w-full bg-warm-gray-light/40 h-2 rounded-full overflow-hidden">
                    <div className="bg-forest h-full rounded-full" style={{ width: "75%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-warm-gray mb-1">
                    <span>Average stay duration</span>
                    <span className="font-bold text-ink">34 minutes</span>
                  </div>
                  <div className="w-full bg-warm-gray-light/40 h-2 rounded-full overflow-hidden">
                    <div className="bg-terracotta h-full rounded-full" style={{ width: "60%" }} />
                  </div>
                </div>

                <div className="pt-4 border-t border-warm-gray-light/40 flex items-center justify-between">
                  <div className="text-left">
                    <span className="block text-[10px] text-warm-gray font-sans uppercase">
                      Est. revenue share (MTD)
                    </span>
                    <span className="text-xl font-serif font-bold text-ink">
                      $412.50
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-forest underline cursor-default">
                    View payouts
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Business Signup / Inquiry Form */}
      <section id="partner-form" className="py-20 md:py-28 bg-cream border-t border-warm-gray-light/40">
        <div className="mx-auto max-w-md px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-ink tracking-tight">
            Apply to Host a Pod
          </h2>
          <p className="mt-4 text-base text-warm-gray leading-relaxed max-w-sm mx-auto mb-8">
            Tell us about your business. We will reach out to discuss dimensions, power supply, and compatibility.
          </p>

          {status === "success" ? (
            <div className="bg-forest/5 border border-forest/20 p-8 rounded-custom-card flex flex-col items-center animate-fadeIn">
              <CheckCircle2 className="h-12 w-12 text-forest mb-4" />
              <h3 className="font-serif text-xl font-bold text-ink mb-2">
                Application Received!
              </h3>
              <p className="text-sm text-ink/80 font-sans leading-relaxed">
                Thank you for your interest in hosting a Pup Pod. A member of our partnership team will contact you within two business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="text-left space-y-4">
              
              {/* Honeypot field */}
              <input
                type="text"
                name="b_inquiry_hp"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <label htmlFor="businessName" className="block text-sm font-semibold text-ink mb-1 font-sans">
                  Business Name
                </label>
                <input
                  type="text"
                  id="businessName"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  disabled={status === "loading"}
                  required
                  placeholder="e.g. Blue Bottle Coffee"
                  className="w-full px-4 py-2.5 rounded-custom-btn border border-warm-gray-light bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent transition-all disabled:opacity-50"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1 font-sans">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "loading"}
                  required
                  placeholder="e.g. manager@retailer.com"
                  className="w-full px-4 py-2.5 rounded-custom-btn border border-warm-gray-light bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent transition-all disabled:opacity-50"
                />
              </div>

              {status === "error" && (
                <div className="text-xs text-terracotta font-semibold mt-2">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full inline-flex items-center justify-center rounded-custom-btn bg-forest px-6 py-3.5 text-base font-semibold text-cream shadow-sm hover:bg-forest-hover transition-all disabled:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest duration-300"
              >
                {status === "loading" ? "Submitting..." : "Apply to Host a Pod"}
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}
