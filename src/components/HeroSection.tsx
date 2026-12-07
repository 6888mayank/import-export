import React from "react";
import Image from "next/image";
import { ArrowRight, MapPin, PhoneCall } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section
      aria-label="Hero"
      className="relative isolate overflow-hidden bg-[#133829] text-white"
    >
      {/* Background paddy photography */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Deep green editorial gradient overlay for AAA legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D261C]/95 via-[#133829]/82 to-[#133829]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D261C]/90 via-transparent to-[#0D261C]/35" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-3xl">
          {/* Location badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/55 bg-[#0D261C]/75 px-4 py-1.5 text-xs font-medium tracking-wide text-[#E8D8B5] backdrop-blur-xs sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-[#C8A45D]" />
            <span>{hero.locationBadge}</span>
          </div>

          <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E8D8B5] sm:text-lg lg:text-xl">
            {hero.subheading}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#C8A45D] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#133829] shadow-lg transition-all duration-300 hover:bg-[#E8D8B5] focus-visible:ring-2 focus-visible:ring-white sm:text-base"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center gap-2.5 rounded-md border border-[#E8D8B5]/60 bg-[#0D261C]/50 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-xs transition-all duration-300 hover:border-[#C8A45D] hover:bg-[#1D4D3A]/80 sm:text-base"
            >
              <PhoneCall className="h-4 w-4 text-[#C8A45D]" />
              <span>{hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Architectural bottom trade strip */}
      <div className="border-t border-[#C8A45D]/25 bg-[#0D261C]/80 backdrop-blur-xs">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#C8A45D]/20 px-4 text-xs font-medium tracking-wider text-[#E8D8B5] uppercase sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-4 sm:pr-6">
            <span className="h-2 w-2 rounded-full bg-[#C8A45D]" />
            <span>Agro &amp; FMCG Sourcing &amp; Procurement</span>
          </div>
          <div className="flex items-center gap-3 py-4 sm:px-6">
            <span className="h-2 w-2 rounded-full bg-[#C8A45D]" />
            <span>Pan-India Wholesale Distribution</span>
          </div>
          <div className="flex items-center gap-3 py-4 sm:pl-6">
            <span className="h-2 w-2 rounded-full bg-[#C8A45D]" />
            <span>International Import &amp; Export</span>
          </div>
        </div>
      </div>
    </section>
  );
}
