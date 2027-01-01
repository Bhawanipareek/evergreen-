"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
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
import { BLOG_POSTS } from "@/data/sitePages";

const ALL_CATEGORIES = [
  "All Articles",
  ...Array.from(new Set(BLOG_POSTS.map((p) => p.category))),
];

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Articles");

  const filteredPosts =
    selectedCategory === "All Articles"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        <PageHero
          eyebrow="OUR BLOGS · INDUSTRY INSIGHTS"
          title={
            <>
              Our Articles &amp;{" "}
              <span className="text-[#84D00B]">Technical Perspectives.</span>
            </>
          }
          subtitle="Explore insights from Evergreen Minerals on 30 years of manganese manufacturing, battery technology, potable water treatment, sustainable agriculture, and community empowerment."
          bgImage="/images/blog_sourcing.jpg"
        />

        <section className="bg-[#FDFCFB] py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  PUBLISHED ARTICLES
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-3xl">
                  Knowledge From Central India&apos;s Manganese Specialists
                </h2>
              </div>

              <div className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
                {ALL_CATEGORIES.map((cat) => {
                  const active = cat === selectedCategory;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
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

            <StaggerGrid
              key={selectedCategory}
              className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-[8px] border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#84D00B] hover:shadow-lg"
                >
                  <div>
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="block h-52 w-full overflow-hidden bg-[#181B1F]"
                    >
                      <img loading="lazy" decoding="async"
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-106"
                      />
                    </Link>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-bold tracking-wide text-[#5B9300] uppercase">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#737A80]">
                          <Clock className="h-3 w-3" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="font-heading mt-2 text-lg font-semibold leading-snug text-[#14181B] transition-colors group-hover:text-[#4E8500]">
                        <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#4A5056] sm:text-[13px]">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/8 px-6 py-4">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#14181B] transition-colors group-hover:text-[#4E8500]"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#68B000]" />
                      <span>Read More</span>
                    </Link>
                    <Link
                      href={`/blogs/${post.slug}`}
                      aria-label={`Read ${post.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-black/15 transition-colors group-hover:border-[#84D00B] group-hover:bg-[#84D00B]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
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
