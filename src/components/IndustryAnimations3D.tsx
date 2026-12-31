"use client";

import { Component, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* -------------------------------------------------------------------------- */
/*  Photorealistic 3D PBR Shader + Parallax + Physical Particle Cinemagraphs  */
/* -------------------------------------------------------------------------- */

const MODE_MAP: Record<string, number> = {
  battery: 0,
  "glass-ceramics": 1,
  "optimizing-health": 2,
  agriculture: 3,
  "animal-nutrition": 4,
  "water-treatment": 5,
  "steel-ferroalloys": 6,
};

interface ParticleSpec {
  color: string;
  count: number;
  size: number;
  mode: "sparks" | "bubbles" | "pellets" | "crystals" | "motes";
}

const PARTICLE_SPECS: Record<string, ParticleSpec> = {
  battery: { color: "#9cf018", count: 22, size: 0.032, mode: "motes" },
  "glass-ceramics": { color: "#ff9436", count: 26, size: 0.034, mode: "sparks" },
  "optimizing-health": { color: "#f5d0da", count: 18, size: 0.036, mode: "motes" },
  agriculture: { color: "#f3c1cd", count: 22, size: 0.034, mode: "crystals" },
  "animal-nutrition": { color: "#ffe3a3", count: 24, size: 0.03, mode: "pellets" },
  "water-treatment": { color: "#e6f8ff", count: 24, size: 0.03, mode: "bubbles" },
  "steel-ferroalloys": { color: "#ffb84d", count: 32, size: 0.032, mode: "sparks" },
};

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    // Sample luminance for subtle 3D micro-relief displacement
    vec3 tex = texture2D(uMap, uv).rgb;
    float lum = dot(tex, vec3(0.299, 0.587, 0.114));

    vec3 pos = position;
    // Gentle 3D depth relief + organic breathing perspective wave
    float edgeMask = smoothstep(0.0, 0.14, uv.x) * smoothstep(1.0, 0.86, uv.x)
                   * smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.86, uv.y);
    pos.z += (lum - 0.45) * 0.14 * edgeMask;
    pos.x += uPointer.x * (lum - 0.5) * 0.07 * edgeMask;
    pos.y += uPointer.y * (lum - 0.5) * 0.07 * edgeMask;

    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorldPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  uniform float uTime;
  uniform int uMode;
  uniform vec2 uPointer;
  uniform vec2 uTexel;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  float luma(vec3 c) {
    return dot(c, vec3(0.299, 0.587, 0.114));
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime;

    // ---------------- Per-Industry Photorealistic Motion Deformation ----------------
    if (uMode == 1) {
      // Glass & Ceramics: convective furnace heat-haze shimmer inside glowing arch
      float furnaceMask = smoothstep(0.18, 0.55, uv.x) * smoothstep(0.92, 0.55, uv.x)
                        * smoothstep(0.12, 0.5, uv.y);
      uv.x += sin(uv.y * 28.0 - t * 3.8) * 0.0035 * furnaceMask;
      uv.y += cos(uv.x * 22.0 - t * 3.1) * 0.0025 * furnaceMask;
    } else if (uMode == 3) {
      // Agriculture: gentle morning breeze swaying the green crop leaves (upper region)
      float leafMask = smoothstep(0.32, 0.78, uv.y) * smoothstep(0.08, 0.25, uv.x) * smoothstep(0.92, 0.75, uv.x);
      uv.x += sin(t * 1.85 + uv.y * 5.0) * 0.0085 * leafMask;
      uv.y += cos(t * 1.5 + uv.x * 4.0) * 0.003 * leafMask;
    } else if (uMode == 4) {
      // Animal Nutrition (Real Cow, Sheep, Hen & Fish):
      // 1) Living water ripples & swimming motion in the foreground glass aquaculture trough (uv.y < 0.27)
      float waterMask = smoothstep(0.28, 0.04, uv.y) * smoothstep(0.08, 0.22, uv.x) * smoothstep(0.92, 0.78, uv.x);
      float rippleX = sin(uv.x * 34.0 - t * 3.6 + uv.y * 18.0) * 0.0048;
      float rippleY = cos(uv.y * 40.0 - t * 3.0 + uv.x * 14.0) * 0.0036;
      uv += vec2(rippleX, rippleY) * waterMask;

      // 2) Subtle living breathing micro-motion on Sheep (left), Cow (top-center), and Hen (right)
      float sheepMask = exp(-pow((uv.x - 0.20) * 3.8, 2.0) - pow((uv.y - 0.56) * 3.6, 2.0));
      float cowMask   = exp(-pow((uv.x - 0.53) * 4.2, 2.0) - pow((uv.y - 0.66) * 3.4, 2.0));
      float henMask   = exp(-pow((uv.x - 0.77) * 4.6, 2.0) - pow((uv.y - 0.48) * 4.2, 2.0));

      uv.y += sin(t * 2.1) * 0.0032 * sheepMask;
      uv.y += sin(t * 1.7 + 1.2) * 0.0036 * cowMask;
      uv.x += sin(t * 3.4) * 0.0038 * henMask;
      uv.y += abs(sin(t * 3.4)) * 0.0032 * henMask;
    } else if (uMode == 5) {
      // Water Treatment: realistic liquid water refraction & ripples inside the central glass
      float glassMask = exp(-pow((uv.x - 0.49) * 4.2, 2.0)) * smoothstep(0.18, 0.34, uv.y) * smoothstep(0.76, 0.58, uv.y);
      uv.x += sin(uv.y * 36.0 - t * 3.2) * 0.0045 * glassMask;
      uv.y += cos(uv.x * 30.0 - t * 2.6) * 0.0032 * glassMask;
    } else if (uMode == 6) {
      // Steel & Ferroalloys: foundry molten-pour heat distortion in background
      float pourMask = exp(-pow((uv.x - 0.38) * 3.6, 2.0) - pow((uv.y - 0.66) * 3.6, 2.0));
      uv.x += sin(uv.y * 38.0 - t * 5.2) * 0.0038 * pourMask;
    }

    uv = clamp(uv, vec2(0.002), vec2(0.998));
    vec3 baseColor = texture2D(uMap, uv).rgb;

    // ---------------- PBR Surface Normal & Roughness Reconstruction ----------------
    float hL = luma(texture2D(uMap, uv - vec2(uTexel.x, 0.0)).rgb);
    float hR = luma(texture2D(uMap, uv + vec2(uTexel.x, 0.0)).rgb);
    float hD = luma(texture2D(uMap, uv - vec2(0.0, uTexel.y)).rgb);
    float hU = luma(texture2D(uMap, uv + vec2(0.0, uTexel.y)).rgb);

    vec3 normal = normalize(vec3((hL - hR) * 2.3, (hD - hU) * 2.3, 1.0));

    // Local micro-texture variance estimates physical surface roughness (wool/soil/brick = rough, metal/glass/water = smooth)
    float grad = length(vec2(hR - hL, hU - hD));
    float roughness = clamp(0.22 + grad * 1.65, 0.14, 0.94);
    float shininess = mix(64.0, 7.0, roughness);

    // Moving 3D studio key light + interactive pointer offset
    vec3 lightPos = vec3(
      sin(t * 0.85) * 1.15 + uPointer.x * 0.9,
      cos(t * 0.65) * 0.85 + 0.45 + uPointer.y * 0.7,
      1.65
    );
    vec3 lightDir = normalize(lightPos - vWorldPos);
    vec3 viewDir  = normalize(vec3(0.0, 0.0, 2.8) - vWorldPos);
    vec3 halfDir  = normalize(lightDir + viewDir);

    float ndl = max(dot(normal, lightDir), 0.0);
    float spec = pow(max(dot(normal, halfDir), 0.0), shininess) * (1.0 - roughness * 0.72);

    // Subtle moving shadow / relief contrast + PBR specular sheen
    vec3 litColor = baseColor * (0.93 + 0.13 * ndl) + vec3(1.0, 0.98, 0.94) * spec * 0.24;

    // ---------------- Per-Industry Atmospheric Lighting Accents ----------------
    if (uMode == 0) {
      // Battery: subtle travelling emerald charge sheen across battery cells
      float wave = smoothstep(0.32, 0.0, abs( fract(t * 0.24) * 1.6 - 0.3 - (uv.x * 0.6 + uv.y * 0.4) ));
      litColor += vec3(0.52, 0.82, 0.05) * wave * 0.11;
    } else if (uMode == 1) {
      // Glass & Ceramics: breathing molten furnace glow
      float glow = (0.5 + 0.5 * sin(t * 3.1)) * smoothstep(0.65, 0.15, length(uv - vec2(0.58, 0.50)));
      litColor += vec3(1.0, 0.44, 0.08) * glow * 0.16;
    } else if (uMode == 3) {
      // Agriculture: warm golden sunray sweep + sparkling pink MnSO4 crystal glints
      float sunRay = smoothstep(0.55, 0.0, abs((uv.x + uv.y * 0.55) - (0.75 + sin(t * 0.5) * 0.25)));
      litColor += vec3(1.0, 0.86, 0.55) * sunRay * 0.08;
    } else if (uMode == 4) {
      // Animal Nutrition: shimmering water caustics in fish trough + warm golden-hour rim light
      float waterBand = smoothstep(0.27, 0.03, uv.y);
      float caustic = pow(max(0.0, sin(uv.x * 42.0 + t * 3.4) * cos(uv.y * 36.0 - t * 2.8)), 3.0);
      litColor += vec3(0.75, 0.92, 1.0) * caustic * waterBand * 0.18;
      float goldenSun = (0.5 + 0.5 * sin(t * 0.7)) * smoothstep(0.9, 0.1, length(uv - vec2(0.12, 0.88)));
      litColor += vec3(1.0, 0.82, 0.46) * goldenSun * 0.09;
    } else if (uMode == 5) {
      // Water Treatment: crisp sunlight caustics dancing through the clear water glass
      float causticMask = exp(-pow((uv.x - 0.50) * 4.0, 2.0) - pow((uv.y - 0.45) * 3.2, 2.0));
      float c = pow(max(0.0, sin(uv.x * 38.0 - t * 2.8) * sin(uv.y * 32.0 + t * 2.3)), 2.0);
      litColor += vec3(0.82, 0.96, 1.0) * c * causticMask * 0.14;
    } else if (uMode == 6) {
      // Steel & Ferroalloys: pulsing white-hot molten steel pour reflection on steel beams
      float molten = (0.55 + 0.45 * sin(t * 4.4 + sin(t * 9.0) * 0.4))
                   * exp(-pow((uv.x - 0.39) * 3.0, 2.0) - pow((uv.y - 0.63) * 2.8, 2.0));
      litColor += vec3(1.0, 0.55, 0.12) * molten * 0.24;
    }

    // Soft studio edge shadow vignette for grounded depth
    float vig = smoothstep(0.98, 0.38, length((vUv - 0.5) * vec2(1.08, 1.12)));
    litColor *= mix(0.76, 1.03, vig);

    gl_FragColor = vec4(litColor, 1.0);
  }
`;

function createSoftCircleTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.65)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function AtmosphericParticles({ id }: { id: string }) {
  const spec = PARTICLE_SPECS[id] ?? PARTICLE_SPECS.battery;
  const pointsRef = useRef<THREE.Points>(null);

  const spriteTex = useMemo(() => createSoftCircleTexture(), []);
  useEffect(() => () => spriteTex.dispose(), [spriteTex]);

  const { seeds, positions } = useMemo(() => {
    let s = 1337;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    const maxCount = 36;
    const pos = new Float32Array(maxCount * 3);
    const sd = Array.from({ length: maxCount }).map(() => ({
      x: (rand() - 0.5) * 2.4,
      y: (rand() - 0.5) * 2.0,
      z: 0.12 + rand() * 0.35,
      phase: rand(),
      speed: 0.3 + rand() * 0.55,
      drift: (rand() - 0.5) * 0.9,
    }));
    return { seeds: sd, positions: pos };
  }, []);

  useFrame(({ clock }) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const t = clock.elapsedTime;
    const arr = pts.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < spec.count; i++) {
      const d = seeds[i];
      const p = (t * d.speed + d.phase) % 1;

      let x = d.x;
      let y = d.y;

      if (spec.mode === "sparks") {
        // Hot foundry / furnace sparks rising & arcing
        x = d.x * 0.65 + d.drift * p;
        y = -0.85 + p * 1.95;
      } else if (spec.mode === "bubbles") {
        // Crystal micro-bubbles rising inside the water glass
        x = d.x * 0.28 + Math.sin(t * 3 + i) * 0.035;
        y = -0.55 + p * 1.15;
      } else if (spec.mode === "pellets") {
        // Warm golden dust motes & water droplets in Animal Nutrition scene
        x = d.x + Math.sin(t * 1.1 + i) * 0.08;
        y = -0.75 + p * 1.65;
      } else if (spec.mode === "crystals") {
        // Gentle glistening micronutrient crystal dust settling toward soil
        x = d.x * 0.8 + Math.sin(t * 1.3 + i) * 0.05;
        y = 0.85 - p * 1.55;
      } else {
        // Soft floating studio bokeh motes
        x = d.x + Math.sin(t * 0.9 + i) * 0.1;
        y = d.y + Math.cos(t * 0.8 + i * 1.3) * 0.12;
      }

      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = d.z;
    }

    // Hide unused slots offscreen
    for (let i = spec.count; i < 36; i++) {
      arr[i * 3 + 2] = -50;
    }

    pts.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        map={spriteTex}
        color={spec.color}
        size={spec.size}
        transparent
        opacity={0.72}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function PhotorealCinemagraphPlane({
  id,
  imageSrc,
  pointerRef,
}: {
  id: string;
  imageSrc: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      imageSrc,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        setTexture((prev) => {
          if (prev && prev !== tex) prev.dispose();
          return tex;
        });
      },
      undefined,
      () => {
        // Fallback handled cleanly by underlying <img>
      }
    );
    return () => {
      active = false;
    };
  }, [imageSrc]);

  const uniforms = useMemo(
    () => ({
      uMap: { value: null as THREE.Texture | null },
      uTime: { value: 0 },
      uMode: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uTexel: { value: new THREE.Vector2(1 / 1024, 1 / 768) },
    }),
    []
  );

  useEffect(() => {
    if (texture) {
      uniforms.uMap.value = texture;
      const img = texture.image as { width?: number; height?: number } | undefined;
      if (img?.width && img?.height) {
        uniforms.uTexel.value.set(1 / img.width, 1 / img.height);
      }
    }
  }, [texture, uniforms]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    uniforms.uTime.value = t;
    uniforms.uMode.value = MODE_MAP[id] ?? 0;
    uniforms.uPointer.value.lerp(
      new THREE.Vector2(pointerRef.current.x, pointerRef.current.y),
      0.08
    );

    if (meshRef.current) {
      // Smooth 3D breathing camera drift + interactive mouse tilt
      const targetRotY = pointerRef.current.x * 0.085 + Math.sin(t * 0.55) * 0.03;
      const targetRotX = -pointerRef.current.y * 0.07 + Math.cos(t * 0.45) * 0.022;
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotY,
        0.08
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotX,
        0.08
      );
    }
  });

  if (!texture) return null;

  // Overscan 1.1x so 3D tilt & relief displacement never expose card edges
  const planeW = viewport.width * 1.12;
  const planeH = viewport.height * 1.12;

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[planeW, planeH, 48, 48]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
      />
    </mesh>
  );
}

/* -------------------------------------------------------------------------- */
/*                         WebGL Guard & Error Boundary                       */
/* -------------------------------------------------------------------------- */

let webglSupportCache: boolean | null = null;
function hasWebGL(): boolean {
  if (webglSupportCache !== null) return webglSupportCache;
  try {
    const c = document.createElement("canvas");
    const gl =
      (c.getContext("webgl2") as WebGL2RenderingContext | null) ||
      (c.getContext("webgl") as WebGLRenderingContext | null);
    webglSupportCache = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglSupportCache = false;
  }
  return webglSupportCache;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    // Graceful silent fallback to photorealistic image
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

interface IndustryAnimationProps {
  id: string;
  title: string;
  accentFrom: string;
  accentTo: string;
  fallbackImage: string;
}

export default function IndustryAnimation3D({
  id,
  title,
  accentFrom,
  accentTo,
  fallbackImage,
}: IndustryAnimationProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(false);
  const [mountScene, setMountScene] = useState(false);
  const [supported, setSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setSupported(hasWebGL());
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        setInView(visible);
        if (visible) setMountScene(true);
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fallback = (
    <img
      src={fallbackImage}
      alt={title}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );

  return (
    <div
      ref={wrapRef}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        pointerRef.current.y = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 50% 42%, ${accentTo} 0%, ${accentFrom} 75%, #0f1215 100%)`,
      }}
    >
      {/* Underlying photorealistic plate ensures instant 0ms paint with zero flash */}
      {fallback}

      {supported && !contextLost && mountScene && (
        <SceneErrorBoundary fallback={null}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={inView ? "always" : "never"}
            camera={{ position: [0, 0, 2.5], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            style={{ position: "absolute", inset: 0 }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener(
                "webglcontextlost",
                (e) => {
                  e.preventDefault();
                  setContextLost(true);
                },
                { once: true }
              );
            }}
          >
            <PhotorealCinemagraphPlane
              id={id}
              imageSrc={fallbackImage}
              pointerRef={pointerRef}
            />
            <AtmosphericParticles id={id} />
          </Canvas>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
