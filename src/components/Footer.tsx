"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { CERTIFICATIONS, CONTACT_INFO } from "@/data/evergreen";
import { PRODUCT_PAGES } from "@/data/sitePages";

export default function Footer({ darkBand = false }: { darkBand?: boolean }) {
  return (
    <>
      {/* Sage-Green (or Night-Mode Dark) Band + Dark "Call Us" Box */}
      <section
        className={`${
          darkBand ? "bg-[#0B0E11]" : "bg-[#EAF2E0]"
        } px-6 py-10 sm:px-10 sm:py-12`}
      >
        <div className="mx-auto max-w-[1220px]">
          <a
            href="tel:+919373162747"
            className={`group flex flex-col items-center justify-center rounded-[4px] px-6 py-10 text-center text-white transition-colors sm:py-12 ${
              darkBand
                ? "border border-white/10 bg-[#14191F] hover:border-[#84D00B]/40 hover:bg-[#192028]"
                : "bg-[#1C2024] hover:bg-[#23282D]"
            }`}
          >
            <span className="font-heading text-2xl font-medium tracking-tight sm:text-[28px]">
              Call Us
            </span>
            <span className="mt-1.5 text-xs font-medium tracking-wide text-white/65 group-hover:text-[#84D00B]">
              +91-9373162747 · +91-8007325000 (Nagpur Commercial Desk)
            </span>
          </a>
        </div>
      </section>

      {/* Complete Dark Charcoal Industrial Footer */}
      <footer className="bg-[#181B1F] pt-16 pb-10 text-white/80">
        <div className="mx-auto max-w-[1220px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
            {/* Col 1: Brand & Certified Credentials */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#84D00B] font-heading text-xs font-bold text-[#14181B]">
                  Mn
                </span>
                <span className="font-heading text-lg font-semibold tracking-tight text-white">
                  Evergreen Minerals
                </span>
              </Link>

              <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/65 sm:text-[13px]">
                {CONTACT_INFO.legalName} ({CONTACT_INFO.group}). Indian manufacturer and
                global supplier of high-purity manganese powders, catalytic filtration
                granules, and liquid mineral solutions.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {CERTIFICATIONS.map((c) => (
                  <span
                    key={c.code}
                    className="rounded-[4px] border border-white/12 bg-white/5 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#84D00B]"
                  >
                    {c.code}
                  </span>
                ))}
              </div>
            </div>

            {/* Col 2: Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-xs font-semibold tracking-[0.16em] text-white uppercase">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/65 sm:text-[13px]">
                <li>
                  <Link href="/about" className="transition-colors hover:text-[#84D00B]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="transition-colors hover:text-[#84D00B]">
                    Our Products
                  </Link>
                </li>
                <li>
                  <Link href="/certificates" className="transition-colors hover:text-[#84D00B]">
                    Certificates
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="transition-colors hover:text-[#84D00B]">
                    Blogs &amp; Articles
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="transition-colors hover:text-[#84D00B]">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="transition-colors hover:text-[#84D00B]">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="transition-colors hover:text-[#84D00B]">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Manganese Product Range */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-xs font-semibold tracking-[0.16em] text-white uppercase">
                Manganese Range
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/65 sm:text-[13px]">
                {PRODUCT_PAGES.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="transition-colors hover:text-[#84D00B]"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Head Office & Nagpur Works */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-xs font-semibold tracking-[0.16em] text-white uppercase">
                Contact &amp; Works
              </h3>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-white/65">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#84D00B]" />
                  <span>{CONTACT_INFO.headOffice}</span>
                </li>
                {CONTACT_INFO.works.map((w) => (
                  <li key={w.name} className="pl-6 text-[11px] text-white/55">
                    <strong className="text-white/80">{w.name}:</strong> {w.address}
                  </li>
                ))}
                <li className="flex items-center gap-2.5 pt-1">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#84D00B]" />
                  <a
                    href="tel:+919373162747"
                    className="text-white/85 transition-colors hover:text-[#84D00B]"
                  >
                    +91-9373162747 / +91-8007325000
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#84D00B]" />
                  <a
                    href="mailto:sales@evergreenpl.com"
                    className="text-white/85 transition-colors hover:text-[#84D00B]"
                  >
                    sales@evergreenpl.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Back-to-Top Row */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-white/45 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {CONTACT_INFO.legalName} All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/disclaimer"
                className="text-white/65 transition-colors hover:text-[#84D00B]"
              >
                Disclaimer
              </Link>
              <Link
                href="/policies"
                className="text-white/65 transition-colors hover:text-[#84D00B]"
              >
                Policies
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 text-white/65 transition-colors hover:text-[#84D00B]"
              >
                <span>Industrial Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={CONTACT_INFO.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-white/65 transition-colors hover:text-[#84D00B]"
              >
                <span>evergreenpl.com</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
