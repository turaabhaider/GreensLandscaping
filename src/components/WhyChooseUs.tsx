import React from "react";
import { Layers, Wrench, Building2, Calendar } from "lucide-react";
import { WHY_CHOOSE_CARDS } from "../data/greensLandscapingData";

const ICONS = [Layers, Wrench, Building2, Calendar];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-white border-y greens-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#638B48] font-bold">
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#183D2B]">
            Why Choose GreensLandscaping?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_CARDS.map((card, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={card.title}
                className="rounded-3xl bg-[#F8F7F0] border greens-line p-6 shadow-soft space-y-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#183D2B] text-[#638B48] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-[#183D2B]">
                  {card.title}
                </h3>
                <p className="text-sm text-[#242B26]/75 leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;