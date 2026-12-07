"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import {
  broaderPortfolioCategories,
  riceProducts,
  type RiceProduct,
} from "@/data/products";
import { Reveal } from "./Reveal";

interface ProductsSectionProps {
  onEnquireProduct: (productName: string) => void;
}

type CategoryFilter = "All" | "Basmati" | "Non-Basmati";

export function ProductsSection({ onEnquireProduct }: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");

  const filteredProducts: RiceProduct[] =
    activeFilter === "All"
      ? riceProducts
      : riceProducts.filter((item) => item.category === activeFilter);

  return (
    <section
      id="products"
      className="scroll-mt-24 border-b border-[#E8D8B5] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E8D8B5] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#C8A45D]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3728]">
                  Agro &amp; FMCG Portfolio
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-[#133829] sm:text-4xl">
                Our Rice, Agro &amp; FMCG Products
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
                Flagship Basmati and Non-Basmati rice varieties alongside R.B. Global Exim&apos;s broader agricultural commodities and FMCG consumer product portfolio.
              </p>
            </div>

            {/* Category filter */}
            <div
              role="group"
              aria-label="Filter rice varieties"
              className="inline-flex self-start rounded-lg border border-[#E8D8B5] bg-[#FAF7F0] p-1"
            >
              {(["All", "Basmati", "Non-Basmati"] as const).map((tab) => {
                const active = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`rounded-md px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm ${
                      active
                        ? "bg-[#133829] text-white shadow-xs"
                        : "text-[#4A3728] hover:text-[#133829]"
                    }`}
                  >
                    {tab === "All" ? "All Rice (8)" : tab}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <Reveal key={product.id} delayMs={index * 45}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E8D8B5] bg-[#FAF7F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A45D] hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F4EFE4]">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-block rounded-sm border border-[#C8A45D]/50 bg-[#133829]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E8D8B5] backdrop-blur-xs">
                      {product.shortTag}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#133829]">
                      {product.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C534A]">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E8D8B5] pt-4">
                    <button
                      type="button"
                      onClick={() => onEnquireProduct(product.name)}
                      className="inline-flex w-full items-center justify-between rounded-md border border-[#133829]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#133829] transition-all duration-300 hover:border-[#133829] hover:bg-[#133829] hover:text-white"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-4 w-4 text-[#C8A45D]" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Expanded Agro Commodities & FMCG Portfolio */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {broaderPortfolioCategories.map((category, idx) => (
            <Reveal key={category.id} delayMs={idx * 80}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#C8A45D]/40 bg-[#FAF7F0] p-7 shadow-xs">
                <div>
                  <span className="inline-block rounded-sm border border-[#C8A45D]/50 bg-[#133829] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E8D8B5]">
                    {category.badge}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#133829]">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C534A]">
                    {category.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 rounded-lg border border-[#E8D8B5] bg-white px-3.5 py-2.5 text-xs font-medium text-[#2C241E]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#C8A45D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#E8D8B5] pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#5C534A]">
                    {category.sourcingNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => onEnquireProduct(category.enquiryValue)}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#133829] px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#1D4D3A]"
                  >
                    <span>Enquire Portfolio</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#C8A45D]" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
