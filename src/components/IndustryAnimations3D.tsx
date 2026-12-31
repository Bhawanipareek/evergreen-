"use client";

import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/assetPath";

const VIDEO_BY_ID: Record<string, string> = {
  battery: assetPath("/videos/app_battery.mp4"),
  "glass-ceramics": assetPath("/videos/app_glass.mp4"),
  "optimizing-health": assetPath("/videos/app_health.mp4"),
  agriculture: assetPath("/videos/app_agriculture.mp4"),
  "animal-nutrition": assetPath("/videos/app_animal_nutrition.mp4"),
  "water-treatment": assetPath("/videos/app_water.mp4"),
  "steel-ferroalloys": assetPath("/videos/app_steel.mp4"),
};

interface IndustryAnimationProps {
  id: string;
  title: string;
  accentFrom: string;
  accentTo: string;
  fallbackImage: string;
  videoSrc?: string;
}

export default function IndustryAnimation3D({
  id,
  title,
  accentFrom,
  accentTo,
  fallbackImage,
  videoSrc,
}: IndustryAnimationProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const resolvedVideo = videoSrc || VIDEO_BY_ID[id] || VIDEO_BY_ID.battery;

  useEffect(() => {
    setVideoReady(false);
  }, [resolvedVideo]);

  // Play automatically when in viewport; pause offscreen for 0% wasted CPU/battery
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        setInView(visible);
      },
      { rootMargin: "240px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView) {
      const p = v.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          // Muted autoplay fallback is poster image
        });
      }
    } else {
      v.pause();
    }
  }, [inView, resolvedVideo]);

  return (
    <div
      ref={wrapRef}
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 50% 42%, ${accentTo} 0%, ${accentFrom} 75%, #0f1215 100%)`,
      }}
    >
      {/* Instant photorealistic poster underneath so card is NEVER blank during video buffer */}
      <img
        src={fallbackImage}
        alt={title}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Seamless Looping Commercial MP4 Video (no controls, muted autoplay, mobile-friendly) */}
      <video
        ref={videoRef}
        key={resolvedVideo}
        src={resolvedVideo}
        poster={fallbackImage}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setVideoReady(true)}
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Subtle studio edge shadow vignette for rich contrast */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_36px_rgba(0,0,0,0.32)]" />
    </div>
  );
}
