import React from "react";
import { MapPin, ExternalLink } from "lucide-react";
import { BUSINESS_INFO } from "../data/greensLandscapingData";

const MAP_QUERY = encodeURIComponent("Nashville, TN");
const MAP_EMBED_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&z=9&output=embed`;
const MAP_OPEN_SRC = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Nashville and Middle Tennessee"
)}`;

const ServiceAreasSection: React.FC = () => {
  return (
    <section id="areas" className="py-24 bg-[#183D2B] text-[#F8F7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#638B48] font-bold">
              Service Areas
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-white">
              Proudly Serving Nashville &amp; Middle Tennessee
            </h2>
            <p className="text-sm sm:text-base text-[#D8D0C2] leading-relaxed">
              Supporting homeowners and commercial properties across Nashville
              and surrounding Middle Tennessee communities year-round.
            </p>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/10 border border-white/15">
              <MapPin size={18} className="text-[#638B48] shrink-0" />
              <span className="text-sm font-semibold text-white">
                {BUSINESS_INFO.serviceArea}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-[#F8F7F0] p-3 shadow-card overflow-hidden">
              <div className="relative h-[400px] sm:h-[440px] rounded-[1.5rem] overflow-hidden bg-[#D8D0C2]/40">
                <iframe
                  title="GreensLandscaping Nashville and Middle Tennessee map"
                  src={MAP_EMBED_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-4 pt-4 pb-2 flex items-center justify-between gap-3 text-[#183D2B]">
                <span className="text-xs uppercase tracking-[0.16em] font-bold">
                  {BUSINESS_INFO.serviceArea}
                </span>
                <a
                  href={MAP_OPEN_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-bold hover:text-[#638B48]"
                >
                  Google Maps
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreasSection;