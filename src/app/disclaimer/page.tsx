"use client";

import { CheckCircle2, Scale } from "lucide-react";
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
import { DISCLAIMER_DATA } from "@/data/sitePages";

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        <PageHero
          eyebrow="LEGAL NOTICE"
          title={
            <>
              Website <span className="text-[#84D00B]">Disclaimer.</span>
            </>
          }
          subtitle="Terms of information use, intellectual property, liability limitations, and governing law for Evergreen Manganese & Minerals Industries Pvt. Ltd."
          bgImage="/frames/bento_hero_ore.jpg"
        />

        <section className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1000px] px-5 sm:px-10">
            <Reveal>
              <div className="rounded-[6px] border border-[#84D00B]/40 bg-[#EAF2E0] p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-[#4E8500]">
                  <Scale className="h-5 w-5" />
                  <span className="text-xs font-bold tracking-wider uppercase">
                    General Information Notice
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#14181B]">
                  {DISCLAIMER_DATA.intro}
                </p>
              </div>
            </Reveal>

            <StaggerGrid className="mt-8 space-y-5">
              {DISCLAIMER_DATA.sections.map((sec) => (
                <article
                  key={sec.number}
                  className="rounded-[6px] border border-black/10 bg-white p-6 transition-colors hover:border-[#84D00B]/60 sm:p-7"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#68B000]">
                      {sec.number}
                    </span>
                    <h2 className="font-heading text-lg font-semibold text-[#14181B]">
                      {sec.title}
                    </h2>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4A5056] sm:text-sm">
                    {sec.content}
                  </p>
                  {sec.bullets && (
                    <ul className="mt-4 space-y-2 border-t border-black/8 pt-4">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#2D3339] sm:text-[13px]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#68B000]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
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
