import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Compass, Layers } from "lucide-react";
import { SERVICES, type ServiceCardItem } from "../data/greensLandscapingData";

type CategoryFilter = "All" | ServiceCardItem["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Hardscaping & Outdoor Living",
  "Lawn Care & Maintenance",
  "Landscaping & Lawn Installation",
  "Winter Weather Services",
];

const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const signatureBuilds = SERVICES.filter((item) => item.featured);
  const filteredServices =
    activeCategory === "All"
      ? SERVICES.filter((item) => !item.featured)
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-[#F8F7F0] border-y greens-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b greens-line">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#638B48] font-bold">
              <Layers size={14} />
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
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    active
                      ? "bg-[#183D2B] text-[#F8F7F0] shadow-soft"
                      : "bg-white text-[#242B26] border greens-line hover:border-[#638B48]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Signature Hardscaping & Outdoor Living Spotlight (shown on All) */}
        {activeCategory === "All" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-bold text-[#183D2B]">
                <Compass size={15} className="text-[#638B48]" />
                <span>Signature Builds — Hardscaping &amp; Outdoor Living</span>
              </div>
              <span className="hidden sm:inline text-xs text-[#242B26]/60">
                Architectural transformations
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {signatureBuilds.map((service, idx) => (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group relative rounded-[2rem] overflow-hidden min-h-[320px] bg-[#183D2B] text-white flex flex-col justify-end p-7 shadow-card"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#183D2B] via-[#183D2B]/55 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="space-y-1.5 max-w-md">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#638B48] text-white text-[10px] uppercase tracking-[0.18em] font-bold">
                        0{idx + 1} · {service.category}
                      </span>
                      <h3 className="text-3xl font-serif font-medium text-white">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#F8F7F0]/85 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F8F7F0] text-[#183D2B] text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#638B48] hover:text-white transition-colors shrink-0"
                    >
                      Quote
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Clean Editorial Index Rows */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="rounded-[2rem] bg-white border greens-line shadow-soft divide-y greens-line overflow-hidden"
          >
            {filteredServices.map((service, idx) => (
              <div
                key={service.id}
                className="group p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:bg-[#F8F7F0]/80 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                  <span className="font-mono text-xs font-bold text-[#638B48] pt-1 sm:pt-0 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="w-20 h-16 sm:w-24 sm:h-16 rounded-2xl overflow-hidden bg-[#D8D0C2]/40 shrink-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#638B48]">
                      {service.category}
                    </p>
                    <h3 className="text-2xl font-serif font-semibold text-[#183D2B] leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#242B26]/75 max-w-2xl">
                      {service.description}
                    </p>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 self-start md:self-center px-5 py-2.5 rounded-full bg-[#183D2B] text-[#F8F7F0] text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#638B48] transition-colors shrink-0"
                >
                  Get a Free Quote
                  <ArrowUpRight size={14} />
                </a>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ServicesSection;