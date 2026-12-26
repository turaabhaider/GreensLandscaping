import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import {
  BUSINESS_INFO,
  NAV_LINKS,
  SERVICES,
} from "../data/greensLandscapingData";
import { FacebookIcon } from "./SocialIcons";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#183D2B] text-[#D8D0C2] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-3xl font-semibold text-white">
              {BUSINESS_INFO.name}
            </h3>
            <p className="text-sm text-[#D8D0C2]/85 leading-relaxed max-w-sm">
              Full-service lawn care, landscaping, hardscaping, and winter
              weather services across Nashville and Middle Tennessee.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-white">
              <MapPin size={14} className="text-[#638B48]" />
              {BUSINESS_INFO.serviceArea}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#638B48] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-[#638B48] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm mb-4">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-white hover:text-[#638B48]"
                >
                  <Phone size={15} /> {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2 text-white hover:text-[#638B48] break-all"
                >
                  <Mail size={15} className="shrink-0" /> {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#638B48] hover:text-white"
            >
              <FacebookIcon size={16} /> {BUSINESS_INFO.facebookLabel}
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
            reserved.
          </p>
          <p className="text-[#638B48]">
            Prototype by Dixio for GreensLandscaping
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;