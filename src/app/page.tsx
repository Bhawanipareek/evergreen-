"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import HeroScrollCanvas from "@/components/HeroScrollCanvas";
import dynamic from "next/dynamic";
import {
  APPLICATIONS,
  CERTIFICATIONS,
  COMPANY_METRICS,
  PRODUCTS,
  TECHNICAL_GUIDES,
} from "@/data/evergreen";

const IndustryAnimation3D = dynamic(() => import("@/components/IndustryAnimations3D"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#1B1F23]" />,
});

export default function EvergreenMineralsPage() {
  const [appStartIdx, setAppStartIdx] = useState(0);
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);
  const [showCertStrip, setShowCertStrip] = useState(false);

  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0].name);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleProductEnquiry = (productName: string) => {
    setSelectedProduct(productName);
    setFormMessage((prev) =>
      prev.trim().length > 0 ? prev : `Bulk enquiry for ${productName}.`
    );
    setFormSubmitted(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const visibleApplications = [
    APPLICATIONS[appStartIdx % APPLICATIONS.length],
    APPLICATIONS[(appStartIdx + 1) % APPLICATIONS.length],
    APPLICATIONS[(appStartIdx + 2) % APPLICATIONS.length],
  ];

  const activeGuide = TECHNICAL_GUIDES.find((g) => g.id === activeGuideId) || null;

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        {/* =====================================================================
            1. HERO + IN-ANIMATION "OUR PRODUCTS" SHOWCASE
        ===================================================================== */}
        <HeroScrollCanvas onSelectProductEnquiry={handleProductEnquiry} />

        {/* =====================================================================
            2. ABOUT US — Exact 1:1 Figma Sage Section & 4-Card Bento Grid
        ===================================================================== */}
        <section id="about" className="bg-[#EAF2E0] py-20 sm:py-24">
          <div id="certificates" className="mx-auto max-w-[1280px] px-6 sm:px-8">
            {/* Top 2-Column Editorial Row matching Figma */}
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#68B000] uppercase">
                  ABOUT US
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold leading-[1.16] tracking-tight text-[#14181B] sm:text-4xl lg:text-[40px]">
                  Mineral Expertise.
                  <br />
                  Built Around
                  <br />
                  Your Requirements.
                </h2>
              </div>

              <div className="lg:col-span-7 lg:pl-8">
                <p className="font-heading text-[15px] font-semibold leading-snug text-[#14181B] sm:text-[17px]">
                  Evergreen Manganese &amp; Minerals Industries Is An Indian Manufacturer
                  And Supplier Of Manganese-Based Products.
                </p>
                <p className="mt-4 max-w-xl text-xs leading-relaxed text-[#3F464C] sm:text-[13.5px]">
                  We Support Industrial Customers With A Product-Focused Approach, Clear
                  Communication And Close Attention To Their Commercial And Technical
                  Requirements.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-[4px] border border-[#14181B]/30 px-4 py-2 text-xs font-semibold text-[#14181B] transition-colors hover:border-[#14181B] hover:bg-white/50"
                  >
                    <span>More About Us</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setShowCertStrip((v) => !v)}
                    className="inline-flex items-center gap-2 px-2 py-2 text-xs font-medium text-[#4A5056] underline-offset-4 hover:text-[#14181B] hover:underline"
                  >
                    <span>
                      {showCertStrip
                        ? "Hide Certifications"
                        : "ISO 9001 · WHO-GMP · FAMI-QS · NON-GMO"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {showCertStrip && (
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {CERTIFICATIONS.map((c) => (
                  <div
                    key={c.code}
                    className="rounded-[4px] border border-black/8 bg-white/85 p-4"
                  >
                    <span className="font-heading text-xs font-bold text-[#4E8500]">
                      {c.code}
                    </span>
                    <p className="mt-0.5 text-xs font-semibold text-[#14181B]">
                      {c.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#4A5056]">
                      {c.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Exact 4-Card Bento Metric Grid matching Figma */}
            <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:grid-rows-2">
              {/* Left Tall Card: 20+ with copper/green contour wave lines */}
              <div className="group relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-[4px] bg-[#1D1611] p-8 text-center text-white lg:col-span-6 lg:row-span-2 lg:min-h-[460px]">
                <img loading="lazy" decoding="async"
                  src={COMPANY_METRICS[0].image}
                  alt="Manganese Mine Contour"
                  className="absolute inset-0 h-full w-full object-cover opacity-28 transition-transform duration-700 group-hover:scale-105"
                />
                <svg
                  viewBox="0 0 420 420"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                  aria-hidden="true"
                >
                  {[36, 58, 80, 102, 124, 146, 168, 190, 212, 234].map((r, i) => (
                    <ellipse
                      key={r}
                      cx="85"
                      cy="185"
                      rx={r * 1.55}
                      ry={r * 1.05}
                      fill="none"
                      stroke={
                        i % 3 === 0
                          ? "rgba(218,112,48,0.65)"
                          : i % 3 === 1
                          ? "rgba(132,208,11,0.38)"
                          : "rgba(180,92,42,0.45)"
                      }
                      strokeWidth="0.9"
                    />
                  ))}
                </svg>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/45" />

                <div className="relative z-10">
                  <span className="font-heading block text-7xl font-medium tracking-tight sm:text-[84px]">
                    20+
                  </span>
                  <span className="mt-3 block text-base font-normal leading-snug text-white/95 sm:text-lg">
                    Years Of Industry
                    <br />
                    Experience
                  </span>
                </div>
              </div>

              {/* Top-Mid Card: 2200 MT/Month Production Capacity */}
              <div className="group relative flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-[4px] bg-[#1E2429] p-6 text-center text-white lg:col-span-3">
                <img loading="lazy" decoding="async"
                  src={COMPANY_METRICS[1].image}
                  alt="2200 MT/Month Production Capacity"
                  className="absolute inset-0 h-full w-full object-cover opacity-48 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/48" />
                <div className="relative z-10">
                  <span className="font-heading block text-4xl font-medium tracking-tight sm:text-[46px]">
                    2200
                  </span>
                  <span className="mt-2 block text-xs font-normal leading-snug text-white/95 sm:text-[13px]">
                    MT/Month Production
                    <br />
                    Capacity
                  </span>
                </div>
              </div>

              {/* Top-Right Card: 3 State-Of-The-Art Manufacturing Plants */}
              <div className="group relative flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-[4px] bg-[#221D19] p-6 text-center text-white lg:col-span-3">
                <img loading="lazy" decoding="async"
                  src={COMPANY_METRICS[2].image}
                  alt="3 State-Of-The-Art Manufacturing Plants"
                  className="absolute inset-0 h-full w-full object-cover opacity-48 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="relative z-10">
                  <span className="font-heading block text-4xl font-medium tracking-tight sm:text-[46px]">
                    3
                  </span>
                  <span className="mt-2 block text-xs font-normal leading-snug text-white/95 sm:text-[13px]">
                    State-Of-The-Art
                    <br />
                    Manufacturing Plants
                  </span>
                </div>
              </div>

              {/* Bottom-Right Wide Card: 50MT Kiln Largest in Central India */}
              <div className="group relative flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-[4px] bg-[#17222B] p-6 text-center text-white lg:col-span-6">
                <img loading="lazy" decoding="async"
                  src={COMPANY_METRICS[3].image}
                  onError={(e) => {
                    if (COMPANY_METRICS[3].fallbackImage) {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = COMPANY_METRICS[3].fallbackImage;
                    }
                  }}
                  alt="50MT Kiln Largest in Central India"
                  className="absolute inset-0 h-full w-full object-cover opacity-58 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/38 to-black/30" />
                <div className="relative z-10">
                  <span className="font-heading block text-4xl font-medium tracking-tight sm:text-[52px]">
                    50MT
                  </span>
                  <span className="mt-2 block text-xs font-normal leading-snug text-white/95 sm:text-sm">
                    Kiln Largest in Central
                    <br />
                    India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. INDUSTRIES & APPLICATIONS — Exact 1:1 Figma Photographic Carousel
        ===================================================================== */}
        <section id="applications" className="bg-[#FDFCFB] py-20 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
            {/* 2-Column Header matching Figma */}
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#68B000] uppercase">
                  INDUSTRIES &amp; APPLICATIONS
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold leading-[1.16] tracking-tight text-[#14181B] sm:text-4xl lg:text-[40px]">
                  Made For Demanding
                  <br />
                  Industrial Applications.
                </h2>
              </div>

              <div className="lg:col-span-6 lg:pl-8">
                <p className="max-w-md text-xs leading-relaxed text-[#4A5056] sm:text-[13.5px]">
                  Verified manganese compounds engineered for battery cathodes, ceramic
                  glazes, crop micronutrients, animal nutrition, and water filtration.
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-[4px] bg-[#84D00B] px-4 py-2 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908]"
                >
                  <span>Discuss Your Application</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* 3 Animated 3D PBR Industry Cards Row */}
            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
              {visibleApplications.map((app, slotIdx) => (
                <div key={slotIdx} className="group">
                  <div className="aspect-[4/3.65] w-full overflow-hidden rounded-[8px] bg-[#1B1F23] shadow-lg shadow-black/15 transition-transform duration-500 group-hover:-translate-y-1">
                    <IndustryAnimation3D
                      id={app.id}
                      title={app.title}
                      accentFrom={app.accentFrom}
                      accentTo={app.accentTo}
                      fallbackImage={app.image}
                      videoSrc={app.video}
                    />
                  </div>
                  <h3 className="font-heading mt-4 text-center text-base font-semibold leading-snug text-[#14181B] sm:text-[17px]">
                    {app.title}
                  </h3>
                </div>
              ))}
            </div>

            {/* Centered Dots + Bottom-Right Square Lime Arrows matching Figma */}
            <div className="relative mt-8 flex items-center justify-between">
              <div className="hidden w-20 sm:block" />

              <div className="flex items-center gap-2">
                {APPLICATIONS.map((app, idx) => (
                  <button
                    key={app.id}
                    type="button"
                    aria-label={app.title}
                    onClick={() => setAppStartIdx(idx)}
                    className={`h-1.5 rounded-[4px] transition-all ${
                      idx === appStartIdx % APPLICATIONS.length
                        ? "w-4 bg-[#84D00B]"
                        : "w-1.5 bg-black/20"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setAppStartIdx(
                      (i) => (i - 1 + APPLICATIONS.length) % APPLICATIONS.length
                    )
                  }
                  aria-label="Previous Industry"
                  className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#84D00B] text-[#14181B] transition-colors hover:bg-[#75B908] active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setAppStartIdx((i) => (i + 1) % APPLICATIONS.length)}
                  aria-label="Next Industry"
                  className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#84D00B] text-[#14181B] transition-colors hover:bg-[#75B908] active:scale-95"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. BLOGS — Exact 1:1 Figma "Industry Insights & Technical Perspectives"
        ===================================================================== */}
        <section id="blogs" className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#68B000] uppercase">
                  BLOGS
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold leading-[1.16] tracking-tight text-[#14181B] sm:text-4xl lg:text-[40px]">
                  Industry Insights &amp;
                  <br />
                  Technical Perspectives.
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveGuideId(activeGuideId ? null : TECHNICAL_GUIDES[0].id)
                }
                className="inline-flex items-center gap-2 rounded-[4px] border border-black/18 bg-white px-4 py-2 text-xs font-semibold text-[#14181B] transition-colors hover:border-[#14181B]"
              >
                <span>{activeGuideId ? "Close Guide" : "View All Blogs"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 3 Bordered Procurement Guide Cards matching Figma */}
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TECHNICAL_GUIDES.map((guide) => (
                <article
                  key={guide.id}
                  onClick={() => setActiveGuideId(guide.id)}
                  className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[4px] border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="h-52 w-full overflow-hidden bg-[#1D2226]">
                    <img loading="lazy" decoding="async"
                      src={guide.image}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = guide.fallbackImage;
                      }}
                      alt={guide.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-end justify-between gap-4 p-6">
                    <div>
                      <span className="text-[11px] font-semibold text-[#68B000]">
                        {guide.category}
                      </span>
                      <h3 className="font-heading mt-1 text-sm font-medium leading-snug text-[#14181B] sm:text-[15px]">
                        {guide.title}
                      </h3>
                    </div>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-black/15 text-[#14181B] transition-colors group-hover:border-[#84D00B] group-hover:bg-[#84D00B]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Expandable Procurement Brief Reader */}
            {activeGuide && (
              <div className="mt-8 rounded-[4px] border border-[#84D00B]/50 bg-[#F8FAF5] p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold text-[#4E8500] uppercase">
                      {activeGuide.category}
                    </span>
                    <h3 className="font-heading mt-1 text-lg font-semibold text-[#14181B]">
                      {activeGuide.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5056]">{activeGuide.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveGuideId(null)}
                    aria-label="Close"
                    className="rounded-[4px] border border-black/10 bg-white p-1.5 text-[#4A5056] hover:text-[#14181B]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ul className="mt-4 space-y-2">
                  {activeGuide.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#2D3339] sm:text-[13px]"
                    >
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#68B000]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* =====================================================================
            5. START A CONVERSATION — Stacked Form
        ===================================================================== */}
        <section id="contact" className="bg-[#FDFCFB] pt-16 pb-24 sm:pt-24 sm:pb-28">
          <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left Column: Heading + Subtitle */}
              <div className="lg:col-span-5">
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#68B000] uppercase">
                  START A CONVERSATION
                </p>
                <h2 className="font-heading mt-2 text-3xl font-semibold leading-[1.16] tracking-tight text-[#14181B] sm:text-4xl lg:text-[40px]">
                  Let&apos;s Discuss Your
                  <br />
                  Bulk Requirements.
                </h2>
                <p className="mt-4 max-w-md text-xs leading-relaxed text-[#4A5056] sm:text-[13.5px]">
                  Tell us the product, grade, quantity and delivery location you require.
                  Our team will respond with the relevant commercial information.
                </p>
              </div>

              {/* Right Column: Vertically Stacked Full-Width Inputs matching Figma */}
              <div className="lg:col-span-7 lg:pl-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-medium text-[#14181B]"
                    >
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-2 w-full rounded-[4px] border border-black/15 bg-white px-4 py-3 text-xs text-[#14181B] placeholder:text-[#9AA1A8] focus:border-[#84D00B] focus:outline-none sm:text-[13px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-medium text-[#14181B]"
                    >
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="mt-2 w-full rounded-[4px] border border-black/15 bg-white px-4 py-3 text-xs text-[#14181B] placeholder:text-[#9AA1A8] focus:border-[#84D00B] focus:outline-none sm:text-[13px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-medium text-[#14181B]"
                    >
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="Enter your mobile number"
                      className="mt-2 w-full rounded-[4px] border border-black/15 bg-white px-4 py-3 text-xs text-[#14181B] placeholder:text-[#9AA1A8] focus:border-[#84D00B] focus:outline-none sm:text-[13px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-message"
                      className="block text-xs font-medium text-[#14181B]"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="quote-message"
                      rows={4}
                      required
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Write message..."
                      className="mt-2 w-full rounded-[4px] border border-black/15 bg-white px-4 py-3 text-xs text-[#14181B] placeholder:text-[#9AA1A8] focus:border-[#84D00B] focus:outline-none sm:text-[13px]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#84D00B] px-6 py-4 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908] sm:text-[13px]"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {formSubmitted && (
                    <div className="flex items-center justify-between rounded-[4px] border border-[#84D00B] bg-[#EAF2E0] px-4 py-3 text-xs text-[#14181B]">
                      <span className="flex items-center gap-2 font-medium">
                        <CheckCircle2 className="h-4 w-4 text-[#4E8500]" />
                        Enquiry prepared for {selectedProduct}.
                      </span>
                      <a
                        href={`mailto:sales@evergreenpl.com?subject=${encodeURIComponent(
                          `Bulk Enquiry: ${selectedProduct}`
                        )}&body=${encodeURIComponent(
                          `Name: ${formName}\nPhone: ${formPhone}\nEmail: ${formEmail}\n\n${formMessage}`
                        )}`}
                        className="font-semibold text-[#4E8500] underline"
                      >
                        Send via Email →
                      </a>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          6. DARK "CALL US" BANNER + COMPLETE DARK FOOTER
      ===================================================================== */}
      <Footer />
    </div>
  );
}
