"use client";

import React, { useState } from "react";
import { riceProducts } from "@/data/products";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { ProductsSection } from "./ProductsSection";
import { OperationsSection } from "./OperationsSection";
import { WhyChooseSection } from "./WhyChooseSection";
import { SupplyChainSection } from "./SupplyChainSection";
import { PresenceSection } from "./PresenceSection";
import { EnquirySection } from "./EnquirySection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function HomeClient() {
  const [selectedProduct, setSelectedProduct] = useState<string>(
    riceProducts[0].name
  );
  const [selectionTimestamp, setSelectionTimestamp] = useState<number>(0);

  const handleEnquireProduct = (productName: string) => {
    setSelectedProduct(productName);
    setSelectionTimestamp(Date.now());
    const enquiryEl = document.getElementById("enquiry");
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection onEnquireProduct={handleEnquireProduct} />
        <OperationsSection />
        <WhyChooseSection />
        <SupplyChainSection />
        <PresenceSection />
        <EnquirySection
          selectedProduct={selectedProduct}
          onProductChange={setSelectedProduct}
          selectionTimestamp={selectionTimestamp}
        />
        <ContactSection />
      </main>
      <Footer onSelectProduct={handleEnquireProduct} />
      <WhatsAppFloat />
    </>
  );
}
