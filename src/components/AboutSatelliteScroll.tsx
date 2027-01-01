"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assetPath } from "@/lib/assetPath";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 96;
const ANCHOR_STRIDE = 12;
const WINDOW_BACK = 10;
const WINDOW_AHEAD = 18;

const frameUrl = (index: number) =>
  assetPath(`/frames/satellite/sat_${String(index + 1).padStart(4, "0")}.webp`);

export default function AboutSatelliteScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const requestedRef = useRef<Uint8Array>(new Uint8Array(TOTAL_FRAMES));
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  const [activated, setActivated] = useState(false);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const duskVeilRef = useRef<HTMLDivElement | null>(null);

  // Lazy-activate frame loading only when user scrolls within 900px of this section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActivated(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Load frame helper + initial sparse anchors once activated
  useEffect(() => {
    if (!activated) return;
    let cancelled = false;

    const requestFrame = (idx: number) => {
      if (cancelled || idx < 0 || idx >= TOTAL_FRAMES || requestedRef.current[idx]) {
        return;
      }
      requestedRef.current[idx] = 1;
      const img = new Image();
      img.decoding = "async";
      img.src = frameUrl(idx);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[idx] = img;
        if (idx === 0) {
          setFirstFrameReady(true);
          lastDrawnFrameRef.current = -1;
        }
      };
    };

    // Load frame 0 + sparse anchors first (only ~9 small requests!)
    requestFrame(0);
    for (let i = ANCHOR_STRIDE; i < TOTAL_FRAMES; i += ANCHOR_STRIDE) {
      requestFrame(i);
    }
    requestFrame(TOTAL_FRAMES - 1);

    return () => {
      cancelled = true;
    };
  }, [activated]);

  // ScrollTrigger + damped requestAnimationFrame canvas renderer with sliding window loader
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const canvas = canvasRef.current;
    if (!sectionEl || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let cancelled = false;

    const requestFrame = (idx: number) => {
      if (cancelled || idx < 0 || idx >= TOTAL_FRAMES || requestedRef.current[idx]) {
        return;
      }
      requestedRef.current[idx] = 1;
      const img = new Image();
      img.decoding = "async";
      img.src = frameUrl(idx);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[idx] = img;
        if (idx === 0) {
          setFirstFrameReady(true);
          lastDrawnFrameRef.current = -1;
        }
      };
    };

    const drawCover = (img: HTMLImageElement) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const ch = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const iw = img.naturalWidth || 1080;
      const ih = img.naturalHeight || 608;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const findNearestLoaded = (idx: number): HTMLImageElement | null => {
      const imgs = imagesRef.current;
      if (imgs[idx]) return imgs[idx];
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (idx - offset >= 0 && imgs[idx - offset]) return imgs[idx - offset];
        if (idx + offset < TOTAL_FRAMES && imgs[idx + offset]) return imgs[idx + offset];
      }
      return imgs[0];
    };

    const st = ScrollTrigger.create({
      trigger: sectionEl,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        targetProgressRef.current = self.progress;
      },
    });

    const onResize = () => {
      lastDrawnFrameRef.current = -1;
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;

    const tick = () => {
      const target = targetProgressRef.current;
      const prev = smoothProgressRef.current;
      const next = prev + (target - prev) * 0.12;
      smoothProgressRef.current = Math.abs(target - next) < 0.0004 ? target : next;

      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(smoothProgressRef.current * (TOTAL_FRAMES - 1)))
      );

      if (activated) {
        // Preload only a compact sliding window around current frame
        for (
          let i = Math.max(0, frameIdx - WINDOW_BACK);
          i <= Math.min(TOTAL_FRAMES - 1, frameIdx + WINDOW_AHEAD);
          i++
        ) {
          requestFrame(i);
        }
      }

      if (frameIdx !== lastDrawnFrameRef.current) {
        const img = findNearestLoaded(frameIdx);
        if (img) {
          drawCover(img);
          lastDrawnFrameRef.current = frameIdx;
        }
      }

      // Smooth day-to-night dusk veil as scroll approaches the dark sections below
      if (duskVeilRef.current) {
        const p = smoothProgressRef.current;
        const nightPhase = Math.max(0, Math.min(1, (p - 0.52) / 0.48));
        const eased = nightPhase * nightPhase * (3 - 2 * nightPhase);
        duskVeilRef.current.style.opacity = String(eased * 0.72);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      st.kill();
    };
  }, [activated]);

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      className="relative h-[210vh] bg-[#14181B] sm:h-[320vh]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <img
          src={assetPath("/frames/satellite/poster.jpg")}
          alt=""
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            firstFrameReady ? "opacity-0" : "opacity-100"
          }`}
        />

        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Dynamic Day -> Dusk -> Midnight atmospheric veil (driven smoothly by scroll) */}
        <div
          ref={duskVeilRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0E11]/75 via-[#090D12]/80 to-[#0B0E11]"
        />

        {/* Seamless Day top blend (#FDFCFB) -> Midnight bottom blend (#0B0E11) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FDFCFB] via-[#FDFCFB]/45 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0E11] via-[#0B0E11]/75 to-transparent" />
      </div>
    </section>
  );
}
