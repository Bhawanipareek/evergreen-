"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ArrowRight, MessageCircle, Rocket, X } from "lucide-react";
import { FULL_CONTACT_INFO } from "@/data/sitePages";
import type { RobotMood } from "./EvergreenRobot3D";

const EvergreenRobot3D = dynamic(() => import("./EvergreenRobot3D"), {
  ssr: false,
});

const QUICK_HELP_LINKS = [
  { label: "Manganese Products", href: "/products" },
  { label: "About Evergreen Minerals", href: "/about" },
  { label: "Certifications (ISO · FAMI-QS)", href: "/certificates" },
  { label: "Media Gallery", href: "/gallery" },
  { label: "Blogs & Articles", href: "/blogs" },
  { label: "Request Bulk Quote", href: "/contact-us" },
];

const PREFETCH_ROUTES = [
  "/",
  "/products",
  "/about",
  "/projects",
  "/gallery",
  "/certificates",
  "/blogs",
  "/contact-us",
];

export default function EvergreenRobotBuddy() {
  const router = useRouter();

  // Desktop: top-left below navbar; Phone (<640px): cozy bottom-left corner so it never covers hero titles
  const [pos, setPos] = useState({ x: 14, y: 96 });
  const [isMobileView, setIsMobileView] = useState(false);
  const [mood, setMood] = useState<RobotMood>("idle");
  const [showHelp, setShowHelp] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [canvasKey, setCanvasKey] = useState(0);
  const [clickRipple, setClickRipple] = useState<{ x: number; y: number } | null>(null);

  const robotRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef(pos);
  posRef.current = pos;

  const lookTargetRef = useRef({ x: 0.25, y: 0.1 });
  const flightTiltRef = useRef(0);
  const flightRafRef = useRef<number>(0);

  const dragStateRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    origX: 14,
    origY: 96,
    moved: false,
  });

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (flightRafRef.current) {
      window.cancelAnimationFrame(flightRafRef.current);
      flightRafRef.current = 0;
    }
  };

  useEffect(() => {
    setMounted(true);

    // Place in cozy bottom-left corner on phones initially so hero text is 100% unobstructed
    if (window.innerWidth < 640) {
      setIsMobileView(true);
      setPos({ x: 8, y: Math.max(84, window.innerHeight - 98) });
    }

    // Pre-warm all main routes in the background so every click navigates INSTANTLY!
    const warmTimer = window.setTimeout(() => {
      PREFETCH_ROUTES.forEach((route) => {
        try {
          router.prefetch(route);
        } catch {
          // ignore
        }
      });
    }, 350);

    const clampToViewport = () => {
      const mobile = window.innerWidth < 640;
      setIsMobileView(mobile);
      const sizeW = mobile ? 76 : 126;
      const sizeH = mobile ? 84 : 136;
      setPos((p) => ({
        x: Math.max(4, Math.min(window.innerWidth - sizeW - 4, p.x)),
        y: Math.max(76, Math.min(window.innerHeight - sizeH - 12, p.y)),
      }));
    };
    window.addEventListener("resize", clampToViewport);
    return () => {
      window.clearTimeout(warmTimer);
      window.removeEventListener("resize", clampToViewport);
      clearTimers();
    };
  }, [router]);

  // Natural periodic blinking
  useEffect(() => {
    let timeoutId = 0;
    const scheduleBlink = () => {
      const nextDelay = 2400 + Math.random() * 3200;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 145);
      }, nextDelay);
    };
    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, []);

  // Zero-re-render cursor tracking for 3D head & eyes
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (mood === "flying" || mood === "tapping") return;
      const el = robotRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.38;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      lookTargetRef.current.x = Math.max(-1, Math.min(1, dx / Math.max(200, dist * 0.6)));
      lookTargetRef.current.y = Math.max(-1, Math.min(1, dy / Math.max(200, dist * 0.6)));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [mood]);

  const triggerCuteFallAndHelp = () => {
    clearTimers();
    setMood("falling");
    setShowHelp(false);

    const t1 = window.setTimeout(() => {
      setMood("happy");
      setShowHelp(true);
    }, 640);

    const t2 = window.setTimeout(() => {
      setMood((curr) => (curr === "happy" ? "idle" : curr));
    }, 3400);

    timersRef.current.push(t1, t2);
  };

  // Ignite jet boosters -> fly smoothly BELOW & LEFT of the header link -> reach RIGHT HAND UP to tap & navigate!
  const flyAndClickHeaderLink = (href: string) => {
    clearTimers();
    setShowHelp(false);
    setMood("flying");

    // Prefetch immediately at takeoff so navigation is instantaneous on tap!
    try {
      router.prefetch(href);
    } catch {
      // ignore
    }

    const mobile = window.innerWidth < 640;
    const robotW = mobile ? 76 : 126;

    const headerLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("header a[href]")
    );
    const matchingLink = headerLinks.find((a) => {
      const rect = a.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return false;
      const path = a.getAttribute("href") || "";
      return path === href || path.endsWith(href);
    });

    const fallbackBtn = document.querySelector<HTMLElement>(
      'header button[aria-label="Toggle Menu"], header a[href*="contact-us"]'
    );
    const targetEl = matchingLink || fallbackBtn;

    let targetCenterX = window.innerWidth * 0.5;
    let targetCenterY = 40;
    if (targetEl) {
      const r = targetEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        targetCenterX = r.left + r.width * 0.5;
        targetCenterY = r.top + r.height * 0.5;
      }
    }

    const startX = posRef.current.x;
    const startY = posRef.current.y;

    // Stop BELOW & slightly LEFT of the header link so robot's face stays below
    // and its raised RIGHT HAND reaches straight up onto the header link!
    const destX = Math.max(
      4,
      Math.min(window.innerWidth - robotW - 4, targetCenterX - robotW * 0.78)
    );
    const destY = Math.max(46, targetCenterY + 12);

    const ctrlX = (startX + destX) * 0.5;
    const ctrlY = Math.max(52, Math.min(startY, destY) - 48);

    const dxTotal = destX - startX;
    flightTiltRef.current = dxTotal >= 0 ? -0.32 : 0.32;
    lookTargetRef.current = { x: dxTotal >= 0 ? 0.6 : -0.6, y: -0.4 };

    const duration = 680;
    const startTime = performance.now();

    const stepFlight = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      const t =
        rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      const inv = 1 - t;
      const curX = inv * inv * startX + 2 * inv * t * ctrlX + t * t * destX;
      const curY = inv * inv * startY + 2 * inv * t * ctrlY + t * t * destY;

      setPos({ x: curX, y: curY });

      if (rawT < 1) {
        flightRafRef.current = window.requestAnimationFrame(stepFlight);
      } else {
        // Arrived below link -> reach right hand up to tap the header link!
        flightTiltRef.current = 0;
        setMood("tapping");

        // Trigger glowing click-ripple right as hand pokes the header link
        const tRipple = window.setTimeout(() => {
          setClickRipple({ x: targetCenterX, y: targetCenterY });
          router.push(href);
        }, 180);

        // Settle cleanly below navbar on desktop, or cozy bottom-left corner on phone
        const tSettle = window.setTimeout(() => {
          setClickRipple(null);
          setMood("happy");
          if (window.innerWidth < 640) {
            setPos({ x: 8, y: Math.max(84, window.innerHeight - 98) });
          } else {
            setPos((p) => ({ x: p.x, y: Math.max(96, p.y + 34) }));
          }
        }, 560);

        const tIdle = window.setTimeout(() => {
          setMood("idle");
        }, 1900);

        timersRef.current.push(tRipple, tSettle, tIdle);
      }
    };

    flightRafRef.current = window.requestAnimationFrame(stepFlight);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mood === "flying" || mood === "tapping") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: posRef.current.x,
      origY: posRef.current.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) > 6) {
      d.moved = true;
      setMood("dragging");
      setShowHelp(false);
    }

    if (d.moved) {
      const mobile = window.innerWidth < 640;
      const sizeW = mobile ? 76 : 126;
      const sizeH = mobile ? 84 : 136;
      const nextX = Math.max(4, Math.min(window.innerWidth - sizeW - 4, d.origX + dx));
      const nextY = Math.max(76, Math.min(window.innerHeight - sizeH - 12, d.origY + dy));
      setPos({ x: nextX, y: nextY });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (d.moved) {
      setMood("idle");
    } else {
      triggerCuteFallAndHelp();
    }
  };

  if (!mounted) return null;

  const openBubbleRight =
    typeof window !== "undefined" ? pos.x < window.innerWidth * 0.56 : true;
  const openBubbleDown =
    typeof window !== "undefined" ? pos.y < window.innerHeight * 0.55 : true;

  return (
    <>
      {/* Glowing Click Ripple right on the Header Link when Robot's Hand Taps it! */}
      {clickRipple && (
        <div
          style={{
            left: clickRipple.x,
            top: clickRipple.y,
          }}
          className="pointer-events-none fixed z-[65] -translate-x-1/2 -translate-y-1/2"
        >
          <span className="block h-9 w-9 animate-ping rounded-full border-2 border-[#84D00B] bg-[#84D00B]/35" />
        </div>
      )}

      <div
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        }}
        className={`pointer-events-none fixed top-0 left-0 select-none ${
          mood === "flying" || mood === "tapping" ? "z-[55]" : "z-40"
        }`}
      >
        <div className="relative">
          {/* Draggable & Clickable Real 3D Robot Container */}
          <div
            ref={robotRef}
            role="button"
            tabIndex={0}
            aria-label="Evergreen 3D Assistant Robot — drag anywhere or click for help"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                triggerCuteFallAndHelp();
              }
            }}
            style={{ touchAction: "none" }}
            className="pointer-events-auto relative h-[84px] w-[76px] cursor-grab active:cursor-grabbing sm:h-[136px] sm:w-[126px]"
          >
            {/* Soft ambient ground shadow OR glowing lime booster aura while flying */}
            <div
              className={`pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full transition-all duration-300 ${
                mood === "flying"
                  ? "h-8 w-14 bg-[#84D00B]/55 blur-[12px]"
                  : mood === "dragging"
                  ? "h-3 w-12 scale-75 bg-black/25 opacity-20 blur-[5px]"
                  : "h-3 w-14 bg-black/30 opacity-55 blur-[5px]"
              }`}
            />

            {/* Instant crisp fallback badge so robot is NEVER invisible while WebGL initializes */}
            {!webglReady && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 animate-pulse flex-col items-center justify-center rounded-full border-2 border-[#84D00B]/60 bg-[#14191F]/90 shadow-lg">
                  <div className="flex gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#84D00B]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#84D00B]" />
                  </div>
                </div>
              </div>
            )}

            <EvergreenRobot3D
              key={canvasKey}
              mood={mood}
              lookTargetRef={lookTargetRef}
              flightTiltRef={flightTiltRef}
              isBlinking={isBlinking}
              onReady={() => setWebglReady(true)}
              onContextLost={() => {
                setWebglReady(false);
                window.setTimeout(() => setCanvasKey((k) => k + 1), 250);
              }}
            />

            {mood === "falling" && (
              <span className="pointer-events-none animate-ping absolute top-1 right-2 text-sm">
                ✨
              </span>
            )}
          </div>

          {/* Cute Speech Bubble — Fixed viewport-clamped card on phones so it NEVER overflows 320px-430px screens! */}
          {showHelp && (
            <div
              className={`pointer-events-auto animate-step-enter z-50 rounded-[10px] border border-[#84D00B]/45 bg-[#14191F]/96 p-4 text-white shadow-2xl shadow-black/40 backdrop-blur-md ${
                isMobileView
                  ? "fixed right-3 bottom-24 left-3 mx-auto max-w-[340px]"
                  : `absolute w-[295px] ${
                      openBubbleRight ? "left-[130px]" : "right-[130px]"
                    } ${openBubbleDown ? "top-2" : "bottom-2"}`
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#84D00B]/15 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#84D00B] uppercase">
                    <Rocket className="h-3 w-3" />
                    <span>Evergreen 3D Buddy</span>
                  </span>
                  <p className="font-heading mt-1.5 text-sm font-semibold leading-snug text-white">
                    Oye! 😅 Main aap ki kya help kar sakta hoon?
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHelp(false)}
                  aria-label="Close help bubble"
                  className="rounded-[4px] p-1 text-white/55 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-3 space-y-1.5">
                {QUICK_HELP_LINKS.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => flyAndClickHeaderLink(item.href)}
                    className="flex w-full items-center justify-between rounded-[6px] border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-xs font-medium text-white/90 transition-colors hover:border-[#84D00B]/60 hover:bg-[#84D00B]/12 hover:text-[#84D00B]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                ))}

                <a
                  href={FULL_CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setShowHelp(false)}
                  className="mt-2 flex items-center justify-center gap-1.5 rounded-[6px] bg-[#84D00B] px-3 py-2 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#75B908]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
