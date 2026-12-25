"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Package } from "lucide-react";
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
import { PRODUCT_METRICS, PRODUCT_PAGES } from "@/data/sitePages";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        <PageHero
          eyebrow="OUR PRODUCTS"
          title={
            <>
              Discover Our{" "}
              <span className="text-[#84D00B]">Product Portfolio.</span>
            </>
          }
          subtitle="Explore our range of high-quality manganese products tailored for batteries, water filtration, ceramics, agriculture, animal nutrition, and industrial chemical processes."
          bgImage="/frames/bento_crushing_milling.jpg"
        >
          <div className="grid grid-cols-2 gap-4 border-t border-white/12 pt-8 sm:grid-cols-4">
            {PRODUCT_METRICS.map((m) => (
              <div key={m.value}>
                <span className="font-heading block text-xl font-semibold text-[#84D00B] sm:text-2xl">
                  {m.value}
                </span>
                <span className="mt-1 block text-xs text-white/70">{m.label}</span>
              </div>
            ))}
          </div>
        </PageHero>

        {/* Product Portfolio Cards */}
        <section className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  INNOVATIVE MINERAL SOLUTIONS
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-4xl">
                  5 Verified Manganese Compounds.
                </h2>
              </div>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#84D00B] px-5 py-2.5 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908]"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {PRODUCT_PAGES.map((product) => (
                <article
                  key={product.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-[6px] border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B] hover:shadow-lg"
                >
                  <div>
                    <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-b from-[#F4F6F1] to-[#E6ECE0] p-6">
                      <img loading="lazy" decoding="async"
                        src={product.plateImage}
                        alt={product.name}
                        className="h-full w-full object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-108"
                      />
                      <span className="absolute top-3.5 left-3.5 rounded-[4px] bg-[#181B1F] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#84D00B]">
                        {product.index} · {product.formula}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap gap-1.5">
                        {product.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-[4px] bg-[#EAF2E0] px-2 py-0.5 text-[10px] font-semibold text-[#4E8500]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-heading mt-3 text-lg font-semibold leading-snug text-[#14181B]">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-[#4A5056] sm:text-[13px]">
                        {product.cardSummary}
                      </p>

                      <div className="mt-4 space-y-1.5 border-t border-black/8 pt-3.5 text-xs text-[#3D4349]">
                        <div className="flex items-center gap-2">
                          <Layers className="h-3.5 w-3.5 shrink-0 text-[#68B000]" />
                          <span className="truncate">{product.grade}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Package className="h-3.5 w-3.5 shrink-0 text-[#68B000]" />
                          <span className="truncate">{product.packaging}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 border-t border-black/8 bg-[#FDFCFB] px-6 py-4">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[4px] bg-[#181B1F] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#84D00B] hover:text-[#14181B]"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/contact-us?product=${encodeURIComponent(product.name)}`}
                      className="inline-flex items-center justify-center rounded-[4px] border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#14181B] transition-colors hover:border-[#84D00B] hover:bg-[#EAF2E0]"
                    >
                      Enquire Now
                    </Link>
                  </div>
                </article>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Quick Technical Comparison Matrix */}
        <section className="bg-[#EAF2E0] py-16 sm:py-20">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <Reveal>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                AT-A-GLANCE SPECIFICATION MATRIX
              </p>
              <h2 className="font-heading mt-1.5 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-3xl">
                Compare Grades, Forms &amp; Packaging
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="mt-8 overflow-hidden rounded-[6px] border border-black/10 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                  <thead className="border-b border-black/8 bg-[#FDFCFB] text-[11px] font-semibold tracking-wider text-[#737A80] uppercase">
                    <tr>
                      <th className="px-5 py-4">Product</th>
                      <th className="px-5 py-4">Formula</th>
                      <th className="px-5 py-4">Assay / Mesh</th>
                      <th className="px-5 py-4">Form</th>
                      <th className="px-5 py-4">Packaging</th>
                      <th className="px-5 py-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/6">
                    {PRODUCT_PAGES.map((p) => (
                      <tr key={p.slug} className="transition-colors hover:bg-[#EAF2E0]/40">
                        <td className="px-5 py-4 font-semibold text-[#14181B]">
                          {p.name}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-[#4A5056]">
                          {p.formula}
                        </td>
                        <td className="px-5 py-4 text-[#4A5056]">{p.purityRange}</td>
                        <td className="px-5 py-4 text-[#4A5056]">{p.form}</td>
                        <td className="px-5 py-4 text-[#4A5056]">{p.packaging}</td>
                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/products/${p.slug}`}
                            className="inline-flex items-center gap-1 font-semibold text-[#4E8500] hover:underline"
                          >
                            <span>Specs</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal delay={0.14} className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#3D4349]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#5B9300]" />
                ISO 9001:2015, WHO-GMP, FAMI-QS &amp; NON-GMO Certified
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#5B9300]" />
                Custom mesh sizing &amp; export bulk packaging available
              </span>
            </Reveal>
          </div>
        </section>

        <GetInTouchCTA />
      </main>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}
