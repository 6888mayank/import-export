import React from "react";
import { siteConfig } from "@/data/siteConfig";

export function WhatsAppFloat() {
  const { contact } = siteConfig;
  const href = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappPrefill
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contact ${contact.companyName} on WhatsApp (${contact.whatsappDisplay})`}
      title={`WhatsApp Trade Desk (${contact.whatsappDisplay})`}
      className="group fixed right-5 bottom-5 z-30 inline-flex items-center gap-2.5 rounded-full border border-[#C8A45D]/70 bg-[#133829] px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4D3A] hover:shadow-2xl sm:right-7 sm:bottom-7"
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8A45D] opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-[#C8A45D]" />
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 text-[#E8D8B5]"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
