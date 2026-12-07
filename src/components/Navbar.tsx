"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { GrainEmblem } from "./GrainEmblem";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const mobileDrawer =
    mobileOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div
              className="fixed inset-0 bg-[#133829]/65 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-[#C8A45D]/30 bg-[#FAF7F0] p-6 shadow-2xl">
              <div className="overflow-y-auto">
                <div className="flex items-center justify-between border-b border-[#E8D8B5] pb-4">
                  <div className="flex items-center gap-2.5">
                    <GrainEmblem className="h-9 w-9" />
                    <div>
                      <p className="font-serif text-base font-semibold text-[#133829]">
                        {siteConfig.contact.companyName}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#4A3728]">
                        {siteConfig.contact.operationalBase}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#C8A45D]/40 text-[#133829] hover:bg-[#F4EFE4]"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav aria-label="Mobile Navigation Links" className="mt-6 flex flex-col gap-1">
                  {siteConfig.navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md px-3 py-3 text-base font-medium text-[#2C241E] transition-colors hover:bg-[#F4EFE4] hover:text-[#133829]"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 border-t border-[#E8D8B5] pt-5">
                <div className="space-y-1 text-xs text-[#5C534A]">
                  <p className="font-semibold text-[#133829]">Trade Desk</p>
                  <p>{siteConfig.contact.email}</p>
                  <a
                    href={`tel:${siteConfig.contact.phoneHref}`}
                    className="block transition-colors hover:text-[#133829]"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </div>
                <a
                  href="#enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#133829] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4D3A]"
                >
                  <span>Business Enquiry</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C8A45D]" />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-shadow duration-300 ${
          scrolled
            ? "border-b border-[#C8A45D]/30 shadow-sm"
            : "border-b border-[#E8D8B5]/60"
        }`}
      >
        {/* Dedicated backdrop layer so <header> never creates a containing block */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 transition-colors duration-300 ${
            scrolled ? "bg-[#FAF7F0]/95 backdrop-blur-md" : "bg-[#FAF7F0]"
          }`}
        />

        {/* Top trade bar */}
        <div className="hidden border-b border-[#E8D8B5]/70 bg-[#133829] text-[#E8D8B5] md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs tracking-wide">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C8A45D]" />
              <span>Operational Base: {siteConfig.contact.operationalBase}</span>
            </span>
            <div className="flex items-center gap-6">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="transition-colors hover:text-white"
              >
                {siteConfig.contact.email}
              </a>
              <span className="text-[#C8A45D]/50">|</span>
              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="transition-colors hover:text-white"
              >
                {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#"
            className="group flex items-center gap-3 focus-visible:rounded-md"
            aria-label={`${siteConfig.contact.companyName} Home`}
          >
            <GrainEmblem className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-tight text-[#133829] sm:text-xl">
                {siteConfig.contact.companyName}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#4A3728]">
                {siteConfig.contact.companyNameTagline}
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-sm font-medium text-[#2C241E] transition-colors hover:text-[#133829] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C8A45D] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#enquiry"
              className="hidden items-center gap-2 rounded-md bg-[#133829] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1D4D3A] hover:shadow md:inline-flex"
            >
              <span>Business Enquiry</span>
              <ArrowUpRight className="h-4 w-4 text-[#C8A45D]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C8A45D]/40 bg-white text-[#133829] transition-colors hover:bg-[#F4EFE4] lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      {mobileDrawer}
    </>
  );
}
