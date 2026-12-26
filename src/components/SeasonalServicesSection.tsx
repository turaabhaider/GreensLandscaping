import React from "react";
import { ArrowRight, Sun, Snowflake } from "lucide-react";

const SeasonalServicesSection: React.FC = () => {
  return (
    <section id="seasonal" className="py-24 bg-[#F8F7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#638B48] font-bold">
            Year-Round Coverage
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#183D2B]">
            Seasonal Services
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Spring & Summer */}
          <article className="group relative rounded-[2rem] overflow-hidden bg-[#183D2B] text-white min-h-[420px] flex flex-col justify-end p-8 shadow-card">
            <img
              src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=80"
              alt="Spring and summer lawn care and landscaping"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B] via-[#183D2B]/65 to-transparent" />
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#638B48] text-white text-xs font-bold">
                <Sun size={14} /> Spring &amp; Summer
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-medium">
                Growth, Color &amp; Outdoor Living
              </h3>
              <p className="text-sm text-[#F8F7F0]/85 leading-relaxed">
                Mowing, mulching, hydro-seeding, landscaping, and outdoor
                transformations to keep lawns lush and patios ready.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F8F7F0] text-[#183D2B] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#638B48] hover:text-white transition-colors group/btn"
              >
                Book Spring &amp; Summer Care
                <ArrowRight
                  size={15}
                  className="group-hover/btn:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </article>

          {/* Fall & Winter */}
          <article className="group relative rounded-[2rem] overflow-hidden bg-[#242B26] text-white min-h-[420px] flex flex-col justify-end p-8 shadow-card">
            <img
              src="https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1200&q=80"
              alt="Fall and winter property maintenance and snow plowing"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#242B26] via-[#242B26]/65 to-transparent" />
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D8D0C2] text-[#183D2B] text-xs font-bold">
                <Snowflake size={14} /> Fall &amp; Winter
              </div>
              <h3 className="text-3xl sm:text-4xl font-serif font-medium">
                Prep, Plowing &amp; Ice Control
              </h3>
              <p className="text-sm text-[#F8F7F0]/85 leading-relaxed">
                Seasonal property maintenance, snow plowing, pre-salting, and
                ice melt applications for safer access all winter.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#638B48] text-white text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#F8F7F0] hover:text-[#183D2B] transition-colors group/btn"
              >
                Request Winter Coverage
                <ArrowRight
                  size={15}
                  className="group-hover/btn:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default SeasonalServicesSection;