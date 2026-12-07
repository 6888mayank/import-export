import React from "react";
import Image from "next/image";
import { CheckCircle2, MapPin } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-[#E8D8B5] bg-[#FAF7F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photography Stack */}
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-xl border border-[#C8A45D]/35 bg-white p-2 shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src={about.primaryImage}
                    alt={about.primaryImageAlt}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>

              {/* Secondary export warehouse card */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                <div className="overflow-hidden rounded-xl border border-[#C8A45D]/35 bg-white p-1.5 shadow-sm sm:col-span-7">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                    <Image
                      src={about.secondaryImage}
                      alt={about.secondaryImageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 25vw"
                    />
                  </div>
                </div>
                <div className="rounded-xl border border-[#C8A45D]/35 bg-[#133829] p-5 text-white shadow-sm sm:col-span-5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#C8A45D]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Headquarters</span>
                  </div>
                  <p className="mt-2 font-serif text-lg font-semibold leading-snug text-white">
                    {siteConfig.contact.operationalBase}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#E8D8B5]">
                    Coordinating India&apos;s Agro &amp; FMCG sourcing, domestic supply, and global trade partnerships.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Content & 6 Pillars */}
          <Reveal delayMs={120} className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3728]">
                {about.eyebrow}
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#133829] sm:text-4xl">
              {about.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed font-medium text-[#2C241E] sm:text-lg">
              {about.lead}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
              {about.body}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {about.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="group rounded-xl border border-[#E8D8B5] bg-white p-5 transition-all duration-300 hover:border-[#C8A45D] hover:shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#133829] transition-colors group-hover:text-[#C8A45D]" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#133829]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5C534A]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#C8A45D]/45 bg-white p-5 shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4A3728]">
                {about.visionTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#2C241E]">
                {about.visionText}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
