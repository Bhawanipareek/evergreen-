"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Download,
  FlaskConical,
  Layers,
  Package,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import {
  FloatingWhatsApp,
  GetInTouchCTA,
  Reveal,
  StaggerGrid,
} from "@/components/MotionPrimitives";
import { PRODUCT_PAGES } from "@/data/sitePages";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const product =
    PRODUCT_PAGES.find((p) => p.slug === slug) || PRODUCT_PAGES[0];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const otherProducts = PRODUCT_PAGES.filter((p) => p.slug !== product.slug).slice(
    0,
    3
  );

  const handleDownloadBrochure = () => {
    const content = [
      `EVERGREEN MANGANESE & MINERALS INDUSTRIES PVT. LTD.`,
      `Technical Product Data Sheet`,
      `====================================================`,
      `Product Name   : ${product.name}`,
      `Formula        : ${product.formula}`,
      `Product Grade  : ${product.grade}`,
      `Product Form   : ${product.form}`,
      `Purity / Mesh  : ${product.purityRange}`,
      `Appearance     : ${product.appearance}`,
      `Packaging      : ${product.packaging}`,
      ``,
      `DESCRIPTION:`,
      product.description,
      ``,
      `KEY APPLICATIONS:`,
      ...product.applications.map((a) => ` - ${a}`),
      ``,
      `CERTIFICATIONS: ISO 9001:2015 | WHO-GMP | FAMI-QS | NON-GMO`,
      `CONTACT: sales@evergreenpl.com | +91-9373162747 | +91-8007325000`,
      `HEAD OFFICE: Brijdhaam Apartment, Chhapru Nagar Square, Central Avenue Road, Nagpur - 440008, India`,
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${product.slug}-datasheet.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        {/* Product Hero Section */}
        <section className="relative overflow-hidden bg-[#181B1F] pt-28 pb-16 text-white sm:pt-36 sm:pb-24">
          <img
            src={product.heroImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#181B1F]/88 via-[#181B1F]/78 to-[#181B1F]" />

          <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-white/65"
            >
              <Link href="/" className="hover:text-[#84D00B]">
                Homepage
              </Link>
              <span>/</span>
              <Link href="/products" className="hover:text-[#84D00B]">
                Products
              </Link>
              <span>/</span>
              <span className="font-medium text-[#84D00B]">{product.name}</span>
            </nav>

            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-[#84D00B]/35 bg-[#84D00B]/12 px-2.5 py-1 text-[11px] font-semibold text-[#84D00B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h1 className="font-heading mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  {product.name}
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/78 sm:text-[15px]">
                  {product.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={`/contact-us?product=${encodeURIComponent(product.name)}`}
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#84D00B] px-5 py-3 text-xs font-semibold text-[#14181B] transition-all hover:-translate-y-0.5 hover:bg-[#75B908]"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleDownloadBrochure}
                    className="inline-flex items-center gap-2 rounded-[4px] border border-white/25 bg-white/5 px-5 py-3 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#84D00B] hover:text-[#84D00B]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Brochure / Spec Sheet</span>
                  </button>
                </div>
              </div>

              {/* Visual Product Dish Card */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[8px] border border-white/12 bg-gradient-to-b from-white/10 to-white/[0.03] p-6 backdrop-blur-xs sm:p-8">
                  <span className="inline-block rounded-[4px] bg-[#84D00B] px-2.5 py-1 font-mono text-xs font-bold text-[#14181B]">
                    {product.formula}
                  </span>
                  <div className="mt-4 flex h-56 items-center justify-center sm:h-64">
                    <img
                      src={product.plateImage}
                      alt={product.name}
                      className="max-h-full w-full object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-center text-xs text-white/70">
                    {product.appearance}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Column Spec Strip */}
        <section className="bg-[#EAF2E0] py-12 sm:py-16">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-[6px] border border-black/8 bg-white p-6">
                <div className="flex items-center gap-2.5 text-[#5B9300]">
                  <FlaskConical className="h-4 w-4" />
                  <span className="text-[11px] font-bold tracking-wider uppercase">
                    Product Grade
                  </span>
                </div>
                <p className="font-heading mt-2.5 text-base font-semibold text-[#14181B]">
                  {product.grade}
                </p>
              </div>

              <div className="rounded-[6px] border border-black/8 bg-white p-6">
                <div className="flex items-center gap-2.5 text-[#5B9300]">
                  <Layers className="h-4 w-4" />
                  <span className="text-[11px] font-bold tracking-wider uppercase">
                    Product Form
                  </span>
                </div>
                <p className="font-heading mt-2.5 text-base font-semibold text-[#14181B]">
                  {product.form}
                </p>
              </div>

              <div className="rounded-[6px] border border-black/8 bg-white p-6">
                <div className="flex items-center gap-2.5 text-[#5B9300]">
                  <Package className="h-4 w-4" />
                  <span className="text-[11px] font-bold tracking-wider uppercase">
                    Product Packaging
                  </span>
                </div>
                <p className="font-heading mt-2.5 text-base font-semibold text-[#14181B]">
                  {product.packaging}
                </p>
              </div>
            </StaggerGrid>
          </div>
        </section>

        {/* Applications & Quality Assurance */}
        <section className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  INDUSTRIAL APPLICATIONS
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-3xl">
                  Where {product.shortName} Delivers Peak Performance.
                </h2>
                <ul className="mt-6 space-y-3">
                  {product.applications.map((app) => (
                    <li
                      key={app}
                      className="flex items-start gap-3 rounded-[6px] border border-black/8 bg-white p-4 text-sm font-medium text-[#14181B]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#68B000]" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {/* FAQs Accordion */}
              <Reveal delay={0.1} className="lg:col-span-6">
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  FREQUENTLY ASKED QUESTIONS
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-3xl">
                  Procurement &amp; Technical FAQs
                </h2>

                <div className="mt-6 space-y-3">
                  {product.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.question}
                        className="overflow-hidden rounded-[6px] border border-black/10 bg-white"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#14181B] transition-colors hover:bg-[#F8FAF5]"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#5B9300] transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="animate-step-enter border-t border-black/8 bg-[#FDFCFB] px-5 py-4 text-xs leading-relaxed text-[#4A5056] sm:text-sm">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-[#4A5056]">
                  <ShieldCheck className="h-4 w-4 text-[#68B000]" />
                  <span>
                    Certified under ISO 9001:2015, WHO-GMP, FAMI-QS &amp; NON-GMO.
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Explore More Products */}
        <section className="border-t border-black/8 bg-[#F8FAF5] py-16 sm:py-20">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  EXPLORE MORE PRODUCTS
                </p>
                <h2 className="font-heading mt-1.5 text-2xl font-semibold tracking-tight text-[#14181B]">
                  Other Manganese Compounds
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E8500] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>View All 5 Products</span>
              </Link>
            </Reveal>

            <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {otherProducts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-[6px] border border-black/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B] hover:shadow-md"
                >
                  <div>
                    <div className="flex h-36 items-center justify-center rounded-[4px] bg-[#F4F6F1] p-4">
                      <img
                        src={item.plateImage}
                        alt={item.name}
                        className="max-h-full w-full object-contain transition-transform duration-500 group-hover:scale-106"
                      />
                    </div>
                    <span className="mt-4 inline-block font-mono text-[11px] font-semibold text-[#5B9300]">
                      {item.formula}
                    </span>
                    <h3 className="font-heading mt-1 text-base font-semibold text-[#14181B]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4A5056]">
                      {item.cardSummary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14181B] group-hover:text-[#4E8500]">
                    <span>View Specifications</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </StaggerGrid>
          </div>
        </section>

        <GetInTouchCTA />
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}
