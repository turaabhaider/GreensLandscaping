import React from "react";
import { ArrowRight, Snowflake, Sun } from "lucide-react";

const SPRING_SUMMER_ITEMS = [
  "Routine & One-Time Mowing",
  "Bed Edging & Mulching",
  "Hydro-Seeding & Turf Prep",
  "Hardscape & Patio Builds",
];

const FALL_WINTER_ITEMS = [
  "Fall Leaf & Bed Cleanups",
  "Commercial & Drive Snow Plowing",
  "Pre-Salting Applications",
  "Ice Melt Treatments",
];

const SeasonalServicesSection: React.FC = () => {
  return (
    <section id="seasonal" className="py-24 bg-[#183D2B] text-[#F8F7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.24em] text-[#638B48] font-bold">
              Year-Round Coverage
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-white">
              Seasonal Services
            </h2>
          </div>
          <p className="text-sm text-[#D8D0C2] max-w-md">
            Built to transition seamlessly from peak Middle Tennessee growth to
            winter access control.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Spring & Summer */}
          <article className="group rounded-[2rem] bg-[#F8F7F0] text-[#242B26] overflow-hidden shadow-card flex flex-col">
            <div className="relative h-60 overflow-hidden bg-[#183D2B]">
              <img
                src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=80"
                alt="Spring and summer lawn care and landscaping"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B]/75 via-transparent to-transparent" />
              <span className="inline-flex items-center gap-2 absolute bottom-4 left-6 px-3.5 py-1.5 rounded-full bg-[#638B48] text-white text-xs font-bold shadow-sm">
                <Sun size={14} /> Spring &amp; Summer
              </span>
            </div>

            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3 className="text-3xl font-serif font-semibold text-[#183D2B]">
                  Growth, Color &amp; Outdoor Living
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#242B26]/85">
                  {SPRING_SUMMER_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="px-3.5 py-2.5 rounded-xl bg-white border greens-line font-medium"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#183D2B] text-[#F8F7F0] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#638B48] transition-colors group/btn"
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
          <article className="group rounded-[2rem] bg-[#242B26] text-[#F8F7F0] border border-white/15 overflow-hidden shadow-card flex flex-col">
            <div className="relative h-60 overflow-hidden bg-[#183D2B]">
              <img
                src="https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1200&q=80"
                alt="Fall and winter property maintenance and snow plowing"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#242B26]/80 via-transparent to-transparent" />
              <span className="inline-flex items-center gap-2 absolute bottom-4 left-6 px-3.5 py-1.5 rounded-full bg-[#D8D0C2] text-[#183D2B] text-xs font-bold shadow-sm">
                <Snowflake size={14} /> Fall &amp; Winter
              </span>
            </div>

            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3 className="text-3xl font-serif font-semibold text-white">
                  Prep, Plowing &amp; Ice Control
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#F8F7F0]/90">
                  {FALL_WINTER_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 font-medium"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#638B48] text-white text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#F8F7F0] hover:text-[#183D2B] transition-colors group/btn"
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