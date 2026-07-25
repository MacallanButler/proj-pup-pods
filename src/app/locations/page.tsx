import React from "react";
import Link from "next/link";

// Seattle SVG Illustration
const SeattleSkyline: React.FC = () => (
  <svg viewBox="0 0 400 200" className="w-full h-48 bg-[#FAF7F2] border-b border-warm-gray-light/40" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Seattle elements: Space needle, mountains, rain clouds */}
    <rect width="400" height="200" fill="#EBE7E0" opacity="0.4" />
    <path d="M 0 200 L 80 140 L 150 170 L 250 120 L 320 160 L 400 200 Z" fill="#FAF7F2" opacity="0.6" />
    
    {/* Rain lines */}
    <line x1="80" y1="30" x2="70" y2="50" stroke="#8C8479" strokeWidth="1" opacity="0.4" />
    <line x1="120" y1="20" x2="110" y2="40" stroke="#8C8479" strokeWidth="1" opacity="0.4" />
    <line x1="280" y1="40" x2="270" y2="60" stroke="#8C8479" strokeWidth="1" opacity="0.4" />
    <line x1="320" y1="30" x2="310" y2="50" stroke="#8C8479" strokeWidth="1" opacity="0.4" />
    
    {/* Space Needle outline */}
    <g transform="translate(180, 50)" stroke="#3F5D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="20" y1="120" x2="20" y2="40" strokeWidth="3" />
      <line x1="10" y1="120" x2="20" y2="50" />
      <line x1="30" y1="120" x2="20" y2="50" />
      <path d="M 5 40 Q 20 25 35 40 Z" fill="#3F5D48" fillOpacity="0.2" />
      <ellipse cx="20" cy="40" rx="20" ry="6" fill="#FAF7F2" />
      <line x1="20" y1="25" x2="20" y2="5" />
    </g>
    
    {/* City blocks silhouettes */}
    <rect x="30" y="130" width="40" height="70" fill="#FAF7F2" stroke="#8C8479" strokeWidth="1.5" />
    <rect x="90" y="110" width="50" height="90" fill="#FAF7F2" stroke="#8C8479" strokeWidth="1.5" />
    <rect x="250" y="120" width="45" height="80" fill="#FAF7F2" stroke="#8C8479" strokeWidth="1.5" />
    <rect x="310" y="140" width="50" height="60" fill="#FAF7F2" stroke="#8C8479" strokeWidth="1.5" />
  </svg>
);

// Austin SVG Illustration
const AustinSkyline: React.FC = () => (
  <svg viewBox="0 0 400 200" className="w-full h-48 bg-[#FAF7F2] border-b border-warm-gray-light/40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#EBE7E0" opacity="0.4" />
    
    {/* Sun */}
    <circle cx="310" cy="60" r="30" fill="#C97C5D" opacity="0.2" />
    
    {/* Hills */}
    <path d="M 0 200 Q 120 150 240 180 T 400 200 Z" fill="#FAF7F2" opacity="0.6" />
    
    {/* Cactus */}
    <g transform="translate(40, 140)" stroke="#3F5D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="10" y1="30" x2="10" y2="0" strokeWidth="3" />
      <path d="M 10 10 H 20 V 0" />
      <path d="M 10 18 H 0 V 8" />
    </g>

    {/* Austin buildings */}
    <g stroke="#8C8479" strokeWidth="1.5" fill="#FAF7F2">
      {/* Frost Bank Tower style */}
      <path d="M 170 200 L 170 110 L 180 80 L 190 60 L 200 80 L 210 110 L 210 200 Z" />
      <line x1="190" y1="60" x2="190" y2="200" stroke="#8C8479" strokeWidth="1" strokeDasharray="3 3" />
      
      {/* Other buildings */}
      <rect x="100" y="110" width="40" height="90" />
      <rect x="235" y="90" width="55" height="110" />
      <rect x="300" y="130" width="40" height="70" />
    </g>
  </svg>
);

// Vancouver SVG Illustration
const VancouverSkyline: React.FC = () => (
  <svg viewBox="0 0 400 200" className="w-full h-48 bg-[#FAF7F2] border-b border-warm-gray-light/40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="200" fill="#EBE7E0" opacity="0.4" />
    
    {/* Mountain ranges */}
    <path d="M 0 200 L 100 80 L 180 130 L 280 60 L 400 200 Z" fill="#FAF7F2" stroke="#8C8479" strokeWidth="1.5" />
    <path d="M 80 200 L 160 120 L 220 150 L 320 90 L 400 200 Z" fill="#FAF7F2" opacity="0.5" />
    
    {/* Fir trees */}
    <g transform="translate(30, 130)" fill="#3F5D48" fillOpacity="0.3" stroke="#3F5D48" strokeWidth="1">
      <polygon points="10,0 0,20 20,20" />
      <polygon points="10,10 2,30 18,30" />
      <rect x="8" y="30" width="4" height="10" fill="#8C8479" />
    </g>
    <g transform="translate(340, 120)" fill="#3F5D48" fillOpacity="0.3" stroke="#3F5D48" strokeWidth="1">
      <polygon points="10,0 0,20 20,20" />
      <polygon points="10,10 2,30 18,30" />
      <rect x="8" y="30" width="4" height="10" fill="#8C8479" />
    </g>

    {/* Modern skyline blocks */}
    <rect x="110" y="130" width="45" height="70" fill="#FAF7F2" stroke="#8C8479" strokeWidth="1.5" />
    <rect x="175" y="110" width="50" height="90" fill="#FAF7F2" stroke="#8C8479" strokeWidth="1.5" />
    <rect x="240" y="125" width="40" height="75" fill="#FAF7F2" stroke="#8C8479" strokeWidth="1.5" />
  </svg>
);

export default function Locations() {
  const cities = [
    {
      name: "Seattle, WA",
      illustration: <SeattleSkyline />,
      description:
        "Known for its high frequency of precipitation and strong index of pet spending per capita, Seattle is our prime launching ground.",
      badge: "Planned Pilot Location",
    },
    {
      name: "Austin, TX",
      illustration: <AustinSkyline />,
      description:
        "With extreme heat exposure during the summer months, Austin retail shoppers need a climate-controlled solution to keep their dogs safe.",
      badge: "Planned Pilot Location",
    },
    {
      name: "Vancouver, BC",
      illustration: <VancouverSkyline />,
      description:
        "High precipitation volumes and a deeply dog-friendly urban culture make Vancouver an ideal fit for our international pilot program.",
      badge: "Planned Pilot Location",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Page Header */}
      <section className="py-16 md:py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink tracking-tight">
            Where we&apos;re headed
          </h1>
          <p className="mt-6 text-lg md:text-xl text-warm-gray font-sans leading-relaxed">
            Pup Pods are launching first in select cities. Review our upcoming pilot program locations below.
          </p>
        </div>
      </section>

      {/* 2. City Cards Grid */}
      <section className="py-12 md:py-16 bg-warm-gray-light/10 border-t border-warm-gray-light/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
            {cities.map((city, idx) => (
              <div
                key={idx}
                className="flex flex-col bg-cream border border-warm-gray-light/40 rounded-custom-card overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* SVG Skyline Top */}
                {city.illustration}
                
                {/* Content */}
                <div className="p-8 flex flex-col flex-grow text-left">
                  {/* Status Badge */}
                  <div className="mb-4">
                    <span className="inline-flex items-center rounded-full border border-terracotta px-3 py-1 text-xs font-semibold text-terracotta font-sans">
                      {city.badge}
                    </span>
                  </div>
                  
                  {/* City Name */}
                  <h3 className="font-serif text-2xl font-bold text-ink mb-4">
                    {city.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm text-ink/80 leading-relaxed font-sans flex-grow">
                    {city.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Closing Text Block & CTA */}
      <section className="py-20 md:py-28 bg-cream border-t border-warm-gray-light/40">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-ink tracking-tight">
            Don&apos;t see your city?
          </h2>
          <p className="mt-4 text-base md:text-lg text-warm-gray leading-relaxed max-w-xl mx-auto">
            We are actively assessing municipal ordinances and partner networks. Join the waitlist to vote for your city and get notified when we launch nearby.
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
      </section>

    </div>
  );
}
