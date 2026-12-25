"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import {
  FloatingWhatsApp,
  GetInTouchCTA,
  PageHero,
  Reveal,
  StaggerGrid,
} from "@/components/MotionPrimitives";
import { CERTIFICATES_DATA, CertificateDetail } from "@/data/sitePages";

export default function CertificatesPage() {
  const [activeCert, setActiveCert] = useState<CertificateDetail | null>(null);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        <PageHero
          eyebrow="CERTIFICATES & QUALITY ASSURANCE"
          title={
            <>
              Certifications That You{" "}
              <span className="text-[#84D00B]">Can Trust.</span>
            </>
          }
          subtitle="Evergreen Manganese & Minerals Industries Pvt. Ltd. is one of the leading manufacturers of high-quality, industry-standard manganese products. Committed to excellence, sustainability, and community empowerment since 1992."
          bgImage="/frames/bento_powder_dish.jpg"
        />

        {/* Certificate Cards Grid */}
        <section className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  INTERNATIONALLY AUDITED CREDENTIALS
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-4xl">
                  4 Global Quality &amp; Safety Certifications.
                </h2>
              </div>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#84D00B] px-5 py-2.5 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908]"
              >
                <span>Request Official Certificate Copies</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CERTIFICATES_DATA.map((cert) => (
                <article
                  key={cert.id}
                  onClick={() => setActiveCert(cert)}
                  className="group flex cursor-pointer flex-col justify-between rounded-[6px] border border-black/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B] hover:shadow-lg sm:p-8"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="inline-flex items-center gap-2 rounded-[4px] bg-[#EAF2E0] px-3 py-1.5 text-xs font-bold tracking-wider text-[#4E8500]">
                        <ShieldCheck className="h-4 w-4" />
                        <span>{cert.code}</span>
                      </div>
                      <span className="rounded-[4px] border border-black/10 bg-[#FDFCFB] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#4A5056] uppercase">
                        {cert.certificateType}
                      </span>
                    </div>

                    <h3 className="font-heading mt-4 text-xl font-semibold text-[#14181B]">
                      {cert.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#5B9300]">
                      Issued by: {cert.issuer}
                    </p>

                    <p className="mt-3.5 text-xs leading-relaxed text-[#4A5056] sm:text-sm">
                      {cert.scope}
                    </p>

                    {(cert.certificateNumber || cert.validUntil) && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {cert.certificateNumber && (
                          <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#181B1F] px-2.5 py-1 font-mono text-[11px] text-[#84D00B]">
                            <FileCheck2 className="h-3.5 w-3.5" />
                            {cert.certificateNumber}
                          </span>
                        )}
                        {cert.famiId && (
                          <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-black/10 bg-[#F8FAF5] px-2.5 py-1 font-mono text-[11px] text-[#14181B]">
                            ID: {cert.famiId}
                          </span>
                        )}
                        {cert.validUntil && (
                          <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#84D00B]/40 bg-[#EAF2E0] px-2.5 py-1 text-[11px] font-semibold text-[#3C6600]">
                            <CalendarCheck className="h-3.5 w-3.5" />
                            Valid Until {cert.validUntil}
                          </span>
                        )}
                      </div>
                    )}

                    <ul className="mt-5 space-y-2 border-t border-black/8 pt-4">
                      {cert.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-[#2D3339]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#68B000]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-black/8 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14181B] group-hover:text-[#4E8500]">
                      <BadgeCheck className="h-4 w-4 text-[#68B000]" />
                      <span>Inspect Certificate Summary</span>
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-black/15 transition-colors group-hover:border-[#84D00B] group-hover:bg-[#84D00B]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Quality Promise Banner */}
        <section className="bg-[#EAF2E0]/60 py-14 sm:py-16">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <Reveal>
              <div className="grid grid-cols-1 items-center gap-6 rounded-[6px] border border-black/8 bg-white p-6 sm:p-8 lg:grid-cols-12">
                <div className="flex items-center gap-4 lg:col-span-8">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] bg-[#181B1F] text-[#84D00B]">
                    <Award className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#14181B] sm:text-lg">
                      Batch-Wise Certificate of Analysis (COA) With Every Shipment
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5056] sm:text-sm">
                      Every domestic and export consignment is backed by in-house assay
                      verification, moisture testing, and sieve distribution reports.
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-4 lg:text-right">
                  <Link
                    href="/policies"
                    className="inline-flex items-center gap-2 rounded-[4px] border border-black/15 px-5 py-2.5 text-xs font-semibold text-[#14181B] transition-colors hover:border-black hover:bg-[#F8FAF5]"
                  >
                    <span>Read Quality Policies</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <GetInTouchCTA />
      </main>

      {/* Certificate Detail Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="animate-step-enter max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[6px] bg-[#FDFCFB] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#EAF2E0] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#4E8500] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {activeCert.code} · {activeCert.certificateType}
                </span>
                <h3 className="font-heading mt-2.5 text-xl font-semibold text-[#14181B]">
                  {activeCert.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#5B9300]">
                  Issuing Authority: {activeCert.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close Certificate Modal"
                className="rounded-[4px] border border-black/12 p-1.5 text-[#4A5056] hover:text-[#14181B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 rounded-[6px] border border-black/10 bg-[#181B1F] p-5 text-white">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-heading text-sm font-semibold text-[#84D00B]">
                  Evergreen Manganese &amp; Minerals Industries Pvt. Ltd.
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-white/60 uppercase">
                  Verified Compliance
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/80">
                {activeCert.scope}
              </p>
              {activeCert.certificateNumber && (
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3 text-[11px]">
                  <div>
                    <span className="text-white/50">Certificate No.</span>
                    <p className="font-mono font-semibold text-white">
                      {activeCert.certificateNumber}
                    </p>
                  </div>
                  {activeCert.validUntil && (
                    <div>
                      <span className="text-white/50">Valid Until</span>
                      <p className="font-mono font-semibold text-[#84D00B]">
                        {activeCert.validUntil}
                      </p>
                    </div>
                  )}
                  {activeCert.famiId && (
                    <div>
                      <span className="text-white/50">FAMI-QS ID</span>
                      <p className="font-mono font-semibold text-white">
                        {activeCert.famiId}
                      </p>
                    </div>
                  )}
                  {activeCert.category && (
                    <div>
                      <span className="text-white/50">Scope Category</span>
                      <p className="font-semibold text-white">{activeCert.category}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#4A5056]">
                Need an attested PDF copy for vendor onboarding?
              </span>
              <Link
                href="/contact-us"
                onClick={() => setActiveCert(null)}
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#84D00B] px-4 py-2.5 text-xs font-semibold text-[#14181B] hover:bg-[#75B908]"
              >
                <span>Request Copy</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}
