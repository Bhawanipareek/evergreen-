"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import {
  FloatingWhatsApp,
  PageHero,
  Reveal,
  StaggerGrid,
} from "@/components/MotionPrimitives";
import { FULL_CONTACT_INFO, PRODUCT_PAGES } from "@/data/sitePages";

const COUNTRY_CODES = [
  { code: "+91", label: "IN (+91)" },
  { code: "+1", label: "US (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+971", label: "AE (+971)" },
  { code: "+49", label: "DE (+49)" },
  { code: "+65", label: "SG (+65)" },
];

function ContactFormBlock() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") || "";

  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState(initialProduct || PRODUCT_PAGES[0].name);
  const [message, setMessage] = useState(
    initialProduct ? `I would like to request a quote for ${initialProduct}.` : ""
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProduct) {
      setProduct(initialProduct);
      setMessage((prev) =>
        prev.trim() ? prev : `I would like to request a quote for ${initialProduct}.`
      );
    }
  }, [initialProduct]);

  const mailtoHref = `mailto:sales@evergreenpl.com?subject=${encodeURIComponent(
    `Enquiry: ${product}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${countryCode} ${phone}\nEmail: ${email}\nProduct: ${product}\n\nMessage:\n${message}`
  )}`;

  const whatsappHref = `https://wa.me/919373162747?text=${encodeURIComponent(
    `Hello Evergreen Minerals, my name is ${name || "a buyer"} (${countryCode} ${phone}). I am enquiring about ${product}: ${message}`
  )}`;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-4 rounded-[6px] border border-black/10 bg-white p-6 shadow-xs sm:p-8"
    >
      <div>
        <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
          SEND AN ENQUIRY
        </p>
        <h2 className="font-heading mt-1.5 text-2xl font-semibold text-[#14181B]">
          Request Commercial Pricing &amp; COA
        </h2>
      </div>

      <div>
        <label htmlFor="c-name" className="block text-xs font-medium text-[#14181B]">
          Your Name <span className="text-red-500">*</span>
        </label>
        <input
          id="c-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className="mt-1.5 w-full rounded-[4px] border border-black/15 bg-[#FDFCFB] px-4 py-3 text-xs text-[#14181B] placeholder:text-[#9AA1A8] focus:border-[#84D00B] focus:bg-white focus:outline-none sm:text-sm"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="sm:col-span-4">
          <label htmlFor="c-code" className="block text-xs font-medium text-[#14181B]">
            Code
          </label>
          <select
            id="c-code"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="mt-1.5 w-full rounded-[4px] border border-black/15 bg-[#FDFCFB] px-3 py-3 text-xs text-[#14181B] focus:border-[#84D00B] focus:bg-white focus:outline-none sm:text-sm"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-8">
          <label htmlFor="c-phone" className="block text-xs font-medium text-[#14181B]">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="c-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone / WhatsApp number"
            className="mt-1.5 w-full rounded-[4px] border border-black/15 bg-[#FDFCFB] px-4 py-3 text-xs text-[#14181B] placeholder:text-[#9AA1A8] focus:border-[#84D00B] focus:bg-white focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-email" className="block text-xs font-medium text-[#14181B]">
            Your Email <span className="text-red-500">*</span>
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-[4px] border border-black/15 bg-[#FDFCFB] px-4 py-3 text-xs text-[#14181B] placeholder:text-[#9AA1A8] focus:border-[#84D00B] focus:bg-white focus:outline-none sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="c-product" className="block text-xs font-medium text-[#14181B]">
            Product of Interest
          </label>
          <select
            id="c-product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="mt-1.5 w-full rounded-[4px] border border-black/15 bg-[#FDFCFB] px-3 py-3 text-xs text-[#14181B] focus:border-[#84D00B] focus:bg-white focus:outline-none sm:text-sm"
          >
            {PRODUCT_PAGES.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="General / Multi-Product Bulk Order">
              General / Multi-Product Bulk Order
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="block text-xs font-medium text-[#14181B]">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="c-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Specify grade/assay, mesh size, quantity (MT), packaging, and destination..."
          className="mt-1.5 w-full rounded-[4px] border border-black/15 bg-[#FDFCFB] px-4 py-3 text-xs text-[#14181B] placeholder:text-[#9AA1A8] focus:border-[#84D00B] focus:bg-white focus:outline-none sm:text-sm"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#84D00B] px-6 py-3.5 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908] sm:text-sm"
      >
        <span>Send an Enquiry</span>
        <ArrowRight className="h-4 w-4" />
      </button>

      {submitted && (
        <div className="animate-step-enter rounded-[6px] border border-[#84D00B] bg-[#EAF2E0] p-4 text-xs text-[#14181B]">
          <div className="flex items-center gap-2 font-semibold text-[#3C6600]">
            <CheckCircle2 className="h-4 w-4" />
            <span>Your enquiry for {product} is ready!</span>
          </div>
          <p className="mt-1.5 text-[#3D4349]">
            Choose your preferred channel below to dispatch immediately to our Nagpur
            commercial desk:
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#181B1F] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2A3036]"
            >
              <Mail className="h-3.5 w-3.5 text-[#84D00B]" />
              <span>Send via Email</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#25D366] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1FB858]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Send via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </form>
  );
}

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        <PageHero
          eyebrow="CONTACT US"
          title={
            <>
              Get In Touch With{" "}
              <span className="text-[#84D00B]">Evergreen Minerals.</span>
            </>
          }
          subtitle="Connect directly with our Nagpur head office and manufacturing units for bulk manganese pricing, batch Certificates of Analysis, custom mesh grading, and export logistics."
          bgImage="/frames/bento_pit_descent.jpg"
        />

        <section className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Enquiry Form */}
              <Reveal className="lg:col-span-7">
                <Suspense
                  fallback={
                    <div className="h-[460px] rounded-[6px] border border-black/10 bg-white p-8" />
                  }
                >
                  <ContactFormBlock />
                </Suspense>
              </Reveal>

              {/* Right: Offices, Works, Phones & Emails */}
              <div className="space-y-5 lg:col-span-5">
                <StaggerGrid className="space-y-5">
                  {/* Head Office */}
                  <div className="rounded-[6px] border border-black/10 bg-white p-6">
                    <div className="flex items-center gap-2.5 text-[#5B9300]">
                      <Building2 className="h-4 w-4" />
                      <span className="text-[11px] font-bold tracking-wider uppercase">
                        Head Office
                      </span>
                    </div>
                    <h3 className="font-heading mt-2 text-base font-semibold text-[#14181B]">
                      {FULL_CONTACT_INFO.legalName}
                    </h3>
                    <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-[#4A5056] sm:text-sm">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#68B000]" />
                      <span>{FULL_CONTACT_INFO.headOffice}</span>
                    </p>
                  </div>

                  {/* Manufacturing Works */}
                  <div className="rounded-[6px] border border-black/10 bg-white p-6">
                    <div className="flex items-center gap-2.5 text-[#5B9300]">
                      <Factory className="h-4 w-4" />
                      <span className="text-[11px] font-bold tracking-wider uppercase">
                        Manufacturing Works (2 Plants)
                      </span>
                    </div>
                    <div className="mt-3 space-y-4">
                      {FULL_CONTACT_INFO.works.map((w) => (
                        <div
                          key={w.name}
                          className="rounded-[4px] border border-black/8 bg-[#F8FAF5] p-3.5"
                        >
                          <p className="font-heading text-xs font-semibold text-[#14181B]">
                            {w.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#4A5056]">
                            {w.address}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Phones & Emails */}
                  <div className="rounded-[6px] border border-black/10 bg-[#181B1F] p-6 text-white">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-[#84D00B] uppercase">
                      DIRECT COMMERCIAL DESK
                    </p>

                    <div className="mt-4 space-y-2.5">
                      {FULL_CONTACT_INFO.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                          className="flex items-center gap-2.5 text-sm font-semibold text-white transition-colors hover:text-[#84D00B]"
                        >
                          <Phone className="h-4 w-4 text-[#84D00B]" />
                          <span>{phone}</span>
                        </a>
                      ))}
                    </div>

                    <div className="mt-5 space-y-2.5 border-t border-white/12 pt-4">
                      {FULL_CONTACT_INFO.emails.map((em) => (
                        <a
                          key={em.address}
                          href={`mailto:${em.address}`}
                          className="flex items-center justify-between gap-2 text-xs text-white/80 transition-colors hover:text-[#84D00B]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Mail className="h-3.5 w-3.5 text-[#84D00B]" />
                            <span className="font-medium text-white">{em.address}</span>
                          </span>
                          <span className="text-[11px] text-white/50">{em.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </StaggerGrid>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}
