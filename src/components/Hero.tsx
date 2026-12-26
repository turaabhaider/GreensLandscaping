import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";
import { BUSINESS_INFO } from "../data/greensLandscapingData";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden bg-[#183D2B] text-[#F8F7F0]"
    >
      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85"
        alt="Professionally landscaped modern residential property with lush grass and outdoor features"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#183D2B]/95 via-[#183D2B]/72 to-[#183D2B]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#183D2B]/90 via-transparent to-[#183D2B]/35"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-24 pb-12 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F7F0]/12 backdrop-blur-md border border-[#D8D0C2]/35 text-xs font-semibold text-[#F8F7F0]">
            <Building2 size={14} className="text-[#638B48]" />
            <span>Residential &amp; Commercial Landscaping</span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-[4.55rem] font-serif font-medium leading-[1.04] text-white">
            Transform Your Outdoors. Elevate Your Property.
          </h1>

          <p className="text-base sm:text-lg text-[#F8F7F0]/85 leading-relaxed max-w-xl">
            From professional lawn care to complete landscape transformations,
            we bring your outdoor vision to life throughout Nashville and Middle
            Tennessee.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#638B48] text-white text-sm font-bold hover:bg-[#F8F7F0] hover:text-[#183D2B] transition-colors shadow-soft group"
            >
              Request a Free Quote
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F8F7F0]/10 backdrop-blur-md border border-[#F8F7F0]/35 text-white text-sm font-semibold hover:bg-[#F8F7F0]/20 transition-colors"
            >
              Explore Our Services
            </a>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-white/15 bg-[#183D2B]/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#D8D0C2]">
          <span className="font-semibold text-white">
            {BUSINESS_INFO.name} · {BUSINESS_INFO.serviceArea}
          </span>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="font-bold text-white hover:text-[#638B48] transition-colors"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;