"use client";

import React, { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import supabase from "@/lib/supabase";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "duplicate" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot spam protection
    if (honeypot) {
      setStatus("success");
      return;
    }

    if (!email.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your email address.");
      return;
    }

    // Client-side email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const { error } = await supabase.from("waitlist_signups").insert([
        {
          email: email.trim().toLowerCase(),
        },
      ]);

      if (error) {
        // Unique violation code in Postgres/Supabase is usually '23505'
        if (error.code === "23505" || error.message?.includes("unique")) {
          setStatus("duplicate");
          return;
        }
        throw error;
      }

      setStatus("success");
      setEmail("");
    } catch (err: unknown) {
      console.error("Supabase waitlist insert error:", err);
      const errorObject = err as { message?: string; code?: string };
      // Double check if it was a unique violation that was missed
      if (errorObject.message?.includes("unique") || errorObject.code === "23505") {
        setStatus("duplicate");
      } else {
        setStatus("error");
        setErrorMessage(
          errorObject.message || "An error occurred. Please try again later."
        );
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Page Header */}
      <section className="py-20 md:py-32 text-center flex-grow flex items-center justify-center bg-cream">
        <div className="mx-auto max-w-md px-6 w-full">
          
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink tracking-tight mb-4">
            Be the first to know
          </h1>
          <p className="text-base md:text-lg text-warm-gray font-sans leading-relaxed mb-10 max-w-sm mx-auto">
            Join the waitlist to receive priority access, launch updates, and early-bird rates.
          </p>

          <div className="min-h-[220px]">
            {status === "success" && (
              <div className="bg-forest/5 border border-forest/20 p-8 rounded-custom-card flex flex-col items-center animate-fadeIn">
                <CheckCircle2 className="h-12 w-12 text-forest mb-4" />
                <h3 className="font-serif text-xl font-bold text-ink mb-2">
                  You&apos;re on the list!
                </h3>
                <p className="text-sm text-ink/80 font-sans leading-relaxed">
                  Thank you for signing up. We&apos;ll let you know the second Pup Pods launch in your area.
                </p>
              </div>
            )}

            {status === "duplicate" && (
              <div className="bg-forest/5 border border-forest/20 p-8 rounded-custom-card flex flex-col items-center animate-fadeIn">
                <ShieldCheck className="h-12 w-12 text-forest mb-4" />
                <h3 className="font-serif text-xl font-bold text-ink mb-2">
                  You&apos;re already on the list!
                </h3>
                <p className="text-sm text-ink/80 font-sans leading-relaxed">
                  We&apos;ve already registered your email address. Rest assured, you are fully queued for priority access.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 text-xs font-semibold text-forest underline hover:text-forest-hover"
                >
                  Register another email
                </button>
              </div>
            )}

            {(status === "idle" || status === "loading" || status === "error") && (
              <div className="bg-cream border border-warm-gray-light/60 p-8 rounded-custom-card shadow-sm text-left">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot Spam Protection Field */}
                  <input
                    type="text"
                    name="w_signup_hp"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div>
                    <label htmlFor="waitlist-email" className="block text-sm font-semibold text-ink mb-1 font-sans">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="waitlist-email"
                      required
                      disabled={status === "loading"}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-custom-btn border border-warm-gray-light bg-cream text-ink text-sm focus:outline-none focus:ring-2 focus:ring-forest focus:border-transparent transition-all disabled:opacity-50"
                    />
                  </div>

                  {status === "error" && (
                    <div className="text-xs text-terracotta font-semibold">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full inline-flex items-center justify-center rounded-custom-btn bg-forest px-6 py-3.5 text-base font-semibold text-cream shadow-sm hover:bg-forest-hover transition-all disabled:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest duration-300"
                  >
                    {status === "loading" ? "Joining..." : "Join Waitlist"}
                  </button>
                </form>

                <p className="mt-4 text-center text-xs text-warm-gray font-sans">
                  No spam, just launch updates.
                </p>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
