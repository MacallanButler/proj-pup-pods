import React from "react";

interface Step {
  number: string;
  icon: React.ReactNode;
  label: string;
}

interface ProcessStripProps {
  steps: Step[];
}

const ProcessStrip: React.FC<ProcessStripProps> = ({ steps }) => {
  return (
    <div className="relative mx-auto max-w-5xl px-4 py-8">
      {/* Desktop Layout (Horizontal Strip) */}
      <div className="hidden md:flex justify-between items-start relative">
        {/* Connecting horizontal line */}
        <div className="absolute top-10 left-[10%] right-[10%] h-[2px] bg-warm-gray-light z-0" />

        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center text-center relative z-10 w-1/3 px-4 group">
            {/* Number badge & Icon container */}
            <div className="relative flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-cream border-2 border-forest flex items-center justify-center text-forest group-hover:border-terracotta group-hover:text-terracotta transition-all duration-300 shadow-sm">
                {step.icon}
              </div>
              <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-terracotta text-cream flex items-center justify-center text-xs font-bold font-serif shadow-sm">
                {step.number}
              </span>
            </div>
            
            {/* Label */}
            <h4 className="mt-5 font-serif text-lg font-semibold text-ink leading-snug">
              {step.label}
            </h4>
          </div>
        ))}
      </div>

      {/* Mobile Layout (Vertical Strip) */}
      <div className="flex md:hidden flex-col gap-y-10 relative pl-8">
        {/* Connecting vertical line */}
        <div className="absolute top-6 bottom-6 left-[23px] w-[2px] bg-warm-gray-light" />

        {steps.map((step, idx) => (
          <div key={idx} className="flex items-start gap-x-5 relative">
            {/* Number badge & Icon container */}
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-cream border-2 border-forest flex items-center justify-center text-forest shadow-sm">
                {/* Scale down icon size for mobile */}
                <div className="scale-75">
                  {step.icon}
                </div>
              </div>
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-terracotta text-cream flex items-center justify-center text-[10px] font-bold font-serif shadow-sm">
                {step.number}
              </span>
            </div>

            {/* Label */}
            <div className="pt-2">
              <h4 className="font-serif text-base font-semibold text-ink">
                {step.label}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessStrip;
