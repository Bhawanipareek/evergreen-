"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { EvergreenHeaderLogo } from "@/components/EvergreenLogo";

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
    <header className="fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-8 sm:pt-5">
      {/* Floating frosted bar matching Figma header */}
      <div
        className={`mx-auto max-w-[1280px] rounded-[8px] transition-all duration-300 ${
          scrolledPastHero || mobileOpen
            ? "border border-black/10 bg-white/96 text-[#14181B] shadow-[0_6px_24px_rgba(20,24,27,0.08)] backdrop-blur-md"
            : "border border-white/25 bg-white/70 text-[#14181B] backdrop-blur-md"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-2.5 sm:px-8 sm:py-3">
          {/* Left: Official Evergreen Manganese & Minerals SVG Logo */}
          <Link
            href="/"
            onClick={handleNavClick}
            className="flex shrink-0 items-center"
            aria-label="Evergreen Home"
          >
            <EvergreenHeaderLogo
              textColor="#14181B"
              accentColor="#39b54a"
              className="h-7 w-auto sm:h-9 lg:h-10"
            />
          </Link>

          {/* Center: Figma Navigation Links */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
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

          {/* Right: Solid Green CTA Button (sm+) & 40px Touch-Friendly Hamburger (mobile/tablet) */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/contact-us"
              prefetch={true}
              className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-[4px] bg-[#6AB806] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#5DA304] sm:inline-flex"
            >
              Contact Us
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-black/15 bg-white/80 text-[#14181B] active:scale-95 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer — Touch-Friendly 44px Targets */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="animate-step-enter max-h-[calc(100svh-80px)] overflow-y-auto border-t border-black/10 bg-white px-4 py-4 text-[#14181B] lg:hidden"
          >
            <div className="flex flex-col divide-y divide-black/6">
              {FIGMA_NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex min-h-[44px] items-center justify-between py-2.5 text-[15px] font-medium ${
                      isActive ? "font-semibold text-[#4E8500]" : "text-[#14181B]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#6AB806]" />
                    )}
                  </Link>
                );
              })}
            </div>
            <Link
              href="/contact-us"
              onClick={handleNavClick}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#6AB806] px-4 py-3 text-sm font-semibold text-white active:scale-[0.99]"
            >
              Contact Us
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
