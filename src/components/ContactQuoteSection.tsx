import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle2, ExternalLink } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "../data/greensLandscapingData";
import { FacebookIcon } from "./SocialIcons";

const ContactQuoteSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    propertyType: "Residential",
    service: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildEmailPayload = () => {
    const subject = `Free Quote Request: ${
      formData.service || "Outdoor Project"
    } — ${formData.name || "Client"}`;

    const bodyLines = [
      `Name: ${formData.name}`,
      `Phone/Text: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Property Type: ${formData.propertyType}`,
      `Service: ${formData.service || "Not specified"}`,
      "",
      "Project Description:",
      formData.description || "None",
    ];

    return { subject, body: bodyLines.join("\n") };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildEmailPayload();
    const mailtoUrl = `${BUSINESS_INFO.emailHref}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setLastMailtoUrl(mailtoUrl);
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const openGmailCompose = () => {
    const { subject, body } = buildEmailPayload();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      BUSINESS_INFO.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-24 bg-[#F8F7F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#638B48] font-bold">
              Contact &amp; Free Quote
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#183D2B]">
              Ready to Transform Your Outdoor Space?
            </h2>
            <p className="text-sm sm:text-base text-[#242B26]/80 leading-relaxed">
              Call, text, email, or submit your project details to prepare a
              no-backend quote draft for {BUSINESS_INFO.name}.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#183D2B] text-white text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#638B48] transition-colors"
              >
                <Phone size={15} />
                Call {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border greens-line text-[#183D2B] text-xs uppercase tracking-[0.15em] font-bold hover:border-[#183D2B] transition-colors"
              >
                <Mail size={15} />
                Email Us
              </a>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border greens-line">
                <MapPin size={18} className="text-[#183D2B] shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#638B48] font-bold">
                    Service Area
                  </p>
                  <p className="text-sm font-semibold text-[#183D2B]">
                    {BUSINESS_INFO.serviceArea}
                  </p>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-white border greens-line text-sm font-bold text-[#183D2B] hover:border-[#638B48] transition-colors"
              >
                <FacebookIcon size={17} />
                {BUSINESS_INFO.facebookLabel}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white border greens-line p-6 sm:p-10 shadow-soft">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#638B48]/20 text-[#183D2B] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-[#183D2B]">
                    Quote Draft Prepared
                  </h3>
                  <p className="text-sm text-[#242B26]/80 max-w-md mx-auto">
                    Your quote request is formatted for{" "}
                    <strong className="text-[#183D2B]">
                      {BUSINESS_INFO.email}
                    </strong>
                    .
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    {lastMailtoUrl && (
                      <a
                        href={lastMailtoUrl}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#183D2B] text-white text-sm font-semibold hover:bg-[#638B48]"
                      >
                        <Mail size={16} />
                        Open Mail App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={openGmailCompose}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8F7F0] border greens-line text-[#183D2B] text-sm font-semibold hover:border-[#183D2B]"
                    >
                      <ExternalLink size={16} />
                      Open in Gmail
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-5 py-2 rounded-full border greens-line text-xs uppercase tracking-wider font-bold text-[#183D2B]"
                  >
                    Edit / New Quote
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F7F0] border greens-line text-sm focus:outline-none focus:border-[#183D2B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Phone / Text *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="615-428-1936"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F7F0] border greens-line text-sm focus:outline-none focus:border-[#183D2B]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F7F0] border greens-line text-sm focus:outline-none focus:border-[#183D2B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Property Type *
                      </label>
                      <select
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F7F0] border greens-line text-sm focus:outline-none focus:border-[#183D2B]"
                      >
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#183D2B] mb-1.5">
                        Service *
                      </label>
                      <select
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F7F0] border greens-line text-sm focus:outline-none focus:border-[#183D2B]"
                      >
                        <option value="">Select service</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#183D2B] mb-1.5">
                      Project Description
                    </label>
                    <textarea
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe your yard, patio, hydro-seeding, or winter weather needs..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F7F0] border greens-line text-sm focus:outline-none focus:border-[#183D2B] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#183D2B] text-white text-sm font-bold hover:bg-[#638B48] transition-colors shadow-soft"
                  >
                    Get My Free Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactQuoteSection;