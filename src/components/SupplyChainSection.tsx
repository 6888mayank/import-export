import React from "react";
import {
  ArrowDown,
  ChevronRight,
  ClipboardCheck,
  Factory,
  Globe2,
  Package,
  SearchCheck,
  Truck,
} from "lucide-react";
import {
  supplyChainSteps,
  type SupplyChainIconName,
} from "@/data/operations";
import { Reveal } from "./Reveal";

const stepIconMap: Record<
  SupplyChainIconName,
  React.ComponentType<{ className?: string }>
> = {
  factory: Factory,
  "clipboard-check": ClipboardCheck,
  "search-check": SearchCheck,
  package: Package,
  truck: Truck,
  "globe-2": Globe2,
};

export function SupplyChainSection() {
  return (
    <section
      id="supply-chain"
      className="scroll-mt-24 border-b border-[#E8D8B5] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3728]">
                End-to-End Flow
              </span>
              <span className="h-[1.5px] w-8 bg-[#C8A45D]" />
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-[#133829] sm:text-4xl">
              Our Supply Chain
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
              A disciplined six-stage procurement and dispatch workflow connecting Indian rice mills to domestic and international buyers.
            </p>
          </div>
        </Reveal>

        {/* Horizontal timeline on desktop, vertical structured flow on mobile/tablet */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector line centered on the 48px icon circle (top 20px padding + 24px radius = 44px = top-11) */}
          <div
            className="pointer-events-none absolute top-11 right-12 left-12 hidden h-[1.5px] bg-[#C8A45D]/40 lg:block"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 lg:gap-4">
            {supplyChainSteps.map((item, idx) => {
              const Icon = stepIconMap[item.icon];
              const isLast = idx === supplyChainSteps.length - 1;
              return (
                <li key={item.step} className="relative flex flex-col">
                  <Reveal delayMs={idx * 65} className="flex-1">
                    <div className="group relative flex h-full flex-col items-start rounded-xl border border-[#E8D8B5] bg-[#FAF7F0] p-5 transition-all duration-300 hover:border-[#C8A45D] hover:bg-white hover:shadow-md lg:items-center lg:text-center">
                      <div className="relative z-10 flex items-center gap-3 lg:flex-col lg:gap-2">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C8A45D] bg-[#133829] text-[#E8D8B5] shadow-xs transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-sm bg-[#E8D8B5]/60 px-2 py-0.5 text-[11px] font-bold tracking-widest text-[#4A3728]">
                          STEP {item.step}
                        </span>
                      </div>

                      <h3 className="mt-4 font-serif text-base font-semibold leading-snug text-[#133829]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#5C534A]">
                        {item.description}
                      </p>

                      {/* Desktop inter-card chevron centered on top-11 connector line and 16px gutter */}
                      {!isLast && (
                        <ChevronRight
                          className="absolute top-11 -right-[18px] z-20 hidden h-5 w-5 -translate-y-1/2 rounded-full border border-[#C8A45D]/50 bg-white p-0.5 text-[#133829] lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </Reveal>

                  {/* Mobile single-column downward flow connector */}
                  {!isLast && (
                    <div
                      className="flex flex-col items-center py-1 sm:hidden"
                      aria-hidden="true"
                    >
                      <span className="h-2.5 w-[1.5px] bg-[#C8A45D]/50" />
                      <ArrowDown className="h-4 w-4 text-[#C8A45D]" />
                      <span className="h-2.5 w-[1.5px] bg-[#C8A45D]/50" />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
