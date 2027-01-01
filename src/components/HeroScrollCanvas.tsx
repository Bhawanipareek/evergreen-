"use client";

import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import {
  FRAME_BG_COLORS,
  STUDIO_DISSOLVE_START_FRAME,
  STUDIO_FULL_WHITE_FRAME,
  TOTAL_SCROLL_FRAMES,
} from "@/data/frameMeta";
import { scrollToAnimationProducts } from "@/components/Navbar";
import { assetPath } from "@/lib/assetPath";

gsap.registerPlugin(ScrollTrigger);

const ANCHOR_STRIDE = 24;
const ACTIVE_WINDOW_BACK = 16;
const ACTIVE_WINDOW_AHEAD = 26;
const EVICT_DISTANCE = 48;

// Exact pixel crop of plate_*.webp inside 1920x1080 frame_0719.webp for 1:1 grain-identical landing
const DISH_SRC_W = 1920;
const DISH_SRC_H = 1080;
const DISH_CROP_LEFT = 320;
const DISH_CROP_TOP = 265;
const DISH_CROP_W = 1280;
const DISH_CROP_H = 620;

const frameSrc = (i: number) => assetPath(`/frames/frame_${String(i).padStart(4, "0")}.webp`);

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const SCROLL_KEYPOINTS: readonly [number, number][] = [
  [0.0, 0],
  [0.11, 68],
  [0.24, 174],
  [0.42, 307],
  [0.48, 346],
  [0.6, 445],
  [0.73, 556],
  [0.845, 719],
  [1.0, 719],
];

function mapProgressToFrame(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < SCROLL_KEYPOINTS.length - 1; i++) {
    const [p0, f0] = SCROLL_KEYPOINTS[i];
    const [p1, f1] = SCROLL_KEYPOINTS[i + 1];
    if (p <= p1) {
      const span = p1 - p0;
      const t = span > 0 ? (p - p0) / span : 0;
      return f0 + t * (f1 - f0);
    }
  }
  return TOTAL_SCROLL_FRAMES - 1;
}

interface JourneyStep {
  id: string;
  step: string;
  heading: string;
  startFrame: number;
}

const JOURNEY_STEPS: readonly JourneyStep[] = [
  {
    id: "step-01",
    step: "STEP 01",
    heading: "Open-Cast Manganese Extraction",
    startFrame: 0,
  },
  {
    id: "step-02",
    step: "STEP 02",
    heading: "Hydraulic Excavation & Haulage",
    startFrame: 174,
  },
  {
    id: "step-03",
    step: "STEP 03",
    heading: "Raw Pyrolusite Ore Grading",
    startFrame: 326,
  },
  {
    id: "step-04",
    step: "STEP 04",
    heading: "Controlled Crushing & Fine Milling",
    startFrame: 446,
  },
];

interface CarouselShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  enquiryName: string;
  plateSrc: string;
}

/**
 * Preserves 100% of the authentic Blender Cycles powder texture from frame_0719.webp:
 *   Left edge plate  (-1) = Deep Jet-Black powder (plate_black.webp)
 *   Center hero plate (0) = Exact frame_0719 Slate-Charcoal powder (plate_slate.webp, 0 texture change!)
 *   Right edge plate (+1) = Crystalline White powder (plate_white.webp)
 */
const SHOWCASE_ITEMS: readonly CarouselShowcaseItem[] = [
  {
    id: "manganese-range",
    title: "Manganese product range",
    subtitle:
      "Industrial manganese-based materials supplied for customer-specific requirements.",
    enquiryName: "Manganese Product Range",
    plateSrc: assetPath("/frames/plates/plate_slate.webp?v=orig"),
  },
  {
    id: "crystalline-grade",
    title: "High-Purity Crystalline Grade",
    subtitle:
      "Refined water-soluble manganese formulations tailored for specialty chemical & agricultural applications.",
    enquiryName: "Manganese Sulphate (MnSO₄) Grade",
    plateSrc: assetPath("/frames/plates/plate_white.webp?v=orig"),
  },
  {
    id: "roasted-oxide",
    title: "Roasted Manganese Oxide Range",
    subtitle:
      "Rotary-kiln processed mineral powders manufactured to controlled mesh and assay tolerances.",
    enquiryName: "Manganese Oxide (MnO) Powder",
    plateSrc: assetPath("/frames/plates/plate_umber.webp?v=orig"),
  },
  {
    id: "monohydrate-grade",
    title: "Specialty Micronutrient Grade",
    subtitle:
      "Contamination-controlled crystalline powders supplied for feed, foliar, and industrial formulations.",
    enquiryName: "Manganese Sulphate Monohydrate",
    plateSrc: assetPath("/frames/plates/plate_rose.webp?v=orig"),
  },
  {
    id: "high-assay-dioxide",
    title: "High-Assay Micronized Dioxide",
    subtitle:
      "Deep-milled manganese dioxide materials graded for battery, ceramic, and filtration performance.",
    enquiryName: "Manganese Di-oxide (MnO₂) Powder",
    plateSrc: assetPath("/frames/plates/plate_black.webp?v=orig"),
  },
];

function getCircularRelativeOffset(idx: number, activeIdx: number, total: number): number {
  let rel = idx - activeIdx;
  const half = Math.floor(total / 2);
  if (rel > half) rel -= total;
  if (rel < -half) rel += total;
  return rel;
}

function buildSubdivisionOrder(total: number): number[] {
  const seen = new Uint8Array(total);
  const order: number[] = [];
  const push = (idx: number) => {
    if (idx >= 0 && idx < total && !seen[idx]) {
      seen[idx] = 1;
      order.push(idx);
    }
  };
  push(0);
  push(total - 1);
  for (const stride of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < total; i += stride) {
      push(i);
    }
  }
  return order;
}

type DrawableSource = ImageBitmap | HTMLImageElement;

function getSourceDimensions(src: DrawableSource): [number, number] {
  if (typeof ImageBitmap !== "undefined" && src instanceof ImageBitmap) {
    return [src.width, src.height];
  }
  const img = src as HTMLImageElement;
  return [img.naturalWidth || 1920, img.naturalHeight || 1080];
}

export default function HeroScrollCanvas({
  onSelectProductEnquiry,
}: {
  onSelectProductEnquiry: (productName: string) => void;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const heroOverlayRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);

  // Big minimal bottom step refs
  const stepHudRef = useRef<HTMLDivElement | null>(null);
  const stepLabelRef = useRef<HTMLParagraphElement | null>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement | null>(null);

  // Choreographed "Our Products" showcase refs
  const productShowcaseRef = useRef<HTMLDivElement | null>(null);
  const productHeaderLeftRef = useRef<HTMLDivElement | null>(null);
  const productHeaderRightRef = useRef<HTMLDivElement | null>(null);
  const centerPlateTargetRef = useRef<HTMLDivElement | null>(null);
  const leftArrowBtnRef = useRef<HTMLButtonElement | null>(null);
  const rightArrowBtnRef = useRef<HTMLButtonElement | null>(null);
  const productBottomCopyRef = useRef<HTMLDivElement | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [prevSlideIdx, setPrevSlideIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isProductInteractive, setIsProductInteractive] = useState(false);
  const [initialReady, setInitialReady] = useState(false);

  const activeSlideIdxRef = useRef(0);
  activeSlideIdxRef.current = activeSlideIdx;

  const activeItem = SHOWCASE_ITEMS[activeSlideIdx];
  const currentStep = JOURNEY_STEPS[activeStepIdx] || JOURNEY_STEPS[0];

  const handlePrevProduct = useCallback(() => {
    setActiveSlideIdx((curr) => {
      setPrevSlideIdx(curr);
      return (curr - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length;
    });
  }, []);

  const handleNextProduct = useCallback(() => {
    setActiveSlideIdx((curr) => {
      setPrevSlideIdx(curr);
      return (curr + 1) % SHOWCASE_ITEMS.length;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isProductInteractive) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft") handlePrevProduct();
      if (e.key === "ArrowRight") handleNextProduct();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isProductInteractive, handlePrevProduct, handleNextProduct]);

  // Preload all 5 authentic Cycles powder plates
  useEffect(() => {
    SHOWCASE_ITEMS.forEach((item) => {
      const img = new Image();
      img.decoding = "async";
      img.src = item.plateSrc;
    });
  }, []);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(isReduced);

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const blobs: (Blob | null)[] = new Array(TOTAL_SCROLL_FRAMES).fill(null);
    const bitmaps: (DrawableSource | null)[] = new Array(TOTAL_SCROLL_FRAMES).fill(null);
    const fetching = new Uint8Array(TOTAL_SCROLL_FRAMES);
    const decoding = new Uint8Array(TOTAL_SCROLL_FRAMES);

    const isAnchorFrame = (idx: number) =>
      idx === 0 || idx === TOTAL_SCROLL_FRAMES - 1 || idx % ANCHOR_STRIDE === 0;

    let cancelled = false;
    let targetFrame = 0;
    let currentFrame = 0;
    let rawProgress = 0;
    let smoothProgress = 0;
    let scrollVelocity = 0;
    let scrollDirection = 1;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let rafId = 0;
    let dpr = 1;

    let lastStepIdx = 0;
    let lastInteractive = false;

    let slotRect = { left: 0, top: 0, width: 480, height: 232.5 };

    const measureCenterSlot = () => {
      const slot = centerPlateTargetRef.current;
      const sticky = stickyRef.current;
      if (!slot || !sticky) return;
      const sr = sticky.getBoundingClientRect();
      const tr = slot.getBoundingClientRect();
      if (tr.width > 20 && tr.height > 20) {
        slotRect = {
          left: tr.left - sr.left,
          top: tr.top - sr.top,
          width: tr.width,
          height: tr.height,
        };
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      measureCenterSlot();
    };
    resize();
    requestAnimationFrame(measureCenterSlot);
    window.addEventListener("resize", resize);

    const decodeBlobToFrame = async (idx: number, blob: Blob) => {
      if (cancelled || bitmaps[idx] || decoding[idx]) return;
      decoding[idx] = 1;
      try {
        if (typeof createImageBitmap === "function") {
          const bmp = await createImageBitmap(blob);
          if (cancelled) {
            bmp.close();
            return;
          }
          bitmaps[idx] = bmp;
        } else {
          const url = URL.createObjectURL(blob);
          const img = new Image();
          img.decoding = "async";
          img.src = url;
          await new Promise<void>((resolve, reject) => {
            img.onload = () => resolve();
            img.onerror = () => reject();
          });
          URL.revokeObjectURL(url);
          if (!cancelled) bitmaps[idx] = img;
        }
        if (idx === 0 && !cancelled) {
          setInitialReady(true);
        }
      } catch {
        // Ignore transient decode abort
      } finally {
        decoding[idx] = 0;
      }
    };

    const isInActiveWindow = (idx: number, center: number) => {
      const back = scrollDirection >= 0 ? ACTIVE_WINDOW_BACK : ACTIVE_WINDOW_AHEAD;
      const ahead = scrollDirection >= 0 ? ACTIVE_WINDOW_AHEAD : ACTIVE_WINDOW_BACK;
      return idx >= center - back && idx <= center + ahead;
    };

    const maintainBitmapWindow = (centerIdx: number) => {
      for (let i = 0; i < TOTAL_SCROLL_FRAMES; i++) {
        const src = bitmaps[i];
        if (!src || isAnchorFrame(i)) continue;
        if (Math.abs(i - centerIdx) > EVICT_DISTANCE) {
          if (typeof ImageBitmap !== "undefined" && src instanceof ImageBitmap) {
            src.close();
          }
          bitmaps[i] = null;
        }
      }

      const start = Math.max(0, centerIdx - ACTIVE_WINDOW_BACK);
      const end = Math.min(TOTAL_SCROLL_FRAMES - 1, centerIdx + ACTIVE_WINDOW_AHEAD);
      for (let i = start; i <= end; i++) {
        const blob = blobs[i];
        if (blob && !bitmaps[i] && !decoding[i]) {
          void decodeBlobToFrame(i, blob);
        }
      }
    };

    const subdivisionOrder = buildSubdivisionOrder(TOTAL_SCROLL_FRAMES);
    let bgCursor = 0;
    let activeRequests = 0;
    const MAX_CONCURRENT_FETCHES = 6;

    const pickNextFrameToFetch = (): number => {
      if (!blobs[0] && !fetching[0]) return 0;

      const center = Math.min(
        TOTAL_SCROLL_FRAMES - 1,
        Math.max(0, Math.round(targetFrame))
      );
      if (!blobs[center] && !fetching[center]) return center;

      for (let step = 1; step <= 28; step++) {
        const fwd = center + step * scrollDirection;
        if (fwd >= 0 && fwd < TOTAL_SCROLL_FRAMES && !blobs[fwd] && !fetching[fwd]) {
          return fwd;
        }
        const bwd = center - step * scrollDirection;
        if (bwd >= 0 && bwd < TOTAL_SCROLL_FRAMES && !blobs[bwd] && !fetching[bwd]) {
          return bwd;
        }
      }

      while (bgCursor < subdivisionOrder.length) {
        const candidate = subdivisionOrder[bgCursor++];
        if (!blobs[candidate] && !fetching[candidate]) {
          return candidate;
        }
      }
      return -1;
    };

    const pumpLoader = () => {
      if (cancelled) return;
      while (activeRequests < MAX_CONCURRENT_FETCHES) {
        const nextIdx = pickNextFrameToFetch();
        if (nextIdx === -1) break;

        fetching[nextIdx] = 1;
        activeRequests++;

        fetch(frameSrc(nextIdx), { cache: "force-cache" })
          .then((res) => (res.ok ? res.blob() : Promise.reject(new Error("HTTP " + res.status))))
          .then(async (blob) => {
            if (cancelled) return;
            blobs[nextIdx] = blob;
            const center = Math.round(targetFrame);
            if (isAnchorFrame(nextIdx) || isInActiveWindow(nextIdx, center)) {
              await decodeBlobToFrame(nextIdx, blob);
            }
          })
          .catch(() => {
            fetching[nextIdx] = 0;
          })
          .finally(() => {
            activeRequests--;
            if (!cancelled) pumpLoader();
          });
      }
    };

    pumpLoader();

    const findBestDrawable = (idx: number): DrawableSource | null => {
      if (bitmaps[idx]) return bitmaps[idx];
      for (let offset = 1; offset < TOTAL_SCROLL_FRAMES; offset++) {
        const prev = idx - offset;
        if (prev >= 0 && bitmaps[prev]) return bitmaps[prev];
        const next = idx + offset;
        if (next < TOTAL_SCROLL_FRAMES && bitmaps[next]) return bitmaps[next];
      }
      return null;
    };

    const drawFrame = (idx: number, px: number, py: number, prog: number) => {
      const src = findBestDrawable(idx);
      if (!src) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const [iw, ih] = getSourceDimensions(src);

      const bgHex =
        prog > 0.74 ? "#FDFCFA" : FRAME_BG_COLORS[idx] || (idx >= 325 ? "#FDFCFA" : "#121518");
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, cw, ch);

      const coverScale = Math.max(cw / iw, ch / ih) * 1.025;
      const studioFitScale = Math.min(cw / iw, ch / ih) * 0.92;
      const studioBlend =
        idx <= STUDIO_FULL_WHITE_FRAME
          ? 0
          : Math.min(1, (idx - STUDIO_FULL_WHITE_FRAME) / 52);

      const baseScale = coverScale * (1 - studioBlend) + studioFitScale * studioBlend;
      const isStudio = idx >= STUDIO_DISSOLVE_START_FRAME;

      // Smooth 1:1 sub-pixel landing onto centerPlateTargetRef (identical Cycles powder texture!)
      const settleT = smoothstep(0.72, 0.85, prog);
      const parallaxAmp = (isStudio ? 8 : 13) * (1 - settleT);

      const studioDw = iw * baseScale;
      const studioDh = ih * baseScale;
      const studioDx = (cw - studioDw) * 0.5 - px * parallaxAmp;
      const studioDy = (ch - studioDh) * 0.5 - py * (parallaxAmp * 0.58);

      const targetScale = (slotRect.width * dpr) / (DISH_CROP_W * (iw / DISH_SRC_W));
      const targetDw = iw * targetScale;
      const targetDh = ih * targetScale;
      const targetDx =
        slotRect.left * dpr - DISH_CROP_LEFT * (iw / DISH_SRC_W) * targetScale;
      const targetDy =
        slotRect.top * dpr - DISH_CROP_TOP * (ih / DISH_SRC_H) * targetScale;

      const dw = studioDw + (targetDw - studioDw) * settleT;
      const dh = studioDh + (targetDh - studioDh) * settleT;
      const dx = studioDx + (targetDx - studioDx) * settleT;
      const dy = studioDy + (targetDy - studioDy) * settleT;

      ctx.drawImage(src, dx, dy, dw, dh);
    };

    const syncDomOverlays = (prog: number, frameIdx: number) => {
      const bgHex =
        prog > 0.74
          ? "#FDFCFA"
          : FRAME_BG_COLORS[frameIdx] || (frameIdx >= 325 ? "#FDFCFA" : "#121518");

      if (stickyRef.current) {
        stickyRef.current.style.backgroundColor = bgHex;
      }

      // 1. Hero centered overlay (0.00 -> 0.105)
      const heroOpacity = prog < 0.11 ? Math.max(0, 1 - prog / 0.098) : 0;
      if (heroOverlayRef.current) {
        heroOverlayRef.current.style.opacity = heroOpacity.toFixed(3);
        heroOverlayRef.current.style.pointerEvents = heroOpacity > 0.2 ? "auto" : "none";
        heroOverlayRef.current.style.transform = `translate3d(0, ${(-prog * 88).toFixed(1)}px, 0)`;
      }
      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = heroOpacity.toFixed(3);
      }

      // 2. Atmospheric scrim over dark mine pit
      const heroScrim = heroOpacity * 0.52;
      const pitVignette =
        frameIdx < 295
          ? 0.22
          : frameIdx < 325
          ? 0.22 * (1 - (frameIdx - 295) / 30)
          : 0;
      if (scrimRef.current) {
        scrimRef.current.style.opacity = Math.min(0.76, heroScrim + pitVignette).toFixed(3);
      }

      // 3. Big & Minimal Bottom Step + Heading ONLY (10.5% -> 75%)
      const stepEnter = smoothstep(0.102, 0.14, prog);
      const stepExit = 1 - smoothstep(0.72, 0.765, prog);
      const stepOpacity = Math.min(stepEnter, stepExit);
      if (stepHudRef.current) {
        stepHudRef.current.style.opacity = stepOpacity.toFixed(3);
        stepHudRef.current.style.transform = `translate3d(0, ${((1 - stepOpacity) * 14).toFixed(
          1
        )}px, 0)`;
      }

      const lightBlend = smoothstep(310, 332, frameIdx);
      if (stepHeadingRef.current) {
        const channel = Math.round(255 - lightBlend * (255 - 17));
        const shadowAlpha = ((1 - lightBlend) * 0.55).toFixed(2);
        stepHeadingRef.current.style.color = `rgb(${channel}, ${
          channel + Math.round(lightBlend * 4)
        }, ${channel + Math.round(lightBlend * 7)})`;
        stepHeadingRef.current.style.textShadow =
          lightBlend > 0.92 ? "none" : `0 4px 28px rgba(0, 0, 0, ${shadowAlpha})`;
      }
      if (stepLabelRef.current) {
        stepLabelRef.current.style.color = lightBlend > 0.5 ? "#6BB509" : "#8EDF16";
        stepLabelRef.current.style.textShadow =
          lightBlend > 0.92 ? "none" : "0 2px 16px rgba(0, 0, 0, 0.45)";
      }

      // 4. Silky-smooth Choreographed "OUR PRODUCTS" Showcase (0.75 -> 0.89)
      const showcaseActive = prog > 0.745;
      const dishHandoffT = smoothstep(0.842, 0.862, prog);
      const sidePlatesT = smoothstep(0.785, 0.875, prog);

      if (canvasWrapRef.current) {
        canvasWrapRef.current.style.opacity = (1 - dishHandoffT).toFixed(3);
      }

      if (productShowcaseRef.current) {
        productShowcaseRef.current.style.visibility = showcaseActive ? "visible" : "hidden";
        productShowcaseRef.current.style.pointerEvents = prog > 0.84 ? "auto" : "none";
        // Drive permanent carousel nodes via CSS variables so clicking arrows NEVER flickers or remounts DOM
        productShowcaseRef.current.style.setProperty(
          "--center-reveal",
          dishHandoffT.toFixed(3)
        );
        productShowcaseRef.current.style.setProperty(
          "--side-reveal",
          sidePlatesT.toFixed(3)
        );
        productShowcaseRef.current.style.setProperty(
          "--side-push",
          `${((1 - sidePlatesT) * 84).toFixed(1)}px`
        );
      }

      if (prog < 0.72 && activeSlideIdxRef.current !== 0) {
        setPrevSlideIdx(0);
        setActiveSlideIdx(0);
      }

      const headerT = smoothstep(0.755, 0.855, prog);
      const headerRightT = smoothstep(0.77, 0.865, prog);
      if (productHeaderLeftRef.current) {
        productHeaderLeftRef.current.style.opacity = headerT.toFixed(3);
        productHeaderLeftRef.current.style.transform = `translate3d(0, ${(
          (1 - headerT) *
          24
        ).toFixed(1)}px, 0)`;
      }
      if (productHeaderRightRef.current) {
        productHeaderRightRef.current.style.opacity = headerRightT.toFixed(3);
        productHeaderRightRef.current.style.transform = `translate3d(0, ${(
          (1 - headerRightT) *
          24
        ).toFixed(1)}px, 0)`;
      }

      const arrowsT = smoothstep(0.805, 0.88, prog);
      const arrowScale = (0.88 + 0.12 * arrowsT).toFixed(3);
      if (leftArrowBtnRef.current) {
        leftArrowBtnRef.current.style.opacity = arrowsT.toFixed(3);
        leftArrowBtnRef.current.style.transform = `scale(${arrowScale})`;
      }
      if (rightArrowBtnRef.current) {
        rightArrowBtnRef.current.style.opacity = arrowsT.toFixed(3);
        rightArrowBtnRef.current.style.transform = `scale(${arrowScale})`;
      }

      const bottomCopyT = smoothstep(0.81, 0.885, prog);
      if (productBottomCopyRef.current) {
        productBottomCopyRef.current.style.opacity = bottomCopyT.toFixed(3);
        productBottomCopyRef.current.style.transform = `translate3d(0, ${(
          (1 - bottomCopyT) *
          20
        ).toFixed(1)}px, 0)`;
      }

      let nextStep = 0;
      for (let s = 0; s < JOURNEY_STEPS.length; s++) {
        if (frameIdx >= JOURNEY_STEPS[s].startFrame) nextStep = s;
      }
      if (nextStep !== lastStepIdx) {
        lastStepIdx = nextStep;
        setActiveStepIdx(nextStep);
      }

      const nextInteractive = prog > 0.84;
      if (nextInteractive !== lastInteractive) {
        lastInteractive = nextInteractive;
        setIsProductInteractive(nextInteractive);
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        rawProgress = self.progress;
        const nextTarget = mapProgressToFrame(self.progress);
        scrollDirection = nextTarget >= targetFrame ? 1 : -1;
        targetFrame = nextTarget;
        scrollVelocity = Math.min(1, Math.abs(self.getVelocity()) / 2600);
        pumpLoader();
      },
    });

    let lastWindowCenter = -999;

    const renderLoop = () => {
      if (!isReduced) {
        const frameGap = Math.abs(targetFrame - currentFrame);
        const catchupBoost = frameGap > 50 ? 0.12 : 0;
        const lerpFactor = Math.min(0.36, 0.125 + scrollVelocity * 0.13 + catchupBoost);
        currentFrame += (targetFrame - currentFrame) * lerpFactor;
        smoothProgress +=
          (rawProgress - smoothProgress) * Math.min(0.36, 0.13 + scrollVelocity * 0.11);
        scrollVelocity *= 0.92;
        smoothPX += (pointerX - smoothPX) * 0.08;
        smoothPY += (pointerY - smoothPY) * 0.08;
      } else {
        currentFrame = targetFrame;
        smoothProgress = rawProgress;
      }

      const idx = Math.min(
        TOTAL_SCROLL_FRAMES - 1,
        Math.max(0, Math.round(currentFrame))
      );

      if (Math.abs(idx - lastWindowCenter) >= 6) {
        lastWindowCenter = idx;
        maintainBitmapWindow(idx);
      }

      drawFrame(idx, smoothPX, smoothPY, smoothProgress);
      syncDomOverlays(smoothProgress, idx);
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelled = true;
      st.kill();
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
      for (let i = 0; i < TOTAL_SCROLL_FRAMES; i++) {
        const src = bitmaps[i];
        if (src && typeof ImageBitmap !== "undefined" && src instanceof ImageBitmap) {
          src.close();
        }
        bitmaps[i] = null;
        blobs[i] = null;
      }
    };
  }, []);

  const touchStartXRef = useRef<number | null>(null);

  const totalSlides = SHOWCASE_ITEMS.length;
  const slideStepDir =
    (activeSlideIdx - prevSlideIdx + totalSlides) % totalSlides === 1 ? 1 : -1;

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="relative h-[560vh] w-full bg-[#FDFCFA] sm:h-[760vh]"
      aria-label="Manganese 720-Frame 3D Scroll Journey & Product Showcase"
    >
      <div
        id="products"
        ref={stickyRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden"
        style={{ backgroundColor: "#121518" }}
      >
        {/* Instant 1080p First-Frame Poster while Frame 0 decodes */}
        {!initialReady && !reducedMotion && (
          <img
            src={assetPath("/frames/poster_hero_mine.jpg")}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Scroll-Synchronized 720-Frame 1080p Canvas */}
        <div ref={canvasWrapRef} className="h-full w-full will-change-[opacity]">
          {reducedMotion ? (
            <img
              src={assetPath("/frames/poster_hero_mine.jpg")}
              alt="Open-cast manganese mine"
              className="h-full w-full object-cover"
            />
          ) : (
            <canvas ref={canvasRef} className="block h-full w-full" />
          )}
        </div>

        {/* Dynamic Atmospheric Scrim over dark pit */}
        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 0.72,
            background:
              "linear-gradient(180deg, rgba(14,17,20,0.52) 0%, rgba(14,17,20,0.24) 48%, rgba(14,17,20,0.58) 100%)",
          }}
        />

        {/* =========================================================
            FIGMA HERO CENTERED OVERLAY (0% - 10%)
        ========================================================= */}
        <div
          ref={heroOverlayRef}
          className="absolute inset-x-0 top-[86px] bottom-[68px] z-10 mx-auto flex max-w-3xl flex-col items-center justify-center px-6 text-center will-change-[transform,opacity]"
        >
          <h1 className="font-heading text-3xl font-semibold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            Powering Industries With
            <br />
            High-Quality <span className="text-[#84D00B]">Manganese</span>
            <br />
            <span className="text-[#84D00B]">Solutions.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
            Manufacturing and supply support for industrial buyers seeking
            dependable manganese-based materials.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={scrollToAnimationProducts}
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#84D00B] px-6 py-3 text-xs font-semibold text-[#14181B] transition-colors hover:bg-[#76BA08] sm:text-[13px]"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-[4px] bg-white px-6 py-3 text-xs font-semibold text-[#14181B] transition-colors hover:bg-neutral-100 sm:text-[13px]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Subtle Scroll Indicator at y=0 */}
        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.18em] text-white/80 uppercase"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#84D00B]" />
        </div>

        {/* =========================================================
            BIG & MINIMAL BOTTOM STEP + HEADING ONLY (11% - 75%)
        ========================================================= */}
        <div
          ref={stepHudRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 bottom-7 z-15 mx-auto flex max-w-4xl flex-col items-center px-6 text-center will-change-[transform,opacity] sm:bottom-10"
        >
          <div key={currentStep.id} className="animate-step-enter flex flex-col items-center">
            <p
              ref={stepLabelRef}
              className="text-xs font-bold tracking-[0.22em] text-[#8EDF16] uppercase sm:text-[13px]"
            >
              {currentStep.step}
            </p>
            <h2
              ref={stepHeadingRef}
              className="font-heading mt-1.5 text-2xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[42px]"
            >
              {currentStep.heading}
            </h2>
          </div>
        </div>

        {/* =========================================================
            1:1 REFERENCE "OUR PRODUCTS" — GPU-SMOOTH TRANSLATE3D ARC CAROUSEL
        ========================================================= */}
        <div
          ref={productShowcaseRef}
          style={
            {
              visibility: "hidden",
              pointerEvents: "none",
              "--center-reveal": 0,
              "--side-reveal": 0,
              "--side-push": "84px",
            } as CSSProperties
          }
          className="absolute inset-0 z-20 flex flex-col justify-between pt-18 pb-4 sm:pt-25 sm:pb-8 lg:pt-27 lg:pb-9"
        >
          {/* Top 2-Column Editorial Row */}
          <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 items-start gap-3 px-4 sm:gap-5 sm:px-10 lg:grid-cols-12 lg:gap-12">
            <div
              ref={productHeaderLeftRef}
              style={{ opacity: 0 }}
              className="will-change-[transform,opacity] lg:col-span-6"
            >
              <p className="text-[11px] font-medium tracking-[0.04em] text-[#75BE0E] uppercase sm:text-[13px]">
                OUR PRODUCTS
              </p>
              <h2 className="font-heading mt-1 text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-[#0E1215] sm:mt-2 sm:text-4xl lg:text-[46px]">
                Manganese Materials For
                <br />
                Industrial Performance.
              </h2>
            </div>

            <div
              ref={productHeaderRightRef}
              style={{ opacity: 0 }}
              className="will-change-[transform,opacity] lg:col-span-6 lg:pt-5 lg:pl-10"
            >
              <p className="hidden max-w-[465px] text-xs leading-[1.55] text-[#22272B] sm:block sm:text-[15px]">
                Product names, grades and specifications are intentionally
                withheld until the official Evergreen catalogue is verified.
              </p>
              <div className="mt-2 sm:mt-5">
                <Link
                  href="/products"
                  className="inline-flex h-10 min-w-[200px] items-center justify-center gap-2.5 rounded-[4px] bg-[#8EDF16] px-5 text-xs font-medium text-[#111518] transition-all hover:bg-[#81CD0F] active:scale-[0.99] sm:h-[52px] sm:min-w-[295px] sm:gap-3 sm:px-8 sm:text-[15px]"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>

          {/*
            GPU-Composited 5-Plate Continuous Arc Stage (with mobile thumb-swipe support):
            Every plate keeps a single permanent DOM node anchored at left:50% top:46% and
            animates ONLY translate3d() + scale() + opacity along one smooth curve.
          */}
          <div
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
              const deltaX = endX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (Math.abs(deltaX) > 36) {
                if (deltaX < 0) handleNextProduct();
                else handlePrevProduct();
              }
            }}
            className="relative my-auto h-[165px] w-full sm:h-[225px] lg:h-[255px]"
          >
            {/* Static invisible layout reference for 1:1 Canvas Frame 719 landing measurement */}
            <div
              ref={centerPlateTargetRef}
              aria-hidden="true"
              className="pointer-events-none invisible absolute top-[46%] left-1/2 aspect-[1280/620] w-[66vw] max-w-[340px] -translate-x-1/2 -translate-y-1/2 md:w-[35.5vw] md:max-w-[495px]"
            />

            {SHOWCASE_ITEMS.map((item, idx) => {
              const rel = getCircularRelativeOffset(idx, activeSlideIdx, totalSlides);
              const prevRel = getCircularRelativeOffset(idx, prevSlideIdx, totalSlides);
              // When an off-screen wing wraps behind the curtain (-2 <-> +2), teleport silently without crossing stage
              const isWrapping = Math.abs(rel - prevRel) > 2;

              const isCenter = rel === 0;
              const isLeft = rel === -1;
              const isRight = rel === 1;

              let transformStr = "translate3d(-50%, -50%, 0) scale(1)";
              let opacityExpr: string | number = 0;
              let zIdx = 4;

              if (isCenter) {
                transformStr = "translate3d(-50%, -50%, 0) scale(1)";
                opacityExpr = "var(--center-reveal)";
                zIdx = 20;
              } else if (isLeft) {
                transformStr =
                  "translate3d(calc(-50% - 48.5vw - var(--side-push)), calc(-50% + 42px), 0) scale(0.85)";
                opacityExpr = "var(--side-reveal)";
                zIdx = 14;
              } else if (isRight) {
                transformStr =
                  "translate3d(calc(-50% + 48.5vw + var(--side-push)), calc(-50% + 42px), 0) scale(0.85)";
                opacityExpr = "var(--side-reveal)";
                zIdx = 14;
              } else if (rel < -1) {
                transformStr = "translate3d(calc(-50% - 88vw), calc(-50% + 74px), 0) scale(0.72)";
                opacityExpr = 0;
                zIdx = 3;
              } else {
                transformStr = "translate3d(calc(-50% + 88vw), calc(-50% + 74px), 0) scale(0.72)";
                opacityExpr = 0;
                zIdx = 3;
              }

              return (
                <div
                  key={item.id}
                  style={{
                    left: "50%",
                    top: "46%",
                    transform: transformStr,
                    opacity: opacityExpr,
                    zIndex: zIdx,
                    transition: isWrapping
                      ? "none"
                      : "transform 740ms cubic-bezier(0.16, 1, 0.3, 1), opacity 520ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className={`pointer-events-none absolute aspect-[1280/620] w-[66vw] max-w-[340px] will-change-[transform,opacity] md:w-[35.5vw] md:max-w-[495px] ${
                    !isCenter ? "hidden md:block" : ""
                  }`}
                >
                  <button
                    type="button"
                    tabIndex={isLeft || isRight ? 0 : -1}
                    disabled={!isLeft && !isRight}
                    onClick={
                      isLeft
                        ? handlePrevProduct
                        : isRight
                        ? handleNextProduct
                        : undefined
                    }
                    aria-label={item.title}
                    className={`block h-full w-full focus:outline-none ${
                      isLeft || isRight
                        ? "pointer-events-auto cursor-pointer"
                        : "pointer-events-none"
                    }`}
                  >
                    <img
                      src={item.plateSrc}
                      alt={item.title}
                      draggable={false}
                      className={`h-full w-full object-contain select-none transition-transform duration-500 ease-out ${
                        isLeft
                          ? "hover:translate-x-1.5 hover:scale-[1.02]"
                          : isRight
                          ? "hover:-translate-x-1.5 hover:scale-[1.02]"
                          : ""
                      }`}
                    />
                  </button>
                </div>
              );
            })}

            {/* Left Square 4px-Corner Lime Arrow Button (24.4vw on md+) */}
            <div className="absolute top-[55%] left-4 z-30 -translate-y-1/2 md:top-[58%] md:left-[24.4%] md:-translate-x-1/2">
              <button
                ref={leftArrowBtnRef}
                type="button"
                onClick={handlePrevProduct}
                style={{ opacity: 0 }}
                aria-label="Previous Product"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] bg-[#8EDF16] text-[#111518] transition-colors hover:bg-[#81CD0F] active:scale-95 lg:h-[52px] lg:w-[52px]"
              >
                <ArrowLeft className="h-5 w-5 lg:h-[22px] lg:w-[22px]" strokeWidth={1.65} />
              </button>
            </div>

            {/* Right Square 4px-Corner Lime Arrow Button (75.6vw on md+) */}
            <div className="absolute top-[55%] right-4 z-30 -translate-y-1/2 md:top-[58%] md:right-auto md:left-[75.6%] md:-translate-x-1/2">
              <button
                ref={rightArrowBtnRef}
                type="button"
                onClick={handleNextProduct}
                style={{ opacity: 0 }}
                aria-label="Next Product"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] bg-[#8EDF16] text-[#111518] transition-colors hover:bg-[#81CD0F] active:scale-95 lg:h-[52px] lg:w-[52px]"
              >
                <ArrowRight className="h-5 w-5 lg:h-[22px] lg:w-[22px]" strokeWidth={1.65} />
              </button>
            </div>
          </div>

          {/* Bottom Centered Title, 2-Line Description & Underlined CTA with Stacked Smooth Cross-Glide */}
          <div
            ref={productBottomCopyRef}
            style={{ opacity: 0 }}
            className="mx-auto max-w-xl px-6 text-center will-change-[transform,opacity]"
          >
            <div className="grid items-center">
              {SHOWCASE_ITEMS.map((item, idx) => {
                const isActive = idx === activeSlideIdx;
                const offsetDir = idx === prevSlideIdx ? -slideStepDir : slideStepDir;
                return (
                  <div
                    key={item.id}
                    aria-hidden={!isActive}
                    style={{
                      gridArea: "1 / 1",
                      opacity: isActive ? 1 : 0,
                      transform: isActive
                        ? "translate3d(0, 0, 0)"
                        : `translate3d(${offsetDir * 22}px, 4px, 0)`,
                      transition:
                        "opacity 540ms cubic-bezier(0.16, 1, 0.3, 1), transform 620ms cubic-bezier(0.16, 1, 0.3, 1)",
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                  >
                    <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#0E1215] sm:text-3xl lg:text-[38px]">
                      {item.title}
                    </h3>
                    <p className="mx-auto mt-2 max-w-[440px] text-xs leading-[1.55] text-[#262B30] sm:text-[14.5px]">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onSelectProductEnquiry(activeItem.enquiryName)}
              className="group mt-5 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#111518] transition-colors hover:text-[#5B9804] sm:text-[14px]"
            >
              <span className="border-b border-[#111518] pb-[2px] transition-colors group-hover:border-[#5B9804]">
                Product enquiry
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
