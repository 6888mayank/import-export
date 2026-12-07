import React from "react";
import { Boxes, Globe, Truck, Wheat } from "lucide-react";
import {
  businessOperations,
  type OperationIconName,
} from "@/data/operations";
import { Reveal } from "./Reveal";

const iconMap: Record<OperationIconName, React.ComponentType<{ className?: string }>> = {
  wheat: Wheat,
  boxes: Boxes,
  truck: Truck,
  globe: Globe,
};

export function OperationsSection() {
  return (
    <section
      id="operations"
      className="scroll-mt-24 border-b border-[#E8D8B5] bg-[#F4EFE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3728]">
                Core Verticals
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-[#133829] sm:text-4xl">
              Our Business Operations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
              Integrated commercial operations spanning direct mill sourcing, wholesale trading, pan-India distribution, and international trade partnerships.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {businessOperations.map((op, idx) => {
            const Icon = iconMap[op.icon];
            return (
              <Reveal key={op.number} delayMs={idx * 70}>
                <div className="group flex h-full flex-col justify-between rounded-xl border border-[#C8A45D]/35 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#133829] hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E8D8B5] pb-5">
                      <span className="font-serif text-3xl font-semibold text-[#C8A45D]">
                        {op.number}
                      </span>
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#E8D8B5] bg-[#FAF7F0] text-[#133829] transition-colors duration-300 group-hover:bg-[#133829] group-hover:text-[#E8D8B5]">
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>

                    <h3 className="mt-6 font-serif text-xl font-semibold text-[#133829]">
                      {op.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C534A]">
                      {op.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
                      {op.highlight}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
