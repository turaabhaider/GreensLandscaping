import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import {
  GALLERY_PROJECTS,
  type GalleryProjectItem,
} from "../data/greensLandscapingData";

const GallerySection: React.FC = () => {
  const [selected, setSelected] = useState<GalleryProjectItem | null>(null);

  return (
    <section id="projects" className="py-24 bg-[#F8F7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#638B48] font-bold">
            Featured Projects
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#183D2B]">
            Landscaping &amp; Outdoor Living Gallery
          </h2>
          <p className="text-sm text-[#242B26]/70">
            Representative landscaping placeholders — swap with verified
            GreensLandscaping project photos as you publish.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_PROJECTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative w-full break-inside-avoid rounded-3xl overflow-hidden bg-[#D8D0C2]/30 shadow-soft text-left block"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                  item.tall ? "h-96" : "h-64"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B]/85 via-[#183D2B]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-5 text-white">
                <div className="self-end w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Expand size={15} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#D8D0C2] font-bold">
                    {item.category}
                  </span>
                  <p className="font-serif text-2xl leading-tight">
                    {item.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-[#183D2B]/90 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-card"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#183D2B] text-white flex items-center justify-center hover:bg-[#638B48] transition-colors"
              >
                <X size={18} />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-5 flex items-center justify-between">
                <p className="font-serif text-2xl text-[#183D2B] font-semibold">
                  {selected.title}
                </p>
                <span className="text-xs text-[#242B26]/65">
                  {selected.category}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;