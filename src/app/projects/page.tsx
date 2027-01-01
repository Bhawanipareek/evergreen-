"use client";

import { assetPath } from "@/lib/assetPath";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Factory,
  Layers,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import {
  CERTIFICATIONS,
  COMPANY_METRICS,
  INDUSTRIAL_PROJECTS,
  PRODUCTS,
  ProjectItem,
} from "@/data/evergreen";

const CATEGORIES = [
  "All Projects",
  "Manufacturing Plants",
  "Water Treatment",
  "Battery & Energy",
  "Agriculture & Feed",
] as const;

const GALLERY_SHOTS = [
  {
    src: assetPath("/frames/bento_mine_aerial.jpg"),
    label: "Open-Cast Manganese Mine Benches",
    stage: "Extraction · Central India Belt",
  },
  {
    src: assetPath("/frames/bento_fleet_loading.jpg"),
    label: "Pit Excavator & Haul Tipper Loading",
    stage: "Heavy Fleet Operations",
  },
  {
    src: assetPath("/frames/bento_hero_ore.jpg"),
    label: "Selected High-Purity Pyrolusite Ore",
    stage: "Incoming Assay & Grading",
  },
  {
    src: assetPath("/frames/bento_crushing_milling.jpg"),
    label: "Controlled Crushing & Micronized Milling",
    stage: "Unit I & II Processing",
  },
  {
    src: assetPath("/frames/bento_powder_dish.jpg"),
    label: "Finished Micronized Manganese Powder Dish",
    stage: "Batch COA Inspection",
  },
  {
    src: assetPath("/images/bento_kiln.jpg"),
    fallback: assetPath("/frames/bento_mine_aerial.jpg"),
    label: "50MT Rotary Kiln Reduction Facility",
    stage: "Parseoni & Butibori Works",
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>(
    "All Projects"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === "All Projects"
      ? INDUSTRIAL_PROJECTS
      : INDUSTRIAL_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#14181B]">
      <CustomCursor />
      <Navbar />

      <main>
        {/* =========================================================
            PROJECTS HERO BANNER (Figma Industrial Minimalism)
        ========================================================= */}
        <section className="relative overflow-hidden bg-[#181B1F] pt-32 pb-20 text-white sm:pt-40 sm:pb-24">
          <img loading="lazy" decoding="async"
            src={assetPath("/frames/bento_mine_aerial.jpg")}
            alt="Evergreen Minerals Nagpur Operations"
            className="absolute inset-0 h-full w-full object-cover opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#181B1F]/80 via-[#181B1F]/65 to-[#181B1F]" />

          <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-white/70 transition-colors hover:text-[#84D00B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to 3D Home Journey</span>
            </Link>

            <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#84D00B] uppercase">
                  PROJECTS &amp; PLANT INFRASTRUCTURE
                </p>
                <h1 className="font-heading mt-2 text-3xl font-semibold leading-[1.14] tracking-tight sm:text-5xl">
                  Industrial Scale Across{" "}
                  <span className="text-[#84D00B]">Manganese Processing</span> &amp; Supply.
                </h1>
              </div>

              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-white/75">
                  From Central India&apos;s largest 50MT rotary kiln in Parseoni to
                  automated micronized milling and bulk water-filtration deployments from
                  Butibori, Nagpur.
                </p>
              </div>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/12 pt-8 sm:grid-cols-4">
              {COMPANY_METRICS.map((m) => (
                <div key={m.value}>
                  <span className="font-heading block text-2xl font-semibold text-[#84D00B] sm:text-3xl">
                    {m.value}
                  </span>
                  <span className="mt-1 block text-xs text-white/70">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            FILTERABLE INDUSTRIAL PROJECTS & DEPLOYMENTS GRID
        ========================================================= */}
        <section className="bg-[#FDFCFB] py-20 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  FEATURED DEPLOYMENTS
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-4xl">
                  Plant Installations &amp; Sector Supply Programs.
                </h2>
              </div>

              {/* Category Filter Tabs — Horizontal Touch Scroll on Phones */}
              <div className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
                {CATEGORIES.map((cat) => {
                  const active = cat === activeCategory;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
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
            </div>

            {/* Project Cards Grid */}
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[4px] border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <div className="relative h-52 w-full overflow-hidden bg-[#181B1F]">
                      <img loading="lazy" decoding="async"
                        src={project.image}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = project.fallbackImage;
                        }}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 rounded-[4px] bg-white/92 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#14181B] uppercase">
                        {project.category}
                      </span>
                      <span className="absolute bottom-3 left-3.5 font-mono text-[11px] font-semibold text-[#84D00B]">
                        {project.capacityOrGrade}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-[11px] font-medium text-[#737A80]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#68B000]" />
                        <span className="truncate">{project.location}</span>
                      </div>

                      <h3 className="font-heading mt-2 text-lg font-semibold leading-snug text-[#14181B]">
                        {project.title}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#4A5056]">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/8 px-6 py-4">
                    <span className="text-xs font-semibold text-[#14181B]">
                      {project.materialSupplied}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-black/15 text-[#14181B] transition-colors group-hover:border-[#84D00B] group-hover:bg-[#84D00B]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            VERIFIED PRODUCT CATALOGUE MATRIX (#catalogue)
        ========================================================= */}
        <section id="catalogue" className="bg-[#EAF2E0] py-20 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  VERIFIED SPECIFICATIONS
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-3xl">
                  Complete Manganese Product Range (01 – 05)
                </h2>
              </div>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#84D00B] px-4 py-2 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908]"
              >
                <span>Request Batch COA &amp; Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 overflow-hidden rounded-[4px] border border-black/10 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-black/8 bg-[#FDFCFB] text-[11px] font-semibold tracking-wider text-[#737A80] uppercase">
                    <tr>
                      <th className="px-6 py-4">Product</th>
                      <th className="px-6 py-4">Formula</th>
                      <th className="px-6 py-4">Assay / Mesh</th>
                      <th className="px-6 py-4">Form</th>
                      <th className="px-6 py-4">Packaging</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/6">
                    {PRODUCTS.map((p) => (
                      <tr key={p.id} className="hover:bg-[#EAF2E0]/35">
                        <td className="px-6 py-4 font-semibold text-[#14181B]">{p.name}</td>
                        <td className="px-6 py-4 font-mono text-xs text-[#4A5056]">
                          {p.formula}
                        </td>
                        <td className="px-6 py-4 text-[#4A5056]">{p.purityRange}</td>
                        <td className="px-6 py-4 text-[#4A5056]">{p.form}</td>
                        <td className="px-6 py-4 text-[#4A5056]">{p.packaging}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Certifications Row */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.code}
                  className="flex items-start gap-3 rounded-[4px] border border-black/8 bg-white/85 p-4"
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#68B000]" />
                  <div>
                    <span className="font-heading block text-xs font-bold text-[#14181B]">
                      {c.code} · {c.title}
                    </span>
                    <span className="mt-1 block text-[11px] leading-relaxed text-[#4A5056]">
                      {c.detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            3D MINE-TO-PRODUCT VISUAL GALLERY (#gallery)
        ========================================================= */}
        <section id="gallery" className="bg-[#FDFCFB] py-20 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#68B000] uppercase">
                  GALLERY · MINE TO PRODUCT
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold tracking-tight text-[#14181B] sm:text-3xl">
                  From Open-Cast Extraction To Refined Manganese.
                </h2>
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-[4px] border border-black/15 px-4 py-2 text-xs font-semibold text-[#14181B] transition-colors hover:border-black"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Experience Interactive 3D Scroll</span>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY_SHOTS.map((shot) => (
                <div
                  key={shot.label}
                  className="group overflow-hidden rounded-[4px] border border-black/8 bg-white"
                >
                  <div className="h-52 w-full overflow-hidden bg-[#181B1F]">
                    <img loading="lazy" decoding="async"
                      src={shot.src}
                      onError={(e) => {
                        if (shot.fallback) {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = shot.fallback;
                        }
                      }}
                      alt={shot.label}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 py-4">
                    <span className="text-[10px] font-bold tracking-wider text-[#68B000] uppercase">
                      {shot.stage}
                    </span>
                    <h3 className="font-heading mt-0.5 text-sm font-semibold text-[#14181B]">
                      {shot.label}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[4px] bg-[#FDFCFB] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-[4px] bg-[#EAF2E0] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#4E8500] uppercase">
                  <Factory className="h-3.5 w-3.5" />
                  {selectedProject.code} · {selectedProject.category}
                </span>
                <h3 className="font-heading mt-2 text-xl font-semibold text-[#14181B] sm:text-2xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#737A80]">
                  {selectedProject.location} · {selectedProject.capacityOrGrade}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close Modal"
                className="rounded-[4px] border border-black/12 p-1.5 text-[#4A5056] hover:text-[#14181B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 h-56 w-full overflow-hidden rounded-[4px] bg-[#181B1F]">
              <img loading="lazy" decoding="async"
                src={selectedProject.image}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = selectedProject.fallbackImage;
                }}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#3D4349]">
              {selectedProject.summary}
            </p>

            <div className="mt-6 rounded-[4px] border border-black/8 bg-white p-4">
              <span className="text-[10px] font-bold tracking-[0.16em] text-[#68B000] uppercase">
                Technical &amp; Operational Highlights
              </span>
              <ul className="mt-3 space-y-2">
                {selectedProject.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#2D3339] sm:text-[13px]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#68B000]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#4A5056]">
                Grade: <strong className="text-[#14181B]">{selectedProject.materialSupplied}</strong>
              </span>
              <Link
                href="/#contact"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#84D00B] px-4 py-2 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908]"
              >
                <span>Enquire About This Supply Program</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
