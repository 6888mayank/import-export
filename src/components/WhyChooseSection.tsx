import React from "react";
import {
  BadgeIndianRupee,
  Handshake,
  Map,
  PackageCheck,
  Route,
  ShieldCheck,
  Ship,
  Users,
} from "lucide-react";
import { whyChooseItems, type WhyChooseIconName } from "@/data/operations";
import { Reveal } from "./Reveal";

const whyIconMap: Record<
  WhyChooseIconName,
  React.ComponentType<{ className?: string }>
> = {
  "shield-check": ShieldCheck,
  "badge-indian-rupee": BadgeIndianRupee,
  route: Route,
  "package-check": PackageCheck,
  map: Map,
  handshake: Handshake,
  users: Users,
  ship: Ship,
};

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="scroll-mt-24 bg-[#133829] bg-grain-pattern py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#C8A45D]/25 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#C8A45D]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A45D]">
                  Our Trade Advantage
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
                Why Choose Us?
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#E8D8B5] sm:text-base">
              Built for institutional trust, transparent pricing, and dependable procurement across every domestic and overseas consignment.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseItems.map((item, idx) => {
            const Icon = whyIconMap[item.icon];
            return (
              <Reveal key={item.title} delayMs={idx * 45}>
                <div className="group flex h-full flex-col rounded-xl border border-[#C8A45D]/25 bg-[#1D4D3A]/45 p-6 transition-all duration-300 hover:border-[#C8A45D] hover:bg-[#1D4D3A]/80">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#C8A45D]/40 bg-[#0D261C]/70 text-[#C8A45D] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E8D8B5]/90">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
