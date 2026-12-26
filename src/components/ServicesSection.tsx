import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import { SERVICES, type ServiceCardItem } from "../data/greensLandscapingData";

const CATEGORIES: Array<"All" | ServiceCardItem["category"]> = [
  "All",
  "Hardscaping & Outdoor Living",
  "Lawn Care & Maintenance",
  "Landscaping & Lawn Installation",
  "Winter Weather Services",
];

const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const visibleServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-white border-y greens-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.24em] text-[#638B48] font-bold">
              Our Services
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#183D2B]">
              Lawn, Landscape, Hardscape &amp; Winter Care
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    active
                      ? "bg-[#183D2B] text-[#F8F7F0]"
                      : "bg-[#F8F7F0] text-[#242B26] border greens-line hover:border-[#638B48]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleServices.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.04 }}
              className={`group rounded-3xl overflow-hidden border shadow-soft hover:-translate-y-1.5 transition-all flex flex-col ${
                service.featured
                  ? "bg-[#183D2B] text-[#F8F7F0] border-[#638B48]/50"
                  : "bg-[#F8F7F0] text-[#242B26] greens-line"
              }`}
            >
              <div className="relative h-48 overflow-hidden bg-[#D8D0C2]/40">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {service.featured && (
                  <span className="inline-flex items-center gap-1.5 absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#638B48] text-white text-[10px] uppercase tracking-wider font-bold">
                    <Compass size={12} /> Signature Build
                  </span>
                )}
              </div>

              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div className="space-y-1.5">
                  <p
                    className={`text-[10px] uppercase tracking-[0.18em] font-bold ${
                      service.featured ? "text-[#D8D0C2]" : "text-[#638B48]"
                    }`}
                  >
                    {service.category}
                  </p>
                  <h3
                    className={`text-2xl font-serif font-semibold leading-snug ${
                      service.featured ? "text-white" : "text-[#183D2B]"
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      service.featured ? "text-[#F8F7F0]/80" : "text-[#242B26]/75"
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-bold pt-3 border-t ${
                    service.featured
                      ? "border-white/15 text-white hover:text-[#D8D0C2]"
                      : "greens-line text-[#183D2B] hover:text-[#638B48]"
                  }`}
                >
                  Get a Free Quote
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;