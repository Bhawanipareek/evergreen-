"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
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
import { GALLERY_MEDIA } from "@/data/sitePages";

const GALLERY_CATEGORIES = [
  "All Media",
  "Plant & Machinery",
  "Mining & Ore",
  "Products & Lab",
  "Leadership & Works",
] as const;

export default function GalleryPage() {
  const [activeCat, setActiveCat] =
    useState<(typeof GALLERY_CATEGORIES)[number]>("All Media");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCat === "All Media"
      ? GALLERY_MEDIA
      : GALLERY_MEDIA.filter((item) => item.category === activeCat);

  const activePhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  const showPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const showNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        <PageHero
          eyebrow="MEDIA GALLERY"
          title={
            <>
              Inside Our Plants, Mines &amp;{" "}
              <span className="text-[#84D00B]">Processing Works.</span>
            </>
          }
          subtitle="A visual look into Evergreen Manganese & Minerals Industries' extraction operations, 50MT rotary kiln, micronized milling lines, and quality assurance laboratories in Nagpur."
          bgImage="/frames/bento_fleet_loading.jpg"
        />

        <section className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            {/* Filter Controls */}
            <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  OPERATIONAL SHOWCASE
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-3xl">
                  Mine-To-Product Visual Archive
                </h2>
              </div>

              <div className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
                {GALLERY_CATEGORIES.map((cat) => {
                  const active = cat === activeCat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setActiveCat(cat);
                        setLightboxIndex(null);
                      }}
                      className={`shrink-0 whitespace-nowrap rounded-[4px] px-4 py-2.5 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-[#84D00B] text-[#14181B]"
                          : "border border-black/12 bg-white text-[#4A5056] hover:border-black/30"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Responsive 4-col Grid matching evergreenpl.com */}
            <StaggerGrid
              key={activeCat}
              className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group flex flex-col overflow-hidden rounded-[8px] border border-black/10 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B] hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181B1F]">
                    <img loading="lazy" decoding="async"
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                    <span className="absolute bottom-2.5 left-3 rounded-[4px] bg-white/90 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#14181B] uppercase">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-4">
                    <span className="text-[10px] font-bold tracking-wider text-[#68B000] uppercase">
                      {item.stage}
                    </span>
                    <h3 className="font-heading mt-1 text-sm font-semibold leading-snug text-[#14181B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4A5056]">
                      {item.description}
                    </p>
                  </div>
                </button>
              ))}
            </StaggerGrid>
          </div>
        </section>

        <GetInTouchCTA />
      </main>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="animate-step-enter relative w-full max-w-4xl overflow-hidden rounded-[8px] bg-[#181B1F] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close Lightbox"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#84D00B] hover:text-[#14181B]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <img loading="lazy" decoding="async"
                src={activePhoto.image}
                alt={activePhoto.title}
                className="h-full w-full object-cover"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous Photo"
                    className="absolute top-1/2 left-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#84D00B] hover:text-[#14181B]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next Photo"
                    className="absolute top-1/2 right-3 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#84D00B] hover:text-[#14181B]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-wider text-[#84D00B] uppercase">
                  {activePhoto.category} · {activePhoto.stage}
                </span>
                <span className="font-mono text-xs text-white/50">
                  {(lightboxIndex ?? 0) + 1} / {filtered.length}
                </span>
              </div>
              <h3 className="font-heading mt-2 text-lg font-semibold sm:text-xl">
                {activePhoto.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}
