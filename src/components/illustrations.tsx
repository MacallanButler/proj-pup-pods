import React from "react";

// Home Hero Illustration
export const HeroIllustration: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 500 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto max-w-md mx-auto ${props.className || ""}`}
    {...props}
  >
    {/* Abstract Background Shapes */}
    <circle cx="180" cy="220" r="120" fill="#EBE7E0" opacity="0.6" />
    <path
      d="M320 120 C380 120, 420 180, 400 240 C380 300, 280 320, 260 280 C240 240, 260 120, 320 120 Z"
      fill="#FAF7F2"
      stroke="#EBE7E0"
      strokeWidth="2"
    />
    <circle cx="340" cy="180" r="40" fill="#C97C5D" opacity="0.15" />
    
    {/* Pod Structure Outline */}
    <rect
      x="120"
      y="100"
      width="260"
      height="220"
      rx="24"
      stroke="#3F5D48"
      strokeWidth="4"
      fill="#FAF7F2"
      fillOpacity="0.9"
      className="drop-shadow-sm"
    />
    
    {/* Pod Glass Partition / Frame */}
    <path
      d="M144 100 H356 C369.255 100 380 110.745 380 124 V180 H120 V124 C120 110.745 130.745 100 144 100 Z"
      fill="#3F5D48"
      fillOpacity="0.05"
      stroke="#3F5D48"
      strokeWidth="2"
      strokeDasharray="4 4"
    />
    
    {/* Control Panel / Indicator lights */}
    <circle cx="150" cy="130" r="6" fill="#3F5D48" />
    <circle cx="170" cy="130" r="6" fill="#C97C5D" />
    <line x1="190" y1="130" x2="240" y2="130" stroke="#8C8479" strokeWidth="2" strokeLinecap="round" />
    
    {/* Climate Control Badge */}
    <rect x="290" y="120" width="70" height="20" rx="10" fill="#3F5D48" fillOpacity="0.1" />
    <text x="325" y="134" fill="#3F5D48" fontSize="10" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
      68°F • SAFE
    </text>

    {/* Cozy Minimalist Dog Outline inside the Pod */}
    <g transform="translate(195, 175)" stroke="#2B2622" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* Dog Body / Pose */}
      <path d="M20 70 C10 70, 0 60, 0 45 C0 30, 15 25, 30 25 C45 25, 70 30, 80 40 C90 50, 90 70, 75 70 Z" fill="#8C8479" fillOpacity="0.1" />
      {/* Dog Head */}
      <path d="M65 25 C65 15, 75 10, 85 20 C90 25, 95 30, 95 35 C95 42, 85 45, 75 42 Z" fill="#FAF7F2" />
      {/* Ear */}
      <path d="M70 18 C65 10, 60 15, 63 22 Z" fill="#2B2622" />
      {/* Dog Tail */}
      <path d="M5 45 C-10 40, -12 25, -5 20" strokeWidth="2" />
      {/* Collar */}
      <path d="M67 33 C70 37, 74 38, 77 35" stroke="#C97C5D" strokeWidth="4" />
      {/* Closed Sleepy Eye */}
      <path d="M83 26 Q86 28 89 26" strokeWidth="2" />
      {/* Nose */}
      <circle cx="94" cy="35" r="2.5" fill="#2B2622" />
    </g>

    {/* UVC Sterilization Indicator / Clean Rays */}
    <path d="M150 220 L160 210 M150 205 L155 200" stroke="#3F5D48" strokeWidth="2" strokeLinecap="round" />
    <path d="M350 220 L340 210 M350 205 L345 200" stroke="#3F5D48" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Step 1: Open app & map (How It Works)
export const StepOneIllustration: React.FC = () => (
  <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="80" fill="#FAF7F2" stroke="#EBE7E0" strokeWidth="2" />
    <circle cx="100" cy="100" r="50" fill="#3F5D48" fillOpacity="0.05" />
    
    {/* Map Grid Lines */}
    <line x1="50" y1="100" x2="150" y2="100" stroke="#EBE7E0" strokeWidth="2" />
    <line x1="100" y1="50" x2="100" y2="150" stroke="#EBE7E0" strokeWidth="2" />
    <path d="M65 70 C90 85, 110 85, 135 70" stroke="#EBE7E0" strokeWidth="2" strokeLinecap="round" />
    <path d="M65 130 C90 115, 110 115, 135 130" stroke="#EBE7E0" strokeWidth="2" strokeLinecap="round" />
    
    {/* Map Pins */}
    <circle cx="70" cy="90" r="5" fill="#8C8479" />
    <circle cx="130" cy="120" r="5" fill="#8C8479" />
    
    {/* Active Target Pin */}
    <g transform="translate(100, 95)">
      {/* Pulse Effect */}
      <circle cx="0" cy="-15" r="18" stroke="#C97C5D" strokeWidth="1.5" opacity="0.4" className="animate-ping" style={{ transformOrigin: "0px -15px" }} />
      {/* Pin Shape */}
      <path d="M12 -15 C12 -6, 0 10, 0 10 C0 10, -12 -6, -12 -15 C-12 -22, -6 -27, 0 -27 C6 -27, 12 -22, 12 -15 Z" fill="#C97C5D" />
      <circle cx="0" cy="-15" r="4" fill="#FAF7F2" />
    </g>

    {/* Phone Outline overlay */}
    <rect x="35" y="45" width="50" height="90" rx="10" stroke="#3F5D48" strokeWidth="3" fill="#FAF7F2" fillOpacity="0.9" />
    <line x1="53" y1="50" x2="67" y2="50" stroke="#3F5D48" strokeWidth="2" strokeLinecap="round" />
    <circle cx="60" cy="123" r="5" stroke="#3F5D48" strokeWidth="1.5" />
    <circle cx="60" cy="85" r="8" fill="#3F5D48" />
    <path d="M60 85 L60 97" stroke="#3F5D48" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Step 2: Reserve & QR (How It Works)
export const StepTwoIllustration: React.FC = () => (
  <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="80" fill="#FAF7F2" stroke="#EBE7E0" strokeWidth="2" />
    
    {/* Calendar / Ticket background element */}
    <rect x="70" y="50" width="80" height="100" rx="12" fill="#8C8479" fillOpacity="0.1" stroke="#8C8479" strokeWidth="1.5" />
    <circle cx="110" cy="65" r="6" fill="#8C8479" opacity="0.3" />
    <line x1="85" y1="85" x2="135" y2="85" stroke="#8C8479" strokeWidth="2" strokeDasharray="3 3" />
    <line x1="85" y1="105" x2="120" y2="105" stroke="#8C8479" strokeWidth="2" />
    <line x1="85" y1="120" x2="110" y2="120" stroke="#8C8479" strokeWidth="2" />

    {/* Phone Outline (Front & Center) */}
    <g transform="translate(10, 0)">
      <rect x="40" y="40" width="60" height="110" rx="12" stroke="#3F5D48" strokeWidth="3" fill="#FAF7F2" />
      <line x1="62" y1="46" x2="78" y2="46" stroke="#3F5D48" strokeWidth="2" strokeLinecap="round" />
      <circle cx="70" cy="138" r="4" fill="#3F5D48" />

      {/* QR Code Graphic inside phone screen */}
      <g transform="translate(52, 60)" stroke="#3F5D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Top-Left Corner Box */}
        <rect x="0" y="0" width="10" height="10" strokeWidth="2" />
        <rect x="3" y="3" width="4" height="4" fill="#3F5D48" />
        
        {/* Top-Right Corner Box */}
        <rect x="24" y="0" width="10" height="10" strokeWidth="2" />
        <rect x="27" y="3" width="4" height="4" fill="#3F5D48" />

        {/* Bottom-Left Corner Box */}
        <rect x="0" y="24" width="10" height="10" strokeWidth="2" />
        <rect x="3" y="27" width="4" height="4" fill="#3F5D48" />

        {/* Random QR Pixels */}
        <path d="M16 2 L20 2 M16 6 L16 10 H20 M24 16 L24 20 M28 28 H34 M16 20 H20 V24" />
        <rect x="14" y="14" width="6" height="6" fill="#C97C5D" stroke="none" />
      </g>
      
      {/* Active Checkmark Alert Badge */}
      <circle cx="100" cy="115" r="16" fill="#C97C5D" />
      <path d="M93 115 L98 120 L108 110" stroke="#FAF7F2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

// Step 3: Check-in & Comfort (How It Works)
export const StepThreeIllustration: React.FC = () => (
  <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="80" fill="#FAF7F2" stroke="#EBE7E0" strokeWidth="2" />

    {/* Cozy climate den outline */}
    <rect x="40" y="55" width="120" height="90" rx="16" stroke="#3F5D48" strokeWidth="3" fill="#FAF7F2" />
    <path d="M40 85 H160" stroke="#3F5D48" strokeWidth="1.5" strokeDasharray="3 3" />
    
    {/* Webcam Lens icon inside pod */}
    <circle cx="55" cy="70" r="6" fill="#8C8479" />
    <circle cx="55" cy="70" r="2" fill="#FAF7F2" />
    
    {/* Climate indicator */}
    <rect x="110" y="62" width="40" height="16" rx="8" fill="#3F5D48" fillOpacity="0.1" />
    <circle cx="118" cy="70" r="3" fill="#3F5D48" />
    <line x1="126" y1="70" x2="142" y2="70" stroke="#3F5D48" strokeWidth="1.5" strokeLinecap="round" />

    {/* Calm dog resting inside */}
    <g transform="translate(75, 95)" stroke="#2B2622" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M10 35 C5 35, 0 30, 0 22 C0 15, 8 12, 15 12 C22 12, 35 15, 40 20 C45 25, 45 35, 37 35 Z" fill="#8C8479" fillOpacity="0.15" />
      <path d="M32 12 C32 7, 37 5, 42 10 C45 12, 47 15, 47 18 Q42 22 37 21 Z" fill="#FAF7F2" />
      {/* Sleepy eye */}
      <path d="M41 13 Q43 14 45 13" strokeWidth="1.5" />
      {/* Nose */}
      <circle cx="47" cy="18" r="1.5" fill="#2B2622" />
    </g>

    {/* Warm climate breeze waves */}
    <path d="M90 40 Q95 35 100 40 T110 40" stroke="#C97C5D" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M95 47 Q100 42 105 47 T115 47" stroke="#C97C5D" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Step 4: Pick up & Dry (How It Works)
export const StepFourIllustration: React.FC = () => (
  <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="80" fill="#FAF7F2" stroke="#EBE7E0" strokeWidth="2" />

    {/* Raincloud showing outside weather */}
    <g transform="translate(115, 45)" stroke="#8C8479" strokeWidth="1.5" strokeLinecap="round" fill="none">
      <path d="M10 20 C5 20, 0 15, 3 10 C6 5, 15 3, 20 7 C25 2, 35 5, 35 10 C40 10, 42 15, 38 20 Z" fill="#8C8479" fillOpacity="0.1" />
      <line x1="10" y1="26" x2="6" y2="32" />
      <line x1="20" y1="26" x2="16" y2="32" />
      <line x1="30" y1="26" x2="26" y2="32" />
    </g>

    {/* Dog walking out, dry and happy */}
    <g transform="translate(45, 90)" stroke="#2B2622" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* Dog Body */}
      <path d="M15 35 C10 32, 5 22, 10 15 C15 8, 30 10, 45 10 C55 10, 65 13, 70 20 C75 25, 72 35, 60 35 Z" fill="#8C8479" fillOpacity="0.15" />
      {/* Head */}
      <path d="M60 12 C62 5, 72 5, 75 10 C78 13, 82 17, 78 22 C74 25, 68 25, 64 22 Z" fill="#FAF7F2" />
      {/* Ear */}
      <path d="M60 8 C57 3, 53 6, 56 12 Z" fill="#2B2622" />
      {/* Eye (Happy dot) */}
      <circle cx="71" cy="14" r="1.5" fill="#2B2622" />
      {/* Wagging Tail */}
      <path d="M8 15 Q-2 10 3 0" stroke="#C97C5D" strokeWidth="2" />
      {/* Legs */}
      <line x1="20" y1="35" x2="20" y2="48" />
      <line x1="30" y1="35" x2="33" y2="48" />
      <line x1="50" y1="35" x2="48" y2="48" />
      <line x1="60" y1="35" x2="62" y2="48" />
    </g>

    {/* Phone Notification overlay in the background/side */}
    <g transform="translate(25, 45)">
      <rect x="0" y="0" width="55" height="40" rx="8" fill="#3F5D48" className="drop-shadow-md" />
      <text x="27.5" y="18" fill="#FAF7F2" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
        PUP PODS
      </text>
      <text x="27.5" y="28" fill="#EBE7E0" fontSize="8" fontFamily="sans-serif" textAnchor="middle">
        Ready for Pickup!
      </text>
      {/* Small green dot indicator */}
      <circle cx="8" cy="8" r="2.5" fill="#C97C5D" />
    </g>
  </svg>
);
