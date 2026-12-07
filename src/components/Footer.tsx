"use client";

import React, { useEffect, useState } from "react";
import { Mail, MapPin, Phone, X } from "lucide-react";
import { riceProducts } from "@/data/products";
import { businessOperations } from "@/data/operations";
import { siteConfig } from "@/data/siteConfig";
import { GrainEmblem } from "./GrainEmblem";

interface FooterProps {
  onSelectProduct: (productName: string) => void;
}

export function Footer({ onSelectProduct }: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPrivacyOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <footer className="bg-[#133829] text-[#E8D8B5]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <GrainEmblem tone="light" className="h-11 w-11 shrink-0" />
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  {siteConfig.contact.companyName}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C8A45D]">
                  {siteConfig.contact.companyNameTagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#E8D8B5]/85">
              {siteConfig.footer.summary}
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                <span>{siteConfig.contact.streetAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquiry"
                  className="transition-colors hover:text-white"
                >
                  Business Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D]">
              Rice Varieties
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {riceProducts.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.name)}
                    className="text-left transition-colors hover:text-white"
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D]">
              Business Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {businessOperations.map((op) => (
                <li key={op.number}>
                  <a
                    href="#operations"
                    className="transition-colors hover:text-white"
                  >
                    {op.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Privacy Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#C8A45D]/25 pt-7 pb-14 text-xs text-[#E8D8B5]/80 sm:flex-row sm:items-center sm:pb-12 lg:pb-0 lg:pr-60">
          <p>
            &copy; {siteConfig.footer.copyrightYear}{" "}
            {siteConfig.contact.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="underline decoration-[#C8A45D]/60 underline-offset-4 transition-colors hover:text-white"
            >
              Privacy Policy
            </button>
            <span>Operational Base: {siteConfig.contact.operationalBase}</span>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-policy-title"
        >
          <div
            className="fixed inset-0 bg-[#0D261C]/75 backdrop-blur-xs"
            onClick={() => setPrivacyOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#C8A45D]/40 bg-[#FAF7F0] p-6 text-[#2C241E] shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#E8D8B5] pb-4">
              <h3
                id="privacy-policy-title"
                className="font-serif text-2xl font-semibold text-[#133829]"
              >
                {siteConfig.footer.privacyPolicyTitle}
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E8D8B5] bg-white text-[#133829] hover:bg-[#F4EFE4]"
                aria-label="Close privacy policy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5C534A]">
              {siteConfig.footer.privacyPolicyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="rounded-md bg-[#133829] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4D3A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
