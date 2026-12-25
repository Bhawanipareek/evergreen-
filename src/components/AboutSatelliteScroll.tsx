"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft, MapPin } from "lucide-react";
import { assetPath } from "@/lib/assetPath";
import { COMPANY_METRICS } from "@/data/evergreen";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 160;
const frameUrl = (index: number) =>
  assetPath(`/frames/satellite/sat_${String(index + 1).padStart(4, "0")}.webp`);

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function bandOpacity(p: number, fadeInStart: number, fadeInEnd: number, fadeOutStart: number, fadeOutEnd: number) {
  if (p <= fadeInStart || p >= fadeOutEnd) return 0;
  if (p < fadeInEnd) return clamp01((p - fadeInStart) / (fadeInEnd - fadeInStart));
  if (p > fadeOutStart) return clamp01(1 - (p - fadeOutStart) / (fadeOutEnd - fadeOutStart));
  return 1;
}

export default function AboutSatelliteScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  const [uiProgress, setUiProgress] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  // Progressive frame loader: anchors first for instant scrubbing, then remaining frames
  useEffect(() => {
    let cancelled = false;

    const loadFrame = (idx: number) => {
      if (cancelled || imagesRef.current[idx]) return;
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

    // Pass 1: Frame 0 + evenly spaced anchor frames (stride 8)
    loadFrame(0);
    for (let i = 8; i < TOTAL_FRAMES; i += 8) {
      loadFrame(i);
    }
    loadFrame(TOTAL_FRAMES - 1);

    // Pass 2: Fill remaining frames in small batches so main thread stays silky
    let cursor = 1;
    const fillTimer = window.setInterval(() => {
      if (cancelled) {
        window.clearInterval(fillTimer);
        return;
      }
      let loadedThisTick = 0;
      while (cursor < TOTAL_FRAMES && loadedThisTick < 10) {
        if (!imagesRef.current[cursor]) {
          loadFrame(cursor);
          loadedThisTick++;
        }
        cursor++;
      }
      if (cursor >= TOTAL_FRAMES) {
        window.clearInterval(fillTimer);
      }
    }, 60);

    return () => {
      cancelled = true;
      window.clearInterval(fillTimer);
    };
  }, []);

  // ScrollTrigger + damped requestAnimationFrame canvas renderer
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const canvas = canvasRef.current;
    if (!sectionEl || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const drawCover = (img: HTMLImageElement) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const ch = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const iw = img.naturalWidth || 1440;
      const ih = img.naturalHeight || 810;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const findNearestLoaded = (idx: number): HTMLImageElement | null => {
      const imgs = imagesRef.current;
      if (imgs[idx]) return imgs[idx];
      for (let offset = 1; offset < 24; offset++) {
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
    let lastUiSync = 0;

    const tick = (now: number) => {
      const target = targetProgressRef.current;
      const prev = smoothProgressRef.current;
      const next = prev + (target - prev) * 0.14;
      smoothProgressRef.current = Math.abs(target - next) < 0.0004 ? target : next;

      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(smoothProgressRef.current * (TOTAL_FRAMES - 1)))
      );

      if (frameIdx !== lastDrawnFrameRef.current) {
        const img = findNearestLoaded(frameIdx);
        if (img) {
          drawCover(img);
          lastDrawnFrameRef.current = frameIdx;
        }
      }

      if (now - lastUiSync > 32) {
        setUiProgress(smoothProgressRef.current);
        lastUiSync = now;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      st.kill();
    };
  }, []);

  const stage1Opacity = bandOpacity(uiProgress, -0.1, 0.0, 0.24, 0.34);
  const stage2Opacity = bandOpacity(uiProgress, 0.3, 0.4, 0.62, 0.72);
  const stage3Opacity = bandOpacity(uiProgress, 0.68, 0.78, 1.1, 1.2);

  return (
    <section
      ref={sectionRef}
      aria-label="Evergreen Minerals Satellite Zoom Journey"
      className="relative h-[340vh] bg-[#101316] sm:h-[430vh]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Instant Poster Fallback before Frame 0 draws */}
        <img
          src={assetPath("/frames/satellite/poster.jpg")}
          alt="Evergreen Minerals Satellite View"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            firstFrameReady ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* High-FPS Damped Scroll Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />

        {/* Cinematic Vignette & Contrast Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/62 via-black/22 to-black/72" />

        {/* Top-Left Back Link (below Navbar) */}
        <div className="absolute top-24 left-0 right-0 z-20 mx-auto max-w-[1220px] px-5 sm:top-28 sm:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md transition-colors hover:border-[#84D00B] hover:text-[#84D00B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* STAGE 1 (0% – 30%): Opening About Us Headline */}
        <div
          style={{
            opacity: stage1Opacity,
            transform: `translate3d(0, ${(1 - stage1Opacity) * 18}px, 0)`,
            pointerEvents: stage1Opacity > 0.1 ? "auto" : "none",
          }}
          className="absolute inset-0 z-10 flex flex-col justify-end pb-20 sm:pb-24"
        >
          <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-10">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#84D00B] uppercase sm:text-[11px]">
              ABOUT US · EMPIRE GROUP SINCE 1992
            </p>
            <h1 className="font-heading mt-2.5 max-w-3xl text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Journey of Excellence —{" "}
              <span className="text-[#84D00B]">From Space To Nagpur.</span>
            </h1>
            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Humble beginnings, open-minded learning, and growth! Scroll down to zoom
              into Central India&apos;s premier manganese manufacturing hub.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#84D00B]" />
              <span>Scroll to descend to our plants</span>
            </div>
          </div>
        </div>

        {/* STAGE 2 (34% – 68%): Zooming into Central India & Nagpur */}
        <div
          style={{
            opacity: stage2Opacity,
            transform: `translate3d(0, ${(1 - stage2Opacity) * 20}px, 0)`,
            pointerEvents: stage2Opacity > 0.1 ? "auto" : "none",
          }}
          className="absolute inset-0 z-10 flex flex-col justify-center"
        >
          <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-10">
            <div className="max-w-xl rounded-[8px] border border-white/15 bg-black/48 p-6 backdrop-blur-md sm:p-8">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-[#84D00B] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                <span>NAGPUR, MAHARASHTRA · CENTRAL INDIA</span>
              </div>
              <h2 className="font-heading mt-2.5 text-2xl font-semibold leading-snug text-white sm:text-4xl">
                Strategically Positioned In India&apos;s Manganese Corridor.
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-white/80 sm:text-sm">
                Operating across Parseoni and Butibori industrial corridors with Central
                India&apos;s largest 50MT rotary kiln and 2,200 MT/month processing
                capacity.
              </p>
            </div>
          </div>
        </div>

        {/* STAGE 3 (72% – 100%): Arriving at Evergreen Minerals Plants + Metrics */}
        <div
          style={{
            opacity: stage3Opacity,
            transform: `translate3d(0, ${(1 - stage3Opacity) * 20}px, 0)`,
            pointerEvents: stage3Opacity > 0.1 ? "auto" : "none",
          }}
          className="absolute inset-0 z-10 flex flex-col justify-end pb-20 sm:pb-24"
        >
          <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-10">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#84D00B] uppercase sm:text-[11px]">
              EVERGREEN MANGANESE &amp; MINERALS INDUSTRIES PVT. LTD.
            </p>
            <h2 className="font-heading mt-2 max-w-2xl text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Three Decades Of Industrial Scale, Quality &amp; Sustainability.
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {COMPANY_METRICS.map((m) => (
                <div
                  key={m.value}
                  className="rounded-[6px] border border-white/15 bg-black/50 p-4 backdrop-blur-md"
                >
                  <span className="font-heading block text-2xl font-semibold text-[#84D00B] sm:text-3xl">
                    {m.value}
                  </span>
                  <span className="mt-1 block text-[11px] leading-snug text-white/78 sm:text-xs">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Progress HUD */}
        <div className="pointer-events-none absolute right-0 bottom-5 left-0 z-20 mx-auto max-w-[1220px] px-5 sm:bottom-7 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-white/75 uppercase">
              SATELLITE DESCENT · {Math.round(uiProgress * 100)}%
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
              <div
                style={{ width: `${Math.max(2, uiProgress * 100)}%` }}
                className="h-full rounded-full bg-[#84D00B] transition-[width] duration-75"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
