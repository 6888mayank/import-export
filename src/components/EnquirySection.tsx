"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  RotateCcw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { broaderPortfolioCategories, riceProducts } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

interface EnquirySectionProps {
  selectedProduct: string;
  onProductChange: (productName: string) => void;
  selectionTimestamp: number;
}

interface FormFields {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  enquiryType: string;
  quantity: string;
  message: string;
}

interface SubmittedEnquiry extends FormFields {
  product: string;
}

type FormErrors = Partial<Record<keyof FormFields, string>>;

const initialFields: FormFields = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  country: "",
  enquiryType: "Wholesale",
  quantity: "",
  message: "",
};

export function EnquirySection({
  selectedProduct,
  onProductChange,
  selectionTimestamp,
}: EnquirySectionProps) {
  const [form, setForm] = useState<FormFields>(initialFields);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedEnquiry | null>(
    null
  );
  const [productFlash, setProductFlash] = useState(false);

  useEffect(() => {
    if (selectionTimestamp <= 0) return;
    const startTimer = setTimeout(() => {
      setSubmittedData(null);
      setProductFlash(true);
    }, 0);
    const endTimer = setTimeout(() => setProductFlash(false), 1500);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(endTimer);
    };
  }, [selectionTimestamp]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.companyName.trim())
      nextErrors.companyName = "Company name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (!form.country.trim()) nextErrors.country = "Country is required.";
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === "product") {
      onProductChange(value);
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormFields]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const snapshot: SubmittedEnquiry = {
      ...form,
      product: selectedProduct || riceProducts[0].name,
    };
    setTimeout(() => {
      setSubmitting(false);
      setSubmittedData(snapshot);
    }, 450);
  };

  const handleReset = () => {
    setForm(initialFields);
    setErrors({});
    setSubmittedData(null);
  };

  const inputBaseClass =
    "mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#2C241E] placeholder:text-[#5C534A]/60 transition-colors focus:border-[#133829] focus:outline-none";

  return (
    <section
      id="enquiry"
      className="scroll-mt-24 border-b border-[#E8D8B5] bg-[#F4EFE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Trade Desk Information */}
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3728]">
                {siteConfig.enquiry.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#133829] sm:text-4xl">
              {siteConfig.enquiry.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C534A] sm:text-base">
              {siteConfig.enquiry.description}
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#C8A45D]/40 bg-[#133829] p-6 text-white shadow-md sm:p-7">
              <h3 className="font-serif text-xl font-semibold text-white">
                B2B Trade Desk Highlights
              </h3>
              <ul className="space-y-3.5 text-sm text-[#E8D8B5]">
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A45D]" />
                  <span>
                    Direct mill procurement and commercial pricing aligned to your order volume.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A45D]" />
                  <span>
                    Coordinated dispatch from {siteConfig.contact.operationalBase} for pan-India and international trade.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A45D]" />
                  <span>
                    Direct trade desk email: {siteConfig.contact.email}
                  </span>
                </li>
              </ul>

              <div className="border-t border-[#C8A45D]/25 pt-4 text-xs text-[#E8D8B5]/85">
                Tip: Click &ldquo;Enquire Now&rdquo; on any rice product card above to pre-select that variety in this form.
              </div>
            </div>
          </Reveal>

          {/* Right Enquiry Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#C8A45D]/40 bg-white p-6 shadow-md sm:p-8 lg:p-10">
              {submittedData ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#133829] text-[#C8A45D]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#133829]">
                    Business Enquiry Recorded
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C534A]">
                    Thank you,{" "}
                    <span className="font-semibold text-[#133829]">
                      {submittedData.fullName}
                    </span>
                    . Your commercial enquiry from{" "}
                    <span className="font-semibold text-[#133829]">
                      {submittedData.companyName}
                    </span>{" "}
                    has been prepared with the details below.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#E8D8B5] bg-[#FAF7F0] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                        Enquiry Type
                      </dt>
                      <dd className="mt-1 font-medium text-[#133829]">
                        {submittedData.enquiryType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                        Product Interested In
                      </dt>
                      <dd className="mt-1 font-medium text-[#133829]">
                        {submittedData.product}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                        Required Quantity
                      </dt>
                      <dd className="mt-1 font-medium text-[#133829]">
                        {submittedData.quantity.trim() || "To be discussed"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                        Country / Destination
                      </dt>
                      <dd className="mt-1 font-medium text-[#133829]">
                        {submittedData.country}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                        Email
                      </dt>
                      <dd className="mt-1 font-medium text-[#133829]">
                        {submittedData.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                        Phone
                      </dt>
                      <dd className="mt-1 font-medium text-[#133829]">
                        {submittedData.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-md bg-[#133829] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4D3A]"
                    >
                      <RotateCcw className="h-4 w-4 text-[#C8A45D]" />
                      <span>Send Another Enquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A3728]"
                      >
                        Full Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="e.g., Rajesh Sharma"
                        className={`${inputBaseClass} ${
                          errors.fullName
                            ? "border-red-600"
                            : "border-[#E8D8B5]"
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A3728]"
                      >
                        Company Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="e.g., Global Grain Trading LLC"
                        className={`${inputBaseClass} ${
                          errors.companyName
                            ? "border-red-600"
                            : "border-[#E8D8B5]"
                        }`}
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A3728]"
                      >
                        Email Address <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="buyer@company.com"
                        className={`${inputBaseClass} ${
                          errors.email ? "border-red-600" : "border-[#E8D8B5]"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A3728]"
                      >
                        Phone Number <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className={`${inputBaseClass} ${
                          errors.phone ? "border-red-600" : "border-[#E8D8B5]"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="country"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A3728]"
                      >
                        Country <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="country"
                        name="country"
                        type="text"
                        required
                        value={form.country}
                        onChange={handleChange}
                        placeholder="e.g., Enter buyer country"
                        className={`${inputBaseClass} ${
                          errors.country
                            ? "border-red-600"
                            : "border-[#E8D8B5]"
                        }`}
                      />
                      {errors.country && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.country}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiryType"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A3728]"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="enquiryType"
                        name="enquiryType"
                        value={form.enquiryType}
                        onChange={handleChange}
                        className={`${inputBaseClass} border-[#E8D8B5]`}
                      >
                        {siteConfig.enquiry.enquiryTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="product"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A3728]"
                      >
                        Product Interested In
                      </label>
                      <select
                        id="product"
                        name="product"
                        value={selectedProduct}
                        onChange={handleChange}
                        className={`${inputBaseClass} transition-all duration-300 ${
                          productFlash
                            ? "border-[#C8A45D] bg-[#FAF7F0] ring-2 ring-[#C8A45D]/40"
                            : "border-[#E8D8B5]"
                        }`}
                      >
                        {riceProducts.map((product) => (
                          <option key={product.id} value={product.name}>
                            {product.name}
                          </option>
                        ))}
                        {broaderPortfolioCategories.map((cat) => (
                          <option key={cat.id} value={cat.enquiryValue}>
                            {cat.enquiryValue}
                          </option>
                        ))}
                        <option value={siteConfig.enquiry.customOption}>
                          {siteConfig.enquiry.customOption}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quantity"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A3728]"
                      >
                        Required Quantity
                      </label>
                      <input
                        id="quantity"
                        name="quantity"
                        type="text"
                        value={form.quantity}
                        onChange={handleChange}
                        placeholder="e.g., 25 MT / 1x20ft Container"
                        className={`${inputBaseClass} border-[#E8D8B5]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3728]"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Share preferred packaging, delivery destination, or trade enquiry details..."
                      className={`${inputBaseClass} border-[#E8D8B5] resize-y`}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-[#133829] px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:bg-[#1D4D3A] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[240px]"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#C8A45D]" />
                          <span>Submitting Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Business Enquiry</span>
                          <Send className="h-4 w-4 text-[#C8A45D]" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
