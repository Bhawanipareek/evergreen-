"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export function scrollToAnimationProducts() {
  const originEl = document.getElementById("origin");
  if (!originEl) return false;
  const rect = originEl.getBoundingClientRect();
  const sectionTop = window.scrollY + rect.top;
  const maxScrollInSection = originEl.offsetHeight - window.innerHeight;
  window.scrollTo({
    top: sectionTop + maxScrollInSection * 0.94,
    behavior: "smooth",
  });
  return true;
}

const FIGMA_NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Certificates", href: "/certificates" },
  { label: "Blogs", href: "/blogs" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolledPastHero, setScrolledPastHero] = useState(!isHome);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setScrolledPastHero(true);
      return;
    }
    const onScroll = () => {
      const originEl = document.getElementById("origin");
      if (originEl) {
        const maxS = Math.max(1, originEl.offsetHeight - window.innerHeight);
        setScrolledPastHero(window.scrollY / maxS > 0.44);
      } else {
        setScrolledPastHero(window.scrollY > 120);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-8 sm:pt-5">
      {/* Floating frosted bar matching Figma header */}
      <div
        className={`mx-auto max-w-[1260px] rounded-[4px] transition-all duration-300 ${
          scrolledPastHero
            ? "border border-black/8 bg-white/92 text-[#14181B] shadow-[0_6px_24px_rgba(20,24,27,0.06)] backdrop-blur-md"
            : "border border-white/25 bg-white/55 text-[#14181B] backdrop-blur-md"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3 sm:px-7">
          {/* Left: Logo matching Figma */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#14181B] font-heading text-xs font-bold text-[#84D00B]">
              Mn
            </span>
            <span className="font-heading text-[15px] font-semibold tracking-tight text-[#14181B]">
              Evergreen
            </span>
          </Link>

          {/* Center: Figma Navigation Links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
            {FIGMA_NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch={true}
                  onClick={handleNavClick}
                  className={`whitespace-nowrap text-[13px] font-medium transition-colors ${
                    isActive
                      ? "font-semibold text-[#4E8500]"
                      : "text-[#14181B]/85 hover:text-[#4E8500]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Solid Green CTA Button matching Figma top-right button */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/contact-us"
              prefetch={true}
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[4px] bg-[#6AB806] px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#5DA304]"
            >
              Contact Us
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-black/15 text-[#14181B] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav className="animate-step-enter border-t border-black/10 bg-white/95 px-6 py-4 text-[#14181B] lg:hidden">
            <div className="flex flex-col gap-3">
              {FIGMA_NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`py-1.5 text-sm font-medium ${
                      isActive ? "font-semibold text-[#4E8500]" : "text-[#14181B]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact-us"
                onClick={handleNavClick}
                className="mt-1 inline-flex items-center justify-center rounded-[4px] bg-[#6AB806] px-4 py-2.5 text-xs font-semibold text-white"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
