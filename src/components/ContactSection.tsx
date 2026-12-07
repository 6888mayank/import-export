import React from "react";
import {
  Building2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function ContactSection() {
  const { contact } = siteConfig;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappPrefill
  )}`;

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3728]">
                Trade Office &amp; Location
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-[#133829] sm:text-4xl">
              Contact Us
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
              Connect directly with {contact.companyName} in {contact.operationalBase} for Agro &amp; FMCG wholesale, Pan-India distribution, and international import-export discussions.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E8D8B5] bg-[#FAF7F0] p-7 shadow-xs sm:p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4 border-b border-[#E8D8B5] pb-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#133829] text-[#C8A45D]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                      Company Name
                    </p>
                    <p className="mt-1 font-serif text-xl font-semibold text-[#133829]">
                      {contact.companyName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8D8B5] bg-white text-[#133829]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#133829]">
                      {contact.operationalBase}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5C534A]">
                      {contact.streetAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8D8B5] bg-white text-[#133829]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                      Business Email
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 inline-block text-sm font-semibold text-[#133829] underline decoration-[#C8A45D] underline-offset-4 hover:text-[#1D4D3A]"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8D8B5] bg-white text-[#133829]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                      Contact Number
                    </p>
                    <a
                      href={`tel:${contact.phoneHref}`}
                      className="mt-1 inline-block text-sm font-semibold text-[#133829] underline decoration-[#C8A45D] underline-offset-4 hover:text-[#1D4D3A]"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8D8B5] bg-white text-[#133829]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                      Business Hours
                    </p>
                    <p className="mt-1 text-sm text-[#5C534A]">
                      {contact.businessHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#E8D8B5] pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`WhatsApp Trade Desk (${contact.whatsappDisplay})`}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[#133829] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:bg-[#1D4D3A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C8A45D]" />
                  <span>Chat on WhatsApp Trade Desk</span>
                </a>
                <p className="mt-2 text-center text-[11px] text-[#5C534A]">
                  WhatsApp: {contact.whatsappDisplay}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Architectural Headquarters Map Card for Jodhpur, Rajasthan, India */}
          <Reveal delayMs={110} className="lg:col-span-7">
            <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-[#C8A45D]/40 bg-[#F4EFE4] p-6 shadow-xs sm:p-8">
              {/* Architectural map grid backdrop */}
              <div
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(200,164,93,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,164,93,0.28) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
                aria-hidden="true"
              />
              {/* Subtle symbolic arterial lines */}
              <svg
                viewBox="0 0 600 360"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M-20 260 Q 190 210, 320 175 T 640 110"
                  stroke="#133829"
                  strokeWidth="2.5"
                  fill="none"
                />
                <path
                  d="M160 -20 Q 250 130, 310 180 T 460 390"
                  stroke="#C8A45D"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  fill="none"
                />
              </svg>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#C8A45D]/50 bg-white/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#133829] shadow-xs sm:text-xs">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C8A45D]" />
                  <span>Corporate Office Location</span>
                </span>
                <span className="rounded-md border border-[#E8D8B5] bg-white/90 px-3 py-1 text-xs font-medium text-[#4A3728]">
                  Shastri Nagar, Jodhpur
                </span>
              </div>

              {/* Center Pin Callout */}
              <div className="relative z-10 my-10 flex flex-col items-center text-center">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C8A45D] bg-[#133829] text-[#E8D8B5] shadow-lg">
                  <MapPin className="h-7 w-7 text-[#C8A45D]" />
                </div>
                <div className="mt-4 max-w-md rounded-xl border border-[#C8A45D]/40 bg-white/95 px-6 py-5 shadow-md backdrop-blur-xs">
                  <p className="font-serif text-xl font-semibold text-[#133829]">
                    {contact.companyName}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#4A3728]">
                    {contact.streetAddress}
                  </p>
                  <a
                    href={contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#133829] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4D3A]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#C8A45D]" />
                  </a>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#C8A45D]/30 pt-4 text-xs text-[#4A3728]">
                <span>Headquarters: {contact.operationalBase}</span>
                <span>Near Barkatulla Khan Stadium, Shastri Nagar</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
