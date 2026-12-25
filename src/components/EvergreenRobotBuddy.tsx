"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { FULL_CONTACT_INFO } from "@/data/sitePages";
import type { RobotMood } from "./EvergreenRobot3D";

const EvergreenRobot3D = dynamic(() => import("./EvergreenRobot3D"), {
  ssr: false,
});

const QUICK_HELP_LINKS = [
  { label: "Manganese Products", href: "/products" },
  { label: "Request Bulk Quote", href: "/contact-us" },
  { label: "Certifications (ISO · FAMI-QS)", href: "/certificates" },
  { label: "About Evergreen Minerals", href: "/about" },
];

export default function EvergreenRobotBuddy() {
  // Default top-left position (below navbar so it never blocks the brand logo)
  const [pos, setPos] = useState({ x: 14, y: 86 });
  const [mood, setMood] = useState<RobotMood>("idle");
  const [showHelp, setShowHelp] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [mounted, setMounted] = useState(false);

  const robotRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef(pos);
  posRef.current = pos;

  // Normalized -1..1 target passed directly to Three.js useFrame (0 React re-renders on mousemove!)
  const lookTargetRef = useRef({ x: 0.25, y: 0.1 });

  const dragStateRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    origX: 14,
    origY: 86,
    moved: false,
  });

  const fallTimersRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    const clampToViewport = () => {
      const size = window.innerWidth < 640 ? 104 : 126;
      setPos((p) => ({
        x: Math.max(4, Math.min(window.innerWidth - size - 4, p.x)),
        y: Math.max(72, Math.min(window.innerHeight - size - 10, p.y)),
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

  // Zero-re-render cursor tracking feeding lookTargetRef for real 3D head & eyes
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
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
  }, []);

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
    }, 650);

    const t2 = window.setTimeout(() => {
      setMood((curr) => (curr === "happy" ? "idle" : curr));
    }, 3400);

    fallTimersRef.current.push(t1, t2);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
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
      const size = window.innerWidth < 640 ? 104 : 126;
      const nextX = Math.max(4, Math.min(window.innerWidth - size - 4, d.origX + dx));
      const nextY = Math.max(72, Math.min(window.innerHeight - size - 10, d.origY + dy));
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
      setMood("idle");
    } else {
      triggerCuteFallAndHelp();
    }
  };

  if (!mounted) return null;

  const openBubbleRight =
    typeof window !== "undefined" ? pos.x < window.innerWidth * 0.56 : true;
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
          className="pointer-events-auto relative h-[112px] w-[104px] cursor-grab active:cursor-grabbing sm:h-[136px] sm:w-[126px]"
        >
          {/* Soft ambient ground shadow */}
          <div
            className={`pointer-events-none absolute bottom-2 left-1/2 h-3 w-14 -translate-x-1/2 rounded-full bg-black/30 blur-[5px] transition-all duration-300 ${
              mood === "dragging" ? "scale-75 opacity-20" : "opacity-55"
            }`}
          />

          <EvergreenRobot3D
            mood={mood}
            lookTargetRef={lookTargetRef}
            isBlinking={isBlinking}
          />

          {mood === "falling" && (
            <span className="pointer-events-none animate-ping absolute top-1 right-2 text-sm">
              ✨
            </span>
          )}
        </div>

        {/* Cute Speech Bubble ("Main aap ki kya help kar sakta hoon?") */}
        {showHelp && (
          <div
            className={`pointer-events-auto animate-step-enter absolute z-50 w-[265px] rounded-[10px] border border-[#84D00B]/45 bg-[#14191F]/96 p-4 text-white shadow-2xl shadow-black/40 backdrop-blur-md sm:w-[290px] ${
              openBubbleRight ? "left-[106px] sm:left-[130px]" : "right-[106px] sm:right-[130px]"
            } ${openBubbleDown ? "top-2" : "bottom-2"}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-[4px] bg-[#84D00B]/15 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#84D00B] uppercase">
                  Evergreen 3D Buddy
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
