"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { FULL_CONTACT_INFO } from "@/data/sitePages";

type RobotMood = "idle" | "dragging" | "falling" | "happy";

const QUICK_HELP_LINKS = [
  { label: "Manganese Products", href: "/products" },
  { label: "Request Bulk Quote", href: "/contact-us" },
  { label: "Certifications (ISO · FAMI-QS)", href: "/certificates" },
  { label: "About Evergreen Minerals", href: "/about" },
];

export default function EvergreenRobotBuddy() {
  // Default top-left position (below navbar so it never blocks the brand logo)
  const [pos, setPos] = useState({ x: 18, y: 92 });
  const [mood, setMood] = useState<RobotMood>("idle");
  const [showHelp, setShowHelp] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [mounted, setMounted] = useState(false);

  const robotRef = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const eyesGroupRef = useRef<SVGGElement | null>(null);

  const posRef = useRef(pos);
  posRef.current = pos;

  const cursorRef = useRef({ x: 300, y: 220 });
  const lookRef = useRef({ rx: 0, ry: 0, ex: 0, ey: 0 });
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    origX: 18,
    origY: 92,
    moved: false,
  });

  const fallTimersRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    const clampToViewport = () => {
      const size = window.innerWidth < 640 ? 78 : 94;
      setPos((p) => ({
        x: Math.max(8, Math.min(window.innerWidth - size - 8, p.x)),
        y: Math.max(76, Math.min(window.innerHeight - size - 16, p.y)),
      }));
    };
    clampToViewport();
    window.addEventListener("resize", clampToViewport);
    return () => window.removeEventListener("resize", clampToViewport);
  }, []);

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

  // Smooth cursor tracking for 3D head turn + glowing eye tracking
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      cursorRef.current.x = e.clientX;
      cursorRef.current.y = e.clientY;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      const el = robotRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.36;

        const dx = cursorRef.current.x - cx;
        const dy = cursorRef.current.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const normX = Math.max(-1, Math.min(1, dx / Math.max(220, dist * 0.65)));
        const normY = Math.max(-1, Math.min(1, dy / Math.max(220, dist * 0.65)));

        const targetRy = normX * 22; // head left/right turn (deg)
        const targetRx = -normY * 16; // head up/down tilt (deg)
        const targetEx = normX * 7.5; // eye shift X (svg px)
        const targetEy = normY * 5.2; // eye shift Y (svg px)

        const l = lookRef.current;
        l.ry += (targetRy - l.ry) * 0.14;
        l.rx += (targetRx - l.rx) * 0.14;
        l.ex += (targetEx - l.ex) * 0.18;
        l.ey += (targetEy - l.ey) * 0.18;

        if (headRef.current) {
          headRef.current.style.transform = `perspective(360px) rotateX(${l.rx.toFixed(
            2
          )}deg) rotateY(${l.ry.toFixed(2)}deg)`;
        }
        if (eyesGroupRef.current) {
          eyesGroupRef.current.setAttribute(
            "transform",
            `translate(${l.ex.toFixed(2)}, ${l.ey.toFixed(2)})`
          );
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Cleanup fall timers on unmount
  useEffect(() => {
    return () => {
      fallTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const triggerCuteFallAndHelp = () => {
    fallTimersRef.current.forEach((id) => window.clearTimeout(id));
    fallTimersRef.current = [];

    setMood("falling");
    setShowHelp(false);

    const t1 = window.setTimeout(() => {
      setMood("happy");
      setShowHelp(true);
    }, 640);

    const t2 = window.setTimeout(() => {
      setMood((curr) => (curr === "happy" ? "idle" : curr));
    }, 3400);

    fallTimersRef.current.push(t1, t2);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only primary mouse button or touch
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
      setIsDragging(true);
      setMood("dragging");
      setShowHelp(false);
    }

    if (d.moved) {
      const size = window.innerWidth < 640 ? 78 : 94;
      const nextX = Math.max(8, Math.min(window.innerWidth - size - 8, d.origX + dx));
      const nextY = Math.max(76, Math.min(window.innerHeight - size - 14, d.origY + dy));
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
      // ignore if capture already released
    }

    if (d.moved) {
      setIsDragging(false);
      setMood("idle");
    } else {
      triggerCuteFallAndHelp();
    }
  };

  if (!mounted) return null;

  // Smart speech bubble side so it never overflows left or right edge
  const openBubbleRight =
    typeof window !== "undefined" ? pos.x < window.innerWidth * 0.58 : true;
  const openBubbleDown =
    typeof window !== "undefined" ? pos.y < window.innerHeight * 0.62 : true;

  return (
    <div
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
      className="pointer-events-none fixed top-0 left-0 z-45 select-none"
    >
      <div className="relative">
        {/* Draggable & Clickable Cute Evergreen Robot */}
        <div
          ref={robotRef}
          role="button"
          tabIndex={0}
          aria-label="Evergreen Assistant Robot — drag anywhere or click for help"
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
          style={{
            touchAction: "none",
            transformOrigin: "50% 88%",
          }}
          className={`pointer-events-auto relative h-[82px] w-[78px] cursor-grab transition-transform duration-300 active:cursor-grabbing sm:h-[100px] sm:w-[94px] ${
            mood === "falling"
              ? "robot-fall-back"
              : mood === "dragging"
              ? "scale-105 -rotate-6"
              : "robot-float"
          }`}
        >
          {/* Soft floating shadow beneath feet */}
          <div
            className={`mx-auto mt-auto h-2.5 w-11 rounded-full bg-black/25 blur-[4px] transition-all duration-300 ${
              mood === "falling"
                ? "translate-y-[74px] scale-x-125 opacity-45 sm:translate-y-[90px]"
                : isDragging
                ? "translate-y-[76px] scale-75 opacity-20 sm:translate-y-[92px]"
                : "translate-y-[74px] sm:translate-y-[90px]"
            }`}
          />

          {/* Layered Body + Articulated 3D Head */}
          <div className="absolute inset-0">
            {/* Lower Body + Arms + Legs SVG */}
            <svg
              viewBox="0 0 120 132"
              className="h-full w-full overflow-visible drop-shadow-[0_10px_18px_rgba(14,20,16,0.28)]"
            >
              <defs>
                <radialGradient id="egBodyShell" cx="35%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="58%" stopColor="#E6ECE3" />
                  <stop offset="100%" stopColor="#B4C0B5" />
                </radialGradient>
                <linearGradient id="egDarkMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4B555F" />
                  <stop offset="50%" stopColor="#232930" />
                  <stop offset="100%" stopColor="#101418" />
                </linearGradient>
                <radialGradient id="egLimeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D6FF7A" />
                  <stop offset="55%" stopColor="#84D00B" />
                  <stop offset="100%" stopColor="#4E8500" />
                </radialGradient>
              </defs>

              {/* Left & Right Stubby Legs */}
              <g>
                <rect x="36" y="96" width="18" height="22" rx="9" fill="url(#egBodyShell)" />
                <ellipse cx="45" cy="117" rx="10" ry="5" fill="url(#egDarkMetal)" />
                <rect x="66" y="96" width="18" height="22" rx="9" fill="url(#egBodyShell)" />
                <ellipse cx="75" cy="117" rx="10" ry="5" fill="url(#egDarkMetal)" />
              </g>

              {/* Left Arm (flails up during fall or drag!) */}
              <g
                className="transition-transform duration-300"
                style={{
                  transformOrigin: "30px 72px",
                  transform:
                    mood === "falling"
                      ? "rotate(68deg)"
                      : mood === "happy"
                      ? "rotate(42deg)"
                      : mood === "dragging"
                      ? "rotate(26deg)"
                      : "rotate(0deg)",
                }}
              >
                <circle cx="30" cy="72" r="6" fill="url(#egDarkMetal)" />
                <rect
                  x="16"
                  y="71"
                  width="14"
                  height="26"
                  rx="7"
                  transform="rotate(14 23 84)"
                  fill="url(#egBodyShell)"
                />
                <circle cx="19" cy="97" r="4.5" fill="url(#egDarkMetal)" />
              </g>

              {/* Right Arm */}
              <g
                className="transition-transform duration-300"
                style={{
                  transformOrigin: "90px 72px",
                  transform:
                    mood === "falling"
                      ? "rotate(-68deg)"
                      : mood === "happy"
                      ? "rotate(-42deg)"
                      : mood === "dragging"
                      ? "rotate(-26deg)"
                      : "rotate(0deg)",
                }}
              >
                <circle cx="90" cy="72" r="6" fill="url(#egDarkMetal)" />
                <rect
                  x="90"
                  y="71"
                  width="14"
                  height="26"
                  rx="7"
                  transform="rotate(-14 97 84)"
                  fill="url(#egBodyShell)"
                />
                <circle cx="101" cy="97" r="4.5" fill="url(#egDarkMetal)" />
              </g>

              {/* Chubby Torso */}
              <ellipse cx="60" cy="84" rx="28" ry="24" fill="url(#egBodyShell)" />
              {/* Collar & Chest Plate */}
              <path
                d="M44 63 Q60 71 76 63 L72 79 Q60 85 48 79 Z"
                fill="#D5DDD4"
                stroke="#8D9990"
                strokeWidth="1.2"
              />
              {/* Glowing Evergreen Lime Chest Core LED */}
              <circle
                cx="60"
                cy="73"
                r="5.2"
                fill="url(#egLimeGlow)"
                className="animate-pulse"
              />
              <circle cx="58.6" cy="71.6" r="1.6" fill="#FFFFFF" opacity="0.9" />
            </svg>

            {/* 3D Cursor-Tracking Head */}
            <div
              ref={headRef}
              style={{
                transformStyle: "preserve-3d",
                willChange: "transform",
              }}
              className="absolute -top-[4%] left-0 h-[62%] w-full"
            >
              <svg viewBox="0 0 120 82" className="h-full w-full overflow-visible">
                <defs>
                  <radialGradient id="egHeadShell" cx="34%" cy="24%" r="74%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="56%" stopColor="#E9EFE7" />
                    <stop offset="100%" stopColor="#B6C3B7" />
                  </radialGradient>
                  <linearGradient id="egHornGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#65707B" />
                    <stop offset="45%" stopColor="#262D34" />
                    <stop offset="100%" stopColor="#0E1216" />
                  </linearGradient>
                  <linearGradient id="egVisorGrad" x1="15%" y1="0%" x2="85%" y2="100%">
                    <stop offset="0%" stopColor="#1B282E" />
                    <stop offset="55%" stopColor="#0A1115" />
                    <stop offset="100%" stopColor="#060A0D" />
                  </linearGradient>
                  <filter id="egEyeGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Cute Little Dark Metallic Horns (matching reference image!) */}
                <path
                  d="M32 22 C24 14 25 4 30 1 C29 8 34 14 40 16 Z"
                  fill="url(#egHornGrad)"
                />
                <path
                  d="M88 22 C96 14 95 4 90 1 C91 8 86 14 80 16 Z"
                  fill="url(#egHornGrad)"
                />

                {/* Side Ear Pods */}
                <ellipse cx="16" cy="46" rx="5.5" ry="11" fill="url(#egHornGrad)" />
                <ellipse cx="104" cy="46" rx="5.5" ry="11" fill="url(#egHornGrad)" />

                {/* Main Rounded Head */}
                <rect x="17" y="12" width="86" height="64" rx="32" fill="url(#egHeadShell)" />
                {/* Specular Gloss Highlight on Forehead */}
                <ellipse
                  cx="48"
                  cy="21"
                  rx="20"
                  ry="5.5"
                  fill="#FFFFFF"
                  opacity="0.72"
                />

                {/* Glossy Dark Visor */}
                <rect
                  x="24"
                  y="24"
                  width="72"
                  height="42"
                  rx="21"
                  fill="url(#egVisorGrad)"
                  stroke="#364149"
                  strokeWidth="1.6"
                />
                {/* Glass Reflection Arc */}
                <path
                  d="M34 30 Q60 24 86 30 Q74 36 60 35 Q46 36 34 30 Z"
                  fill="#FFFFFF"
                  opacity="0.14"
                />

                {/* Cursor-Tracking Eyes Group */}
                <g ref={eyesGroupRef}>
                  {mood === "falling" ? (
                    /* Cute dizzy / surprised > < eyes when falling backwards! */
                    <g filter="url(#egEyeGlow)" stroke="#9CF018" strokeWidth="3.2" strokeLinecap="round" fill="none">
                      <path d="M39 39 L48 45 L39 51" />
                      <path d="M81 39 L72 45 L81 51" />
                      {/* Cute tiny blush cheeks */}
                      <ellipse cx="36" cy="54" rx="4" ry="2" fill="#FF7B9C" stroke="none" opacity="0.7" />
                      <ellipse cx="84" cy="54" rx="4" ry="2" fill="#FF7B9C" stroke="none" opacity="0.7" />
                    </g>
                  ) : mood === "happy" ? (
                    /* Happy curved ^ ^ smiling eyes after bouncing back up! */
                    <g filter="url(#egEyeGlow)" stroke="#9CF018" strokeWidth="3.4" strokeLinecap="round" fill="none">
                      <path d="M37 48 Q45 38 53 48" />
                      <path d="M67 48 Q75 38 83 48" />
                      <ellipse cx="36" cy="54" rx="4" ry="2" fill="#FF7B9C" stroke="none" opacity="0.65" />
                      <ellipse cx="84" cy="54" rx="4" ry="2" fill="#FF7B9C" stroke="none" opacity="0.65" />
                    </g>
                  ) : isBlinking ? (
                    /* Quick natural blink */
                    <g filter="url(#egEyeGlow)" stroke="#84D00B" strokeWidth="3" strokeLinecap="round">
                      <line x1="38" y1="45" x2="52" y2="45" />
                      <line x1="68" y1="45" x2="82" y2="45" />
                    </g>
                  ) : (
                    /* Signature Glowing Round Eyes (Evergreen Lime Ring + Glossy Pupil) */
                    <g filter="url(#egEyeGlow)">
                      {/* Left Eye */}
                      <circle
                        cx="45"
                        cy="45"
                        r={mood === "dragging" ? 9.5 : 8.4}
                        fill="#142908"
                        stroke="#9CF018"
                        strokeWidth="2.8"
                      />
                      <circle cx="43" cy="42.5" r="2.6" fill="#E8FFB8" />
                      <circle cx="48" cy="48" r="1.2" fill="#84D00B" opacity="0.85" />

                      {/* Right Eye */}
                      <circle
                        cx="75"
                        cy="45"
                        r={mood === "dragging" ? 9.5 : 8.4}
                        fill="#142908"
                        stroke="#9CF018"
                        strokeWidth="2.8"
                      />
                      <circle cx="73" cy="42.5" r="2.6" fill="#E8FFB8" />
                      <circle cx="78" cy="48" r="1.2" fill="#84D00B" opacity="0.85" />
                    </g>
                  )}
                </g>

                {/* Cute tiny LED chin dots */}
                <circle cx="57" cy="61" r="1.1" fill="#84D00B" opacity="0.75" />
                <circle cx="63" cy="61" r="1.1" fill="#84D00B" opacity="0.75" />
              </svg>
            </div>
          </div>

          {/* Cute little sparkle badge during fall reaction */}
          {mood === "falling" && (
            <span className="animate-ping absolute -top-2 -right-1 text-xs">✨</span>
          )}
        </div>

        {/* Cute Speech Bubble ("Main aap ki kya help kar sakta hoon?") */}
        {showHelp && (
          <div
            className={`pointer-events-auto animate-step-enter absolute z-50 w-[265px] rounded-[10px] border border-[#84D00B]/45 bg-[#14191F]/96 p-4 text-white shadow-2xl shadow-black/40 backdrop-blur-md sm:w-[290px] ${
              openBubbleRight ? "left-[86px] sm:left-[104px]" : "right-[86px] sm:right-[104px]"
            } ${openBubbleDown ? "top-1" : "bottom-1"}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-[4px] bg-[#84D00B]/15 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#84D00B] uppercase">
                  Evergreen Buddy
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
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setShowHelp(false)}
                  className="flex items-center justify-between rounded-[6px] border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/90 transition-colors hover:border-[#84D00B]/60 hover:bg-[#84D00B]/12 hover:text-[#84D00B]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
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
  );
}
