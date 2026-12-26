import React from "react";
import { ThumbsUp, ExternalLink } from "lucide-react";
import { BUSINESS_INFO } from "../data/greensLandscapingData";
import { FacebookIcon } from "./SocialIcons";

const ReviewsFacebookSection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b greens-line">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="rounded-[2rem] bg-[#F8F7F0] border greens-line p-8 sm:p-12 shadow-soft flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#638B48]/15 text-[#183D2B] text-xs font-bold">
              <ThumbsUp size={14} className="text-[#638B48]" />
              <span>Verified Reputation</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-medium text-[#183D2B]">
              {BUSINESS_INFO.recommendationLabel}
            </h2>
            <p className="text-sm text-[#242B26]/75 max-w-xl">
              Follow GreensLandscaping on Facebook for recent lawn care runs,
              hardscape builds, and seasonal updates across Middle Tennessee.
            </p>
          </div>

          <a
            href={BUSINESS_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#183D2B] text-white text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#638B48] transition-colors shrink-0 shadow-soft"
          >
            <FacebookIcon size={17} />
            Explore Facebook
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsFacebookSection;