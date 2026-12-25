"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import {
  FloatingWhatsApp,
  GetInTouchCTA,
  Reveal,
  StaggerGrid,
} from "@/components/MotionPrimitives";
import { BLOG_POSTS, PRODUCT_PAGES } from "@/data/sitePages";

export default function BlogArticlePage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
  const morePosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        {/* Article Hero Banner */}
        <section className="relative overflow-hidden bg-[#181B1F] pt-28 pb-14 text-white sm:pt-36 sm:pb-20">
          <img
            src={post.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#181B1F]/88 via-[#181B1F]/76 to-[#181B1F]" />

          <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-10">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/70 transition-colors hover:text-[#84D00B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to All Articles</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="rounded-[4px] bg-[#84D00B] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#14181B] uppercase">
                {post.category}
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-white/20 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/80"
                >
                  {tag}
                </span>
              ))}
              <span className="inline-flex items-center gap-1 pl-1 text-xs text-white/65">
                <Clock className="h-3.5 w-3.5 text-[#84D00B]" />
                {post.readTime}
              </span>
            </div>

            <h1 className="font-heading mt-4 max-w-4xl text-2xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              {post.title}
            </h1>
          </div>
        </section>

        {/* Main Article + Sticky Product Sidebar */}
        <section className="bg-[#FDFCFB] py-14 sm:py-20">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Main Article Column */}
              <article className="lg:col-span-8">
                <Reveal>
                  <div className="overflow-hidden rounded-[6px] border border-black/10 bg-[#181B1F]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="max-h-[420px] w-full object-cover"
                    />
                  </div>
                </Reveal>

                <div className="mt-8 space-y-8">
                  {post.sections.map((sec) => (
                    <Reveal key={sec.heading}>
                      <h2 className="font-heading text-xl font-semibold tracking-tight text-[#14181B] sm:text-2xl">
                        {sec.heading}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#3D4349] sm:text-[15.5px]">
                        {sec.body}
                      </p>
                    </Reveal>
                  ))}

                  <Reveal>
                    <div className="rounded-[6px] border border-[#84D00B]/50 bg-[#EAF2E0] p-6 sm:p-7">
                      <p className="text-[10px] font-bold tracking-[0.18em] text-[#4E8500] uppercase">
                        PARTNER WITH EVERGREEN MINERALS
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#14181B]">
                        {post.ctaParagraph}
                      </p>
                      <Link
                        href="/contact-us"
                        className="mt-5 inline-flex items-center gap-2 rounded-[4px] bg-[#181B1F] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#84D00B] hover:text-[#14181B]"
                      >
                        <span>Contact Evergreen Minerals</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </article>

              {/* Right Sidebar: Browse Products */}
              <aside className="lg:col-span-4">
                <div className="sticky top-28 space-y-6">
                  <Reveal>
                    <div className="rounded-[6px] border border-black/10 bg-white p-6">
                      <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                        BROWSE PRODUCTS
                      </p>
                      <h3 className="font-heading mt-1.5 text-lg font-semibold text-[#14181B]">
                        Our Manganese Range
                      </h3>

                      <div className="mt-4 divide-y divide-black/8">
                        {PRODUCT_PAGES.map((prod) => (
                          <div
                            key={prod.slug}
                            className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-[#14181B]">
                                {prod.name}
                              </p>
                              <p className="font-mono text-[11px] text-[#737A80]">
                                {prod.formula} · {prod.purityRange}
                              </p>
                            </div>
                            <Link
                              href={`/products/${prod.slug}`}
                              className="shrink-0 rounded-[4px] border border-black/12 px-2.5 py-1.5 text-[11px] font-semibold text-[#14181B] transition-colors hover:border-[#84D00B] hover:bg-[#84D00B]"
                            >
                              View
                            </Link>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-col gap-2.5 border-t border-black/8 pt-5">
                        <Link
                          href="/contact-us"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#84D00B] px-4 py-2.5 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908]"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>Send an Enquiry</span>
                        </Link>
                        <Link
                          href="/products"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] border border-black/15 px-4 py-2.5 text-xs font-semibold text-[#14181B] transition-colors hover:border-black"
                        >
                          <span>Explore All Products</span>
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Read More Articles */}
        <section className="border-t border-black/8 bg-[#F8FAF5] py-16 sm:py-20">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-10">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  KEEP READING
                </p>
                <h2 className="font-heading mt-1.5 text-2xl font-semibold tracking-tight text-[#14181B]">
                  Read More Articles
                </h2>
              </div>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E8500] hover:underline"
              >
                <span>All 6 Articles</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>

            <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {morePosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blogs/${item.slug}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-[6px] border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B] hover:shadow-md"
                >
                  <div>
                    <div className="h-44 w-full overflow-hidden bg-[#181B1F]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[10px] font-bold tracking-wider text-[#5B9300] uppercase">
                        {item.category}
                      </span>
                      <h3 className="font-heading mt-1.5 text-sm font-semibold leading-snug text-[#14181B] group-hover:text-[#4E8500]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-black/8 px-5 py-3 text-xs font-semibold text-[#14181B]">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#5B9300]" />
                  </div>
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
