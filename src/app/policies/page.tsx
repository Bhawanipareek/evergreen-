"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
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
import { POLICIES_DATA } from "@/data/sitePages";

export default function PoliciesPage() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        <PageHero
          eyebrow="COMPANY POLICIES"
          title={
            <>
              Quality, Safety &amp;{" "}
              <span className="text-[#84D00B]">Sustainability Policies.</span>
            </>
          }
          subtitle={POLICIES_DATA.intro}
          bgImage="/frames/bento_crushing_milling.jpg"
        />

        <section className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  CERTIFICATIONS &amp; GOVERNANCE YOU CAN TRUST
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-4xl">
                  Our Core Operational Policies.
                </h2>
              </div>
              <Link
                href="/certificates"
                className="inline-flex items-center gap-2 rounded-[4px] border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#14181B] transition-colors hover:border-black"
              >
                <ShieldCheck className="h-4 w-4 text-[#68B000]" />
                <span>View All 4 Certifications</span>
              </Link>
            </Reveal>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {POLICIES_DATA.pillars.map((pillar) => (
                <article
                  key={pillar.code}
                  className="flex flex-col justify-between rounded-[6px] border border-black/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B] hover:shadow-md sm:p-8"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-[4px] bg-[#EAF2E0] px-2.5 py-1 font-mono text-[11px] font-bold text-[#4E8500]">
                      <FileCheck2 className="h-3.5 w-3.5" />
                      <span>{pillar.code}</span>
                    </div>
                    <h3 className="font-heading mt-4 text-xl font-semibold text-[#14181B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#4A5056] sm:text-sm">
                      {pillar.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-black/8 pt-4">
                      {pillar.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#2D3339] sm:text-[13px]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#68B000]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </StaggerGrid>

            <Reveal delay={0.1} className="mt-10 text-center">
              <Link
                href="/disclaimer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E8500] hover:underline"
              >
                <span>Also view our Website Disclaimer &amp; Usage Policy</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </section>

        <GetInTouchCTA
          primaryLabel="Send Enquiry"
          primaryHref="/contact-us"
          secondaryLabel="Request Call"
          secondaryHref="tel:+919373162747"
        />
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}
