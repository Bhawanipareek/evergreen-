"use client";

import { assetPath } from "@/lib/assetPath";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Compass,
  Factory,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Target,
  Truck,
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
import AboutSatelliteScroll from "@/components/AboutSatelliteScroll";
import { ABOUT_DATA } from "@/data/sitePages";
import { COMPANY_METRICS } from "@/data/evergreen";

const VALUE_ICONS = [Award, Leaf, HeartHandshake];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        <PageHero
          eyebrow={ABOUT_DATA.eyebrow}
          title={
            <>
              {ABOUT_DATA.headline} —{" "}
              <span className="text-[#84D00B]">Since 1992.</span>
            </>
          }
          subtitle={ABOUT_DATA.subheadline}
          bgImage="/images/bento_kiln.jpg"
        >
          <div className="grid grid-cols-2 gap-4 border-t border-white/12 pt-8 sm:grid-cols-4">
            {COMPANY_METRICS.map((m) => (
              <div key={m.value}>
                <span className="font-heading block text-2xl font-semibold text-[#84D00B] sm:text-3xl">
                  {m.value}
                </span>
                <span className="mt-1 block text-xs text-white/70">{m.label}</span>
              </div>
            ))}
          </div>
        </PageHero>

        {/* Story Section */}
        <section className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-6">
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  OUR HERITAGE · EMPIRE GROUP
                </p>
                <h2 className="font-heading mt-2.5 text-2xl font-semibold leading-tight tracking-tight text-[#14181B] sm:text-4xl">
                  From Modest Beginnings To A Trusted Name In Manganese.
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4A5056]">
                  {ABOUT_DATA.storyParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#84D00B] px-5 py-2.5 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908]"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/certificates"
                    className="inline-flex items-center gap-2 rounded-[4px] border border-black/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#14181B] transition-colors hover:border-black"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#68B000]" />
                    <span>View Certifications</span>
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.12} className="lg:col-span-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 overflow-hidden rounded-[6px] border border-black/8 bg-[#181B1F]">
                    <img loading="lazy" decoding="async"
                      src={assetPath("/images/bento_kiln.jpg")}
                      alt="Evergreen 50MT Rotary Kiln"
                      className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-64"
                    />
                  </div>
                  <div className="overflow-hidden rounded-[6px] border border-black/8 bg-[#181B1F]">
                    <img loading="lazy" decoding="async"
                      src={assetPath("/frames/bento_mine_aerial.jpg")}
                      alt="Manganese Mine Extraction"
                      className="h-40 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-44"
                    />
                  </div>
                  <div className="overflow-hidden rounded-[6px] border border-black/8 bg-[#181B1F]">
                    <img loading="lazy" decoding="async"
                      src={assetPath("/frames/bento_powder_dish.jpg")}
                      alt="Refined Manganese Powder"
                      className="h-40 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-44"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Seamless Scroll-Driven Visual Interlude (No Text / No Video UI) */}
        <AboutSatelliteScroll />

        {/* =====================================================================
            NIGHT MODE — Seamless Day-to-Night Transition Below Satellite Map
        ===================================================================== */}

        {/* Leadership Team — Staggered 3-Card Editorial Showcase (Night Mode) */}
        <section className="relative overflow-hidden bg-[#0B0E11] py-20 text-white sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[620px] -translate-x-1/2 rounded-full bg-[#84D00B]/[0.08] blur-[120px]"
          />
          <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-10">
            {/* Centered Editorial Header matching reference */}
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-bold tracking-[0.24em] text-[#84D00B] uppercase">
                LEADERSHIP
              </p>
              <h2 className="font-heading mt-3 text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl">
                Meet Our Leadership Team.
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-white/68 sm:text-base">
                Guided by visionaries driving manganese excellence since 1992.
              </p>
            </Reveal>

            {/* Staggered 3-Card Grid (Center card stepped down just like reference) */}
            <StaggerGrid className="mt-14 grid grid-cols-1 items-start gap-7 md:grid-cols-3 lg:gap-9">
              {ABOUT_DATA.leadership.map((leader, idx) => (
                <article
                  key={leader.name}
                  className={`group overflow-hidden rounded-[14px] border border-white/10 bg-[#12171D] shadow-xl shadow-black/35 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#84D00B]/55 hover:shadow-[0_18px_48px_rgba(132,208,11,0.12)] ${
                    idx === 1 ? "md:mt-14" : ""
                  }`}
                >
                  {/* Upper Studio Portrait Stage */}
                  <div className="relative aspect-[1/0.96] w-full overflow-hidden bg-[#F6F7F4]">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Floating Name Pill Badge (exact bottom-right position) */}
                    <div className="absolute right-2.5 bottom-2.5 z-10 inline-flex min-w-[148px] items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#14181B] shadow-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#68B000]" />
                      <span>{leader.name}</span>
                    </div>
                  </div>

                  {/* Signature Numbered Accent Strip (01 / 02 / 03) */}
                  <div className="bg-[#DCE8C8] px-6 py-2.5">
                    <span className="font-heading text-xs font-bold tracking-wider text-[#14181B]">
                      {leader.number}
                    </span>
                  </div>

                  {/* Dark Nocturnal Info Body */}
                  <div className="p-6 sm:p-7">
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-white">
                      {leader.role}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/68 sm:text-[13.5px]">
                      {leader.bio}
                    </p>
                  </div>
                </article>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Company Introduction & Network of Associates (Deep Nocturnal Slate) */}
        <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#0E1318] py-16 text-white sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#38BDF8]/[0.05] blur-[110px]"
          />
          <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <Reveal className="lg:col-span-5">
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#84D00B] uppercase">
                  {ABOUT_DATA.introduction.eyebrow}
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
                  {ABOUT_DATA.introduction.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {ABOUT_DATA.introduction.body}
                </p>
              </Reveal>

              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#84D00B] uppercase">
                    NETWORK OF ASSOCIATES
                  </p>
                  <p className="mt-1.5 text-sm text-white/68">
                    Have a look at our network of associates, each dedicated to excellence,
                    driving innovation and progress.
                  </p>
                </Reveal>
                <StaggerGrid className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {ABOUT_DATA.associates.map((assoc, idx) => (
                    <div
                      key={assoc.name}
                      className="flex items-start gap-3.5 rounded-[6px] border border-white/10 bg-[#141A21]/90 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#84D00B]/50 hover:shadow-[0_8px_30px_rgba(132,208,11,0.07)]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#84D00B]/25 bg-[#84D00B]/12 text-[#84D00B]">
                        {idx < 3 ? (
                          <Truck className="h-4 w-4" />
                        ) : (
                          <Building2 className="h-4 w-4" />
                        )}
                      </span>
                      <div>
                        <h3 className="font-heading text-sm font-semibold text-white">
                          {assoc.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-white/65">
                          {assoc.focus}
                        </p>
                      </div>
                    </div>
                  ))}
                </StaggerGrid>
              </div>
            </div>
          </div>
        </section>

        {/* Vision, Mission & Infrastructure (Deep Night) */}
        <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#0B0E11] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <Reveal className="max-w-2xl">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#84D00B] uppercase">
                DIRECTION &amp; CAPABILITY
              </p>
              <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                Vision, Mission &amp; State-of-the-Art Infrastructure.
              </h2>
            </Reveal>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-[6px] border border-white/10 bg-gradient-to-b from-[#141A21] to-[#10141A] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B]/50 sm:p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#84D00B]/15 text-[#84D00B]">
                  <Compass className="h-5 w-5" />
                </span>
                <h3 className="font-heading mt-4 text-lg font-semibold text-white">
                  Our Vision
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-white/70 sm:text-sm">
                  {ABOUT_DATA.vision}
                </p>
              </div>

              <div className="rounded-[6px] border border-white/10 bg-gradient-to-b from-[#141A21] to-[#10141A] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B]/50 sm:p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#84D00B]/15 text-[#84D00B]">
                  <Target className="h-5 w-5" />
                </span>
                <h3 className="font-heading mt-4 text-lg font-semibold text-white">
                  Our Mission
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-white/70 sm:text-sm">
                  {ABOUT_DATA.mission}
                </p>
              </div>

              <div className="rounded-[6px] border border-white/10 bg-gradient-to-b from-[#141A21] to-[#10141A] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B]/50 sm:p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#84D00B]/15 text-[#84D00B]">
                  <Factory className="h-5 w-5" />
                </span>
                <h3 className="font-heading mt-4 text-lg font-semibold text-white">
                  State-of-the-Art Infrastructure
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-white/70 sm:text-sm">
                  {ABOUT_DATA.infrastructure}
                </p>
              </div>
            </StaggerGrid>
          </div>
        </section>

        {/* Core Values (Nocturnal Charcoal + Luminous Accents) */}
        <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#0F1419] py-16 text-white sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#84D00B]/[0.06] blur-[120px]"
          />
          <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-10">
            <Reveal className="max-w-xl">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#84D00B] uppercase">
                OUR VALUES
              </p>
              <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                We prioritize quality at every stage.
              </h2>
            </Reveal>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {ABOUT_DATA.values.map((val, idx) => {
                const Icon = VALUE_ICONS[idx] || Award;
                return (
                  <div
                    key={val.title}
                    className="rounded-[6px] border border-white/10 bg-[#151B22]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B]/50 hover:shadow-[0_12px_36px_rgba(132,208,11,0.08)] sm:p-7"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#84D00B]/25 bg-[#84D00B]/12 text-[#84D00B]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-heading mt-4 text-lg font-semibold text-white">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/68 sm:text-sm">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        <GetInTouchCTA dark />
      </main>

      <FloatingWhatsApp />
      <Footer darkBand />
    </div>
  );
}
