"use client";

import { ReactNode, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { FULL_CONTACT_INFO } from "@/data/sitePages";
import { assetPath } from "@/lib/assetPath";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  x = 0,
  scale = 1,
  duration = 0.72,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y, x, scale },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y, x, scale, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
}

export function StaggerGrid({
  children,
  className = "",
  stagger = 0.09,
  y = 26,
}: StaggerGridProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const items = Array.from(el.children);
      if (!items.length) return;
      gsap.fromTo(
        items,
        { opacity: 0, y, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [stagger, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  bgImage?: string;
  backHref?: string;
  backLabel?: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  bgImage = "/frames/bento_mine_aerial.jpg",
  backHref = "/",
  backLabel = "Back to Home",
  children,
}: PageHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-bg-img",
        { scale: 1.09 },
        { scale: 1.0, duration: 1.4, ease: "power2.out" }
      );
      gsap.fromTo(
        ".hero-stagger",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#181B1F] pt-28 pb-16 text-white sm:pt-36 sm:pb-24"
    >
      <img
        src={assetPath(bgImage)}
        alt=""
        aria-hidden="true"
        className="hero-bg-img absolute inset-0 h-full w-full object-cover opacity-26"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#181B1F]/82 via-[#181B1F]/68 to-[#181B1F]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#84D00B]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8">
        <Link
          href={backHref}
          className="hero-stagger inline-flex items-center gap-2 text-xs font-medium text-white/70 transition-colors hover:text-[#84D00B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{backLabel}</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="hero-stagger text-[10px] font-bold tracking-[0.18em] text-[#84D00B] uppercase sm:text-[11px]">
              {eyebrow}
            </p>
            <h1 className="hero-stagger font-heading mt-2 text-3xl font-semibold leading-[1.14] tracking-tight sm:text-4xl lg:text-5xl">
              {title}
            </h1>
          </div>

          {subtitle && (
            <div className="hero-stagger lg:col-span-5">
              <p className="text-sm leading-relaxed text-white/76 sm:text-[15px]">
                {subtitle}
              </p>
            </div>
          )}
        </div>

        {children && <div className="hero-stagger mt-10">{children}</div>}
      </div>
    </section>
  );
}

interface GetInTouchCTAProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  dark?: boolean;
}

export function GetInTouchCTA({
  heading = "Looking for an expert consultation? Let us know and we will get in touch.",
  description = "Explore our range of manganese products and embark on a journey towards excellence and community empowerment. Contact us today to forge a sustainable future together.",
  primaryLabel = "Send Enquiry",
  primaryHref = "/contact-us",
  secondaryLabel = "View Products",
  secondaryHref = "/products",
  dark = false,
}: GetInTouchCTAProps) {
  return (
    <section className={dark ? "bg-[#0B0E11] py-16 sm:py-20" : "bg-[#EAF2E0] py-16 sm:py-20"}>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <Reveal>
          <div
            className={`relative overflow-hidden rounded-[8px] px-6 py-12 text-white sm:px-12 sm:py-16 ${
              dark
                ? "border border-white/10 bg-gradient-to-br from-[#12171D] via-[#10161B] to-[#0D1410]"
                : "bg-[#181B1F]"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-[#84D00B]/15 blur-3xl"
            />
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-[10px] font-bold tracking-[0.18em] text-[#84D00B] uppercase">
                  GET IN TOUCH
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
                  {heading}
                </h2>
                <p className="mt-3 max-w-2xl text-xs leading-relaxed text-white/70 sm:text-sm">
                  {description}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-4 lg:justify-end">
                <Link
                  href={primaryHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#84D00B] px-6 py-3 text-xs font-semibold text-[#14181B] transition-all hover:-translate-y-0.5 hover:bg-[#75B908]"
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={secondaryHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] border border-white/25 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#84D00B] hover:text-[#84D00B]"
                >
                  <span>{secondaryLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={FULL_CONTACT_INFO.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp with Evergreen Minerals"
      style={{ bottom: "max(16px, env(safe-area-inset-bottom))" }}
      className="group fixed right-4 z-40 inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-black/25 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1FB858] active:scale-95 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0 sm:h-4 sm:w-4" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
