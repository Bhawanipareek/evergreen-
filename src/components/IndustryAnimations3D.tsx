"use client";

import { Component, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const LIME = "#84D00B";

/* -------------------------------------------------------------------------- */
/*                               Shared helpers                               */
/* -------------------------------------------------------------------------- */

function StudioReflections() {
  const { gl, scene } = useThree();
  useEffect(() => {
    let pmrem: THREE.PMREMGenerator | null = null;
    let env: RoomEnvironment | null = null;
    let rt: THREE.WebGLRenderTarget | null = null;
    try {
      pmrem = new THREE.PMREMGenerator(gl);
      env = new RoomEnvironment();
      rt = pmrem.fromScene(env, 0.04);
      scene.environment = rt.texture;
      scene.environmentIntensity = 0.85;
    } catch {
      // Lights alone still render the scene nicely if PMREM fails
    }
    return () => {
      scene.environment = null;
      rt?.dispose();
      env?.dispose();
      pmrem?.dispose();
    };
  }, [gl, scene]);
  return null;
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <hemisphereLight args={["#ffffff", "#2a3328", 0.6]} />
      <directionalLight
        castShadow
        position={[3.2, 5.2, 3.8]}
        intensity={1.75}
        color="#ffffff"
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-near={0.5}
        shadow-camera-far={14}
        shadow-camera-left={-2.5}
        shadow-camera-right={2.5}
        shadow-camera-top={2.5}
        shadow-camera-bottom={-2.5}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-4, 2, 2]} intensity={0.55} color="#dff7c2" />
      <directionalLight position={[0, 1.5, -4]} intensity={0.9} color={LIME} />
      {/* Invisible real-time shadow-catching studio floor */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.91, 0]}>
        <planeGeometry args={[8, 8]} />
        <shadowMaterial transparent opacity={0.32} />
      </mesh>
    </>
  );
}

function Spin({
  speed = 0.4,
  children,
}: {
  speed?: number;
  children: ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += Math.min(d, 0.05) * speed;
  });
  return <group ref={ref}>{children}</group>;
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* -------------------------------------------------------------------------- */
/*                           1. Battery Industry                              */
/* -------------------------------------------------------------------------- */

function BatteryScene() {
  const rings = useRef<THREE.Group>(null);
  const dust = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    rings.current?.children.forEach((c, i) => {
      const p = (t * 0.45 + i / 3) % 1;
      c.position.y = -0.7 + p * 1.6;
      const s = 0.9 + p * 0.5;
      c.scale.set(s, s, s);
      const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
      m.opacity = Math.sin(p * Math.PI) * 0.85;
    });
    dust.current?.children.forEach((c, i) => {
      const a = t * 0.6 + i * ((Math.PI * 2) / 14);
      const r = 0.98 + Math.sin(t + i) * 0.08;
      c.position.set(Math.cos(a) * r, Math.sin(t * 1.3 + i) * 0.5, Math.sin(a) * r);
      c.rotation.set(t + i, t * 0.7, 0);
    });
  });

  return (
    <group>
      <Spin speed={0.55}>
        <group rotation={[0, 0, 0.12]}>
          {/* Battery body */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.42, 0.42, 1.5, 56]} />
            <meshPhysicalMaterial
              color="#1c2025"
              metalness={0.55}
              roughness={0.28}
              clearcoat={1}
              clearcoatRoughness={0.15}
            />
          </mesh>
          {/* Lime label wrap */}
          <mesh castShadow receiveShadow position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.428, 0.428, 0.82, 56]} />
            <meshPhysicalMaterial color={LIME} roughness={0.38} clearcoat={0.6} />
          </mesh>
          {/* Positive terminal */}
          <mesh castShadow receiveShadow position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.16, 0.18, 0.12, 32]} />
            <meshStandardMaterial color="#d7dde2" metalness={1} roughness={0.16} />
          </mesh>
          {/* Bottom cap */}
          <mesh castShadow receiveShadow position={[0, -0.765, 0]}>
            <cylinderGeometry args={[0.4, 0.4, 0.035, 48]} />
            <meshStandardMaterial color="#c9d0d6" metalness={1} roughness={0.22} />
          </mesh>
        </group>
      </Spin>

      {/* Rising energy rings */}
      <group ref={rings}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.64, 0.018, 12, 72]} />
            <meshStandardMaterial
              color={LIME}
              emissive={LIME}
              emissiveIntensity={1.8}
              transparent
              opacity={0.6}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>

      {/* Orbiting MnO2 powder granules */}
      <group ref={dust}>
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh castShadow receiveShadow key={i}>
            <icosahedronGeometry args={[0.05, 0]} />
            <meshStandardMaterial color="#2b2e33" roughness={0.92} metalness={0.15} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                        2. Glass & Ceramic Industry                         */
/* -------------------------------------------------------------------------- */

function CeramicScene() {
  const vaseGeom = useMemo(() => {
    const pts = [
      [0.001, 0],
      [0.42, 0.02],
      [0.52, 0.25],
      [0.5, 0.55],
      [0.33, 0.86],
      [0.25, 1.04],
      [0.31, 1.17],
      [0.29, 1.2],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 72);
  }, []);
  useEffect(() => () => vaseGeom.dispose(), [vaseGeom]);

  const glass = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (glass.current) {
      glass.current.position.y = 0.7 + Math.sin(t * 1.2) * 0.12;
      glass.current.rotation.set(t * 0.4, t * 0.5, 0);
    }
  });

  return (
    <group position={[-0.15, -0.88, 0]}>
      <Spin speed={1.1}>
        {/* Potter's wheel */}
        <mesh castShadow receiveShadow position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.85, 0.9, 0.1, 64]} />
          <meshStandardMaterial color="#2c3238" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* Glazed vase */}
        <mesh castShadow receiveShadow geometry={vaseGeom} position={[0, 0.1, 0]}>
          <meshPhysicalMaterial
            color="#b8633a"
            roughness={0.3}
            clearcoat={1}
            clearcoatRoughness={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Manganese-brown glaze band */}
        <mesh castShadow receiveShadow position={[0, 0.65, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.503, 0.03, 12, 72]} />
          <meshPhysicalMaterial color="#3a2a20" roughness={0.25} clearcoat={1} />
        </mesh>
      </Spin>

      {/* Floating decolorized glass gem */}
      <mesh castShadow receiveShadow ref={glass} position={[1.1, 0.7, 0.2]}>
        <icosahedronGeometry args={[0.28, 1]} />
        <meshPhysicalMaterial
          color="#eaf7ff"
          transmission={0.95}
          thickness={0.6}
          roughness={0.04}
          ior={1.5}
          metalness={0}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                           3. Optimizing Health                             */
/* -------------------------------------------------------------------------- */

function Capsule({ colorA, colorB }: { colorA: string; colorB: string }) {
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.11, 0]}>
        <capsuleGeometry args={[0.15, 0.2, 8, 18]} />
        <meshPhysicalMaterial color={colorA} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, -0.11, 0]}>
        <capsuleGeometry args={[0.152, 0.2, 8, 18]} />
        <meshPhysicalMaterial color={colorB} roughness={0.24} clearcoat={0.8} />
      </mesh>
    </group>
  );
}

const CAPSULE_LAYOUT: { p: [number, number, number]; a: string; b: string }[] = [
  { p: [-1.05, 0.35, 0.2], a: LIME, b: "#f4f6f1" },
  { p: [1.05, -0.05, 0.1], a: "#e8bec7", b: "#f4f6f1" },
  { p: [-0.75, -0.45, 0.55], a: "#f4f6f1", b: LIME },
  { p: [0.85, 0.65, -0.3], a: LIME, b: "#e8bec7" },
];

function HealthScene() {
  const caps = useRef<THREE.Group>(null);
  const helix = useRef<THREE.Group>(null);

  const nodes = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        y: -0.78 + i * 0.12,
        a: i * 0.45,
      })),
    []
  );

  useFrame(({ clock }, d) => {
    const t = clock.elapsedTime;
    if (helix.current) helix.current.rotation.y += Math.min(d, 0.05) * 0.8;
    caps.current?.children.forEach((c, i) => {
      const base = CAPSULE_LAYOUT[i]?.p ?? [0, 0, 0];
      c.position.y = base[1] + Math.sin(t * 1.1 + i) * 0.12;
      c.rotation.z = t * 0.6 + i;
      c.rotation.x = Math.sin(t * 0.7 + i) * 0.6;
    });
  });

  return (
    <group>
      {/* DNA / nutrient helix */}
      <group ref={helix}>
        {nodes.map((n, i) => (
          <group key={i} position={[0, n.y, 0]} rotation={[0, -n.a, 0]}>
            <mesh castShadow receiveShadow position={[0.32, 0, 0]}>
              <sphereGeometry args={[0.055, 18, 18]} />
              <meshPhysicalMaterial
                color={LIME}
                emissive={LIME}
                emissiveIntensity={0.35}
                roughness={0.2}
                clearcoat={1}
              />
            </mesh>
            <mesh castShadow receiveShadow position={[-0.32, 0, 0]}>
              <sphereGeometry args={[0.055, 18, 18]} />
              <meshPhysicalMaterial
                color="#e8bec7"
                emissive="#d07a8f"
                emissiveIntensity={0.25}
                roughness={0.2}
                clearcoat={1}
              />
            </mesh>
            <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.012, 0.012, 0.64, 8]} />
              <meshStandardMaterial color="#d9e0d4" roughness={0.4} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Floating supplement capsules */}
      <group ref={caps}>
        {CAPSULE_LAYOUT.map((c, i) => (
          <group key={i} position={c.p}>
            <Capsule colorA={c.a} colorB={c.b} />
          </group>
        ))}
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                       4. Agriculture & Fertilizers                         */
/* -------------------------------------------------------------------------- */

function Sprout({ x, z, phase }: { x: number; z: number; phase: number }) {
  const ref = useRef<THREE.Group>(null);
  const leafL = useRef<THREE.Mesh>(null);
  const leafR = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const p = (t * 0.22 + phase) % 1;
    let g = Math.min(1, p / 0.45);
    if (p > 0.88) g = Math.max(0, 1 - (p - 0.88) / 0.12);
    const eased = Math.max(0.001, g * g * (3 - 2 * g));
    ref.current?.scale.set(eased, eased, eased);
    const sway = Math.sin(t * 2 + phase * 6) * 0.15;
    if (leafL.current) leafL.current.rotation.z = 0.5 + sway;
    if (leafR.current) leafR.current.rotation.z = -0.5 + sway;
  });

  return (
    <group ref={ref} position={[x, -0.32, z]}>
      <mesh castShadow receiveShadow position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.022, 0.03, 0.5, 10]} />
        <meshStandardMaterial color="#4f9a1a" roughness={0.55} />
      </mesh>
      <mesh castShadow receiveShadow ref={leafL} position={[-0.1, 0.44, 0]} scale={[0.18, 0.035, 0.085]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshPhysicalMaterial color="#6fbf22" roughness={0.45} clearcoat={0.5} />
      </mesh>
      <mesh castShadow receiveShadow ref={leafR} position={[0.1, 0.44, 0]} scale={[0.18, 0.035, 0.085]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshPhysicalMaterial color="#6fbf22" roughness={0.45} clearcoat={0.5} />
      </mesh>
    </group>
  );
}

function AgricultureScene() {
  const crystals = useRef<THREE.Group>(null);
  const crystalData = useMemo(() => {
    const r = seeded(4421);
    return Array.from({ length: 12 }).map(() => ({
      x: (r() - 0.5) * 1.8,
      z: (r() - 0.5) * 1.1,
      o: r(),
    }));
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    crystals.current?.children.forEach((c, i) => {
      const d = crystalData[i];
      if (!d) return;
      const p = (t * 0.35 + d.o) % 1;
      c.position.set(d.x, 1.15 - p * 1.45, d.z);
      c.rotation.set(t * 2 + i, t * 1.5, 0);
      const s = p > 0.92 ? Math.max(0.001, 1 - (p - 0.92) / 0.08) : 1;
      c.scale.set(s, s, s);
    });
  });

  return (
    <group>
      {/* Rich soil mound */}
      <mesh castShadow receiveShadow position={[0, -0.6, 0]} scale={[1.3, 0.32, 1.0]}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial color="#4a3324" roughness={1} metalness={0} />
      </mesh>

      <Sprout x={-0.6} z={0.15} phase={0} />
      <Sprout x={-0.15} z={-0.2} phase={0.2} />
      <Sprout x={0.3} z={0.25} phase={0.4} />
      <Sprout x={0.7} z={-0.1} phase={0.6} />
      <Sprout x={0.05} z={0.45} phase={0.8} />

      {/* MnSO4 pink micronutrient crystals sprinkling down */}
      <group ref={crystals}>
        {crystalData.map((_, i) => (
          <mesh castShadow receiveShadow key={i}>
            <octahedronGeometry args={[0.045, 0]} />
            <meshPhysicalMaterial
              color="#f0c4ce"
              roughness={0.15}
              clearcoat={1}
              emissive="#d88a9c"
              emissiveIntensity={0.15}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                           5. Animal Nutrition                              */
/* -------------------------------------------------------------------------- */

function AnimalNutritionScene() {
  const bowlGeom = useMemo(() => {
    const pts = [
      [0.001, 0],
      [0.6, 0],
      [0.86, 0.36],
      [0.8, 0.38],
      [0.56, 0.07],
      [0.001, 0.07],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 72);
  }, []);
  useEffect(() => () => bowlGeom.dispose(), [bowlGeom]);

  const pile = useMemo(() => {
    const r = seeded(9031);
    return Array.from({ length: 34 }).map(() => {
      const a = r() * Math.PI * 2;
      const rad = Math.sqrt(r()) * 0.58;
      return {
        p: [Math.cos(a) * rad, 0.12 + (0.62 - rad) * 0.38 + r() * 0.05, Math.sin(a) * rad] as [
          number,
          number,
          number
        ],
        rot: [r() * 3, r() * 3, r() * 3] as [number, number, number],
      };
    });
  }, []);

  const falling = useRef<THREE.Group>(null);
  const fallData = useMemo(() => {
    const r = seeded(771);
    return Array.from({ length: 8 }).map(() => ({
      x: (r() - 0.5) * 0.6,
      z: (r() - 0.5) * 0.5,
      o: r(),
    }));
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    falling.current?.children.forEach((c, i) => {
      const d = fallData[i];
      if (!d) return;
      const p = (t * 0.55 + d.o) % 1;
      c.position.set(d.x, 2.0 - p * 1.65, d.z);
      c.rotation.set(t * 3 + i, t * 2, 0);
    });
  });

  return (
    <group position={[0, -0.9, 0]}>
      <Spin speed={0.3}>
        {/* Polished steel feed bowl */}
        <mesh castShadow receiveShadow geometry={bowlGeom}>
          <meshPhysicalMaterial
            color="#c9d2d9"
            metalness={0.9}
            roughness={0.22}
            clearcoat={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Feed premix pellets pile */}
        {pile.map((pl, i) => (
          <mesh castShadow receiveShadow key={i} position={pl.p} rotation={pl.rot}>
            <cylinderGeometry args={[0.045, 0.045, 0.1, 10]} />
            <meshStandardMaterial
              color={i % 4 === 0 ? "#6b4a2e" : "#8d5c33"}
              roughness={0.85}
            />
          </mesh>
        ))}
      </Spin>

      {/* Falling pellets */}
      <group ref={falling}>
        {fallData.map((_, i) => (
          <mesh castShadow receiveShadow key={i}>
            <cylinderGeometry args={[0.045, 0.045, 0.1, 10]} />
            <meshStandardMaterial color="#8d5c33" roughness={0.85} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                            6. Water Treatment                              */
/* -------------------------------------------------------------------------- */

function WaterScene() {
  const bubbles = useRef<THREE.Group>(null);

  const granules = useMemo(() => {
    const r = seeded(6602);
    return Array.from({ length: 40 }).map(() => {
      const a = r() * Math.PI * 2;
      const rad = Math.sqrt(r()) * 0.44;
      return {
        p: [Math.cos(a) * rad, -0.74 + r() * 0.24, Math.sin(a) * rad] as [
          number,
          number,
          number
        ],
        rot: [r() * 3, r() * 3, r() * 3] as [number, number, number],
        s: 0.05 + r() * 0.035,
      };
    });
  }, []);

  const bubbleData = useMemo(() => {
    const r = seeded(1209);
    return Array.from({ length: 12 }).map(() => ({
      x: (r() - 0.5) * 0.6,
      z: (r() - 0.5) * 0.6,
      o: r(),
      s: 0.03 + r() * 0.03,
    }));
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    bubbles.current?.children.forEach((c, i) => {
      const d = bubbleData[i];
      if (!d) return;
      const p = (t * 0.4 + d.o) % 1;
      c.position.set(d.x + Math.sin(t * 3 + i) * 0.03, -0.45 + p * 1.0, d.z);
      const s = d.s * (0.6 + p * 0.6);
      c.scale.set(s, s, s);
    });
  });

  return (
    <Spin speed={0.35}>
      {/* MnO2 catalytic granule filter bed */}
      {granules.map((g, i) => (
        <mesh castShadow receiveShadow key={i} position={g.p} rotation={g.rot} scale={g.s}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#3b4148" : "#25292e"}
            roughness={0.78}
            metalness={0.25}
          />
        </mesh>
      ))}

      {/* Clean water column */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.9, 48]} />
        <meshPhysicalMaterial
          color="#3aa7d8"
          transparent
          opacity={0.42}
          roughness={0.08}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>

      {/* Rising purified bubbles */}
      <group ref={bubbles}>
        {bubbleData.map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transparent
              opacity={0.7}
              roughness={0.05}
              clearcoat={1}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* Glass filter vessel */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 1.6, 56, 1, true]} />
        <meshPhysicalMaterial
          color="#e2f4ff"
          transparent
          opacity={0.2}
          roughness={0.04}
          clearcoat={1}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Steel vessel rings */}
      <mesh castShadow receiveShadow position={[0, 0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.565, 0.035, 12, 64]} />
        <meshStandardMaterial color="#59626c" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, -0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.565, 0.04, 12, 64]} />
        <meshStandardMaterial color="#59626c" metalness={0.9} roughness={0.25} />
      </mesh>
    </Spin>
  );
}

/* -------------------------------------------------------------------------- */
/*                          7. Steel & Ferroalloys                            */
/* -------------------------------------------------------------------------- */

function SteelScene() {
  const beamGeom = useMemo(() => {
    const w = 0.5;
    const h = 0.56;
    const tf = 0.08;
    const tw = 0.08;
    const s = new THREE.Shape();
    s.moveTo(-w / 2, -h / 2);
    s.lineTo(w / 2, -h / 2);
    s.lineTo(w / 2, -h / 2 + tf);
    s.lineTo(tw / 2, -h / 2 + tf);
    s.lineTo(tw / 2, h / 2 - tf);
    s.lineTo(w / 2, h / 2 - tf);
    s.lineTo(w / 2, h / 2);
    s.lineTo(-w / 2, h / 2);
    s.lineTo(-w / 2, h / 2 - tf);
    s.lineTo(-tw / 2, h / 2 - tf);
    s.lineTo(-tw / 2, -h / 2 + tf);
    s.lineTo(-w / 2, -h / 2 + tf);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 1.7,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    g.center();
    return g;
  }, []);
  useEffect(() => () => beamGeom.dispose(), [beamGeom]);

  const ingotMat = useRef<THREE.MeshStandardMaterial>(null);
  const sparks = useRef<THREE.Group>(null);
  const sparkData = useMemo(() => {
    const r = seeded(3301);
    return Array.from({ length: 16 }).map(() => ({
      vx: (r() - 0.5) * 1.6,
      vz: (r() - 0.5) * 1.2,
      vy: 0.9 + r() * 0.8,
      o: r(),
    }));
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ingotMat.current) {
      ingotMat.current.emissiveIntensity = 1.6 + Math.sin(t * 3) * 0.5;
    }
    sparks.current?.children.forEach((c, i) => {
      const d = sparkData[i];
      if (!d) return;
      const p = (t * 0.7 + d.o) % 1;
      const tt = p * 0.9;
      c.position.set(d.vx * tt, 0.36 + d.vy * tt - 1.6 * tt * tt, d.vz * tt);
      const s = Math.max(0.001, 1 - p);
      c.scale.set(s, s, s);
    });
  });

  return (
    <group position={[0, -0.05, 0]}>
      <Spin speed={0.32}>
        {/* Two base I-beams */}
        <mesh castShadow receiveShadow geometry={beamGeom} position={[-0.3, -0.57, 0]}>
          <meshStandardMaterial color="#a9b2bb" metalness={1} roughness={0.32} />
        </mesh>
        <mesh castShadow receiveShadow geometry={beamGeom} position={[0.3, -0.57, 0]}>
          <meshStandardMaterial color="#99a2ab" metalness={1} roughness={0.38} />
        </mesh>
        {/* Crossing top I-beam */}
        <mesh castShadow receiveShadow geometry={beamGeom} position={[0, -0.01, 0]} rotation={[0, Math.PI / 2, 0]}>
          <meshStandardMaterial color="#b6bfc7" metalness={1} roughness={0.26} />
        </mesh>
        {/* Glowing molten ferroalloy ingot */}
        <mesh castShadow receiveShadow position={[0, 0.38, 0]}>
          <boxGeometry args={[0.5, 0.2, 0.3]} />
          <meshStandardMaterial
            ref={ingotMat}
            color="#ff8a2a"
            emissive="#ff5a0a"
            emissiveIntensity={1.8}
            roughness={0.4}
            toneMapped={false}
          />
        </mesh>
      </Spin>

      {/* Hot sparks */}
      <group ref={sparks}>
        {sparkData.map((_, i) => (
          <mesh castShadow receiveShadow key={i}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshBasicMaterial color="#ffc46b" toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                            Scene registry + card                           */
/* -------------------------------------------------------------------------- */

const SCENES: Record<string, () => ReactNode> = {
  battery: () => <BatteryScene />,
  "glass-ceramics": () => <CeramicScene />,
  "optimizing-health": () => <HealthScene />,
  agriculture: () => <AgricultureScene />,
  "animal-nutrition": () => <AnimalNutritionScene />,
  "water-treatment": () => <WaterScene />,
  "steel-ferroalloys": () => <SteelScene />,
};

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
    // Swallow WebGL errors so the page never crashes — fallback image is shown instead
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

  const renderScene = SCENES[id] ?? SCENES.battery;

  return (
    <div
      ref={wrapRef}
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 50% 38%, ${accentTo} 0%, ${accentFrom} 72%, #0f1215 100%)`,
      }}
    >
      {/* Subtle studio floor glow */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />

      {(!supported || contextLost) && fallback}

      {supported && !contextLost && mountScene && (
        <SceneErrorBoundary fallback={fallback}>
          <Canvas
            shadows
            dpr={[1, 1.5]}
            frameloop={inView ? "always" : "never"}
            camera={{ position: [0, 0.75, 4.3], fov: 34 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            style={{ position: "absolute", inset: 0 }}
            onCreated={({ camera, gl }) => {
              camera.lookAt(0, -0.12, 0);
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
            <StudioReflections />
            <SceneLights />
            {renderScene()}
            <ContactShadows
              position={[0, -0.92, 0]}
              opacity={0.55}
              scale={5}
              blur={2.4}
              far={2.2}
              resolution={256}
              color="#000000"
            />
          </Canvas>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
