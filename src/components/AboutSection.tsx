import React from "react";
import { Check, ArrowRight } from "lucide-react";

const HIGHLIGHTS = [
  "Full-service lawn care",
  "Professional landscaping solutions",
  "Custom hardscaping projects",
  "Residential and commercial services",
  "Seasonal property maintenance",
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#F8F7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[2.25rem] overflow-hidden bg-white p-3 border greens-line shadow-card">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=80"
                alt="Landscaped outdoor living space and stone patio"
                loading="lazy"
                className="w-full h-[380px] sm:h-[460px] object-cover rounded-[1.75rem]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#638B48] font-bold">
              About GreensLandscaping
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#183D2B]">
              Complete Outdoor Care, From Start to Finish.
            </h2>
            <p className="text-base text-[#242B26]/80 leading-relaxed">
              GreensLandscaping is a full-service landscaping contractor offering
              everything from one-time mowing and routine lawn maintenance to
              complete outdoor renovations across Nashville and Middle
              Tennessee.
            </p>

            <ul className="space-y-3 pt-1">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#638B48]/15 text-[#183D2B] flex items-center justify-center shrink-0">
                    <Check size={14} />
                  </span>
                  <span className="text-sm font-semibold text-[#242B26]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#183D2B] text-[#F8F7F0] text-sm font-bold hover:bg-[#638B48] transition-colors shadow-soft group"
              >
                Request a Free Quote
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;