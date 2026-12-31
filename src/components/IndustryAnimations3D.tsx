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
/*          5. Animal Nutrition — Cow, Sheep, Hen & Fish 3D Diorama           */
/* -------------------------------------------------------------------------- */

function Cow3D() {
  const headRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (headRef.current) {
      // Gentle grazing / chewing nod toward center feed bowl
      headRef.current.rotation.z = -0.22 + Math.sin(t * 2.4) * 0.18;
      headRef.current.rotation.y = Math.sin(t * 1.3) * 0.1;
    }
    if (tailRef.current) {
      tailRef.current.rotation.x = Math.sin(t * 4.2) * 0.28;
    }
  });

  return (
    <group scale={0.78}>
      {/* Cream-white dairy body */}
      <mesh castShadow receiveShadow position={[0, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.21, 0.34, 10, 18]} />
        <meshStandardMaterial color="#f6f4ee" roughness={0.68} />
      </mesh>
      {/* Black dairy patches */}
      <mesh castShadow position={[0.04, 0.54, 0.13]} scale={[0.14, 0.1, 0.09]}>
        <sphereGeometry args={[1, 14, 12]} />
        <meshStandardMaterial color="#202428" roughness={0.75} />
      </mesh>
      <mesh castShadow position={[-0.12, 0.48, -0.14]} scale={[0.13, 0.11, 0.08]}>
        <sphereGeometry args={[1, 14, 12]} />
        <meshStandardMaterial color="#202428" roughness={0.75} />
      </mesh>

      {/* 4 Legs + Dark Hooves */}
      {(
        [
          [0.18, 0.16, 0.11],
          [0.18, 0.16, -0.11],
          [-0.18, 0.16, 0.11],
          [-0.18, 0.16, -0.11],
        ] as [number, number, number][]
      ).map((lp, idx) => (
        <group key={idx} position={lp}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.042, 0.036, 0.32, 10]} />
            <meshStandardMaterial color="#f2efe8" roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.038, 0.04, 0.05, 10]} />
            <meshStandardMaterial color="#262a2e" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Swishing Tail */}
      <mesh ref={tailRef} position={[-0.36, 0.44, 0]} rotation={[0, 0, -0.35]}>
        <cylinderGeometry args={[0.015, 0.022, 0.26, 8]} />
        <meshStandardMaterial color="#23272b" roughness={0.75} />
      </mesh>

      {/* Articulated Cow Head */}
      <group ref={headRef} position={[0.32, 0.54, 0]}>
        <mesh castShadow receiveShadow position={[0.1, 0.02, 0]} scale={[1.15, 0.95, 0.9]}>
          <sphereGeometry args={[0.145, 18, 16]} />
          <meshStandardMaterial color="#f6f4ee" roughness={0.65} />
        </mesh>
        {/* Forehead dark spot */}
        <mesh position={[0.08, 0.12, 0.05]} scale={[0.07, 0.045, 0.06]}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshStandardMaterial color="#202428" roughness={0.75} />
        </mesh>
        {/* Pink Snout */}
        <mesh castShadow position={[0.22, -0.03, 0]} scale={[0.75, 0.65, 0.88]}>
          <sphereGeometry args={[0.11, 16, 14]} />
          <meshPhysicalMaterial color="#f3b2be" roughness={0.45} clearcoat={0.4} />
        </mesh>
        {/* Shiny Eyes */}
        <mesh position={[0.16, 0.06, 0.1]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshPhysicalMaterial color="#111417" roughness={0.1} clearcoat={1} />
        </mesh>
        <mesh position={[0.16, 0.06, -0.1]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshPhysicalMaterial color="#111417" roughness={0.1} clearcoat={1} />
        </mesh>
        {/* Little Ivory Horns */}
        <mesh position={[0.05, 0.16, 0.09]} rotation={[0.35, 0, -0.2]}>
          <coneGeometry args={[0.024, 0.09, 10]} />
          <meshStandardMaterial color="#e7dec8" roughness={0.35} />
        </mesh>
        <mesh position={[0.05, 0.16, -0.09]} rotation={[-0.35, 0, -0.2]}>
          <coneGeometry args={[0.024, 0.09, 10]} />
          <meshStandardMaterial color="#e7dec8" roughness={0.35} />
        </mesh>
        {/* Ears */}
        <mesh position={[0.04, 0.08, 0.15]} rotation={[0.5, 0, 0]} scale={[0.5, 0.25, 1]}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color="#23272b" roughness={0.75} />
        </mesh>
        <mesh position={[0.04, 0.08, -0.15]} rotation={[-0.5, 0, 0]} scale={[0.5, 0.25, 1]}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color="#23272b" roughness={0.75} />
        </mesh>
      </group>
    </group>
  );
}

const WOOL_PUFFS: [number, number, number, number][] = [
  [0, 0.4, 0, 0.23],
  [0.14, 0.42, 0.07, 0.17],
  [0.14, 0.42, -0.07, 0.17],
  [-0.14, 0.41, 0.07, 0.17],
  [-0.14, 0.41, -0.07, 0.17],
  [0, 0.51, 0, 0.18],
  [-0.22, 0.39, 0, 0.14],
];

function Sheep3D() {
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (bodyRef.current) {
      // Cozy gentle wool-bounce
      bodyRef.current.position.y = Math.abs(Math.sin(t * 2.8)) * 0.045;
    }
    if (headRef.current) {
      headRef.current.rotation.z = -0.15 + Math.sin(t * 3.2 + 1) * 0.14;
    }
  });

  return (
    <group ref={bodyRef} scale={0.78}>
      {/* Fluffy Matte Wool Cloud Coat (high roughness = soft wool!) */}
      {WOOL_PUFFS.map(([x, y, z, r], idx) => (
        <mesh castShadow receiveShadow key={idx} position={[x, y, z]}>
          <sphereGeometry args={[r, 16, 14]} />
          <meshStandardMaterial color="#faf8f2" roughness={0.96} metalness={0} />
        </mesh>
      ))}

      {/* 4 Dark Charcoal Stubby Legs */}
      {(
        [
          [0.13, 0.14, 0.09],
          [0.13, 0.14, -0.09],
          [-0.13, 0.14, 0.09],
          [-0.13, 0.14, -0.09],
        ] as [number, number, number][]
      ).map((lp, idx) => (
        <mesh castShadow key={idx} position={lp}>
          <cylinderGeometry args={[0.035, 0.03, 0.28, 10]} />
          <meshStandardMaterial color="#272b31" roughness={0.75} />
        </mesh>
      ))}

      {/* Dark Charcoal Face + Wool Tuft Crown */}
      <group ref={headRef} position={[0.26, 0.46, 0]}>
        <mesh castShadow position={[0.06, 0, 0]} scale={[1.15, 0.92, 0.85]}>
          <sphereGeometry args={[0.12, 16, 14]} />
          <meshStandardMaterial color="#272b31" roughness={0.68} />
        </mesh>
        {/* Fluffy forehead wool cap */}
        <mesh castShadow position={[0.02, 0.1, 0]}>
          <sphereGeometry args={[0.085, 12, 10]} />
          <meshStandardMaterial color="#faf8f2" roughness={0.96} />
        </mesh>
        {/* Floppy Ears */}
        <mesh position={[0.02, 0.03, 0.12]} rotation={[0.6, 0, 0]} scale={[0.45, 0.25, 1]}>
          <sphereGeometry args={[0.065, 10, 10]} />
          <meshStandardMaterial color="#272b31" roughness={0.7} />
        </mesh>
        <mesh position={[0.02, 0.03, -0.12]} rotation={[-0.6, 0, 0]} scale={[0.45, 0.25, 1]}>
          <sphereGeometry args={[0.065, 10, 10]} />
          <meshStandardMaterial color="#272b31" roughness={0.7} />
        </mesh>
        {/* Bright Eyes */}
        <mesh position={[0.13, 0.03, 0.075]}>
          <sphereGeometry args={[0.02, 10, 10]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.13, 0.03, -0.075]}>
          <sphereGeometry args={[0.02, 10, 10]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
    </group>
  );
}

function Hen3D() {
  const peckRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (peckRef.current) {
      // Rhythmic poultry pecking motion!
      const peck = Math.pow(Math.max(0, Math.sin(t * 5.2)), 3);
      peckRef.current.rotation.z = -peck * 0.52;
    }
  });

  return (
    <group scale={0.78}>
      {/* Pivot at feet so entire upper body & head peck smoothly */}
      <group ref={peckRef} position={[0, 0.14, 0]}>
        {/* Plump Feathered Body */}
        <mesh castShadow receiveShadow position={[0, 0.14, 0]} scale={[1.18, 0.95, 0.88]}>
          <sphereGeometry args={[0.17, 18, 16]} />
          <meshStandardMaterial color="#f5e3c3" roughness={0.62} />
        </mesh>
        {/* Warm Golden Wing Feathers */}
        <mesh castShadow position={[0, 0.14, 0.14]} scale={[0.8, 0.55, 0.25]}>
          <sphereGeometry args={[0.15, 12, 10]} />
          <meshStandardMaterial color="#df9548" roughness={0.65} />
        </mesh>
        <mesh castShadow position={[0, 0.14, -0.14]} scale={[0.8, 0.55, 0.25]}>
          <sphereGeometry args={[0.15, 12, 10]} />
          <meshStandardMaterial color="#df9548" roughness={0.65} />
        </mesh>
        {/* Tail Plume */}
        <mesh castShadow position={[-0.19, 0.24, 0]} rotation={[0, 0, 0.55]} scale={[0.8, 1.1, 0.45]}>
          <coneGeometry args={[0.09, 0.18, 10]} />
          <meshStandardMaterial color="#c97932" roughness={0.68} />
        </mesh>
        {/* Head */}
        <mesh castShadow position={[0.16, 0.28, 0]}>
          <sphereGeometry args={[0.095, 16, 14]} />
          <meshStandardMaterial color="#f8ebd4" roughness={0.6} />
        </mesh>
        {/* Bright Red Comb */}
        <mesh castShadow position={[0.16, 0.38, 0]} scale={[1.3, 0.85, 0.35]}>
          <sphereGeometry args={[0.052, 12, 10]} />
          <meshPhysicalMaterial color="#dc2626" roughness={0.35} clearcoat={0.5} />
        </mesh>
        {/* Red Wattle */}
        <mesh position={[0.22, 0.21, 0]}>
          <sphereGeometry args={[0.028, 10, 10]} />
          <meshPhysicalMaterial color="#dc2626" roughness={0.35} />
        </mesh>
        {/* Golden Beak */}
        <mesh position={[0.265, 0.27, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.032, 0.08, 10]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.35} />
        </mesh>
        {/* Eyes */}
        <mesh position={[0.2, 0.3, 0.068]}>
          <sphereGeometry args={[0.016, 8, 8]} />
          <meshBasicMaterial color="#111417" />
        </mesh>
        <mesh position={[0.2, 0.3, -0.068]}>
          <sphereGeometry args={[0.016, 8, 8]} />
          <meshBasicMaterial color="#111417" />
        </mesh>
      </group>

      {/* Orange Legs */}
      <mesh position={[0.02, 0.07, 0.05]}>
        <cylinderGeometry args={[0.016, 0.016, 0.14, 8]} />
        <meshStandardMaterial color="#ea8c1e" roughness={0.5} />
      </mesh>
      <mesh position={[0.02, 0.07, -0.05]}>
        <cylinderGeometry args={[0.016, 0.016, 0.14, 8]} />
        <meshStandardMaterial color="#ea8c1e" roughness={0.5} />
      </mesh>
    </group>
  );
}

function Fish3D() {
  const swimRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (swimRef.current) {
      // Smooth swimming glide & gentle roll above the aquaculture water pool
      swimRef.current.position.y = 0.22 + Math.sin(t * 2.6) * 0.045;
      swimRef.current.position.x = Math.sin(t * 1.4) * 0.06;
      swimRef.current.rotation.y = Math.cos(t * 1.4) * 0.22;
    }
    if (tailRef.current) {
      // Rapid realistic tail-fin wag
      tailRef.current.rotation.y = Math.sin(t * 11) * 0.42;
    }
  });

  return (
    <group>
      {/* Translucent Crystal-Blue Aquaculture Water Pool */}
      <mesh receiveShadow position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.36, 0.39, 0.09, 32]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          transparent
          opacity={0.52}
          roughness={0.06}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>

      {/* Glossy Wet Aquaculture Fish */}
      <group ref={swimRef} position={[0, 0.22, 0]} scale={0.85}>
        {/* Sleek Metallic Coral-Gold Body */}
        <mesh castShadow receiveShadow scale={[1.55, 0.85, 0.52]}>
          <sphereGeometry args={[0.15, 20, 16]} />
          <meshPhysicalMaterial
            color="#ff7838"
            metalness={0.3}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>
        {/* Iridescent Silver Belly Accent */}
        <mesh position={[0.02, -0.04, 0]} scale={[1.25, 0.45, 0.48]}>
          <sphereGeometry args={[0.13, 16, 12]} />
          <meshPhysicalMaterial color="#eef6ff" metalness={0.55} roughness={0.16} clearcoat={1} />
        </mesh>
        {/* Dorsal Fin */}
        <mesh position={[-0.02, 0.13, 0]} rotation={[0, 0, 0.35]} scale={[1.1, 0.9, 0.22]}>
          <coneGeometry args={[0.065, 0.11, 8]} />
          <meshPhysicalMaterial color="#ff5719" roughness={0.2} clearcoat={1} />
        </mesh>
        {/* Wagging Tail Fin */}
        <mesh
          ref={tailRef}
          position={[-0.24, 0, 0]}
          rotation={[0, 0, -Math.PI / 2]}
          scale={[1, 1.1, 0.22]}
        >
          <coneGeometry args={[0.11, 0.14, 10]} />
          <meshPhysicalMaterial color="#ff5719" roughness={0.18} clearcoat={1} />
        </mesh>
        {/* Glossy Eyes */}
        <mesh position={[0.16, 0.03, 0.055]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshBasicMaterial color="#0b1015" />
        </mesh>
        <mesh position={[0.16, 0.03, -0.055]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshBasicMaterial color="#0b1015" />
        </mesh>
      </group>
    </group>
  );
}

function AnimalNutritionScene() {
  const bowlGeom = useMemo(() => {
    const pts = [
      [0.001, 0],
      [0.34, 0],
      [0.46, 0.2],
      [0.42, 0.22],
      [0.31, 0.05],
      [0.001, 0.05],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 48);
  }, []);
  useEffect(() => () => bowlGeom.dispose(), [bowlGeom]);

  const pile = useMemo(() => {
    const r = seeded(9031);
    return Array.from({ length: 22 }).map(() => {
      const a = r() * Math.PI * 2;
      const rad = Math.sqrt(r()) * 0.3;
      return {
        p: [Math.cos(a) * rad, 0.08 + (0.34 - rad) * 0.3 + r() * 0.03, Math.sin(a) * rad] as [
          number,
          number,
          number
        ],
        rot: [r() * 3, r() * 3, r() * 3] as [number, number, number],
      };
    });
  }, []);

  const sparks = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    sparks.current?.children.forEach((c, i) => {
      const p = (t * 0.38 + i / 8) % 1;
      const ang = i * ((Math.PI * 2) / 8) + t * 0.5;
      const rad = 0.22 + p * 0.65;
      c.position.set(Math.cos(ang) * rad, 0.18 + p * 0.75, Math.sin(ang) * rad);
      const s = Math.sin(p * Math.PI) * 0.038;
      c.scale.set(s, s, s);
    });
  });

  return (
    <group position={[0, -0.86, 0]}>
      <Spin speed={0.34}>
        {/* Lush Circular Pasture Turntable Island */}
        <mesh receiveShadow position={[0, -0.04, 0]}>
          <cylinderGeometry args={[1.32, 1.38, 0.09, 56]} />
          <meshStandardMaterial color="#3c6e22" roughness={0.92} />
        </mesh>

        {/* Central Polished Steel MnO Trace-Mineral Feed Bowl */}
        <mesh castShadow receiveShadow geometry={bowlGeom} position={[0, 0.01, 0]}>
          <meshPhysicalMaterial
            color="#cfd8df"
            metalness={0.9}
            roughness={0.2}
            clearcoat={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Roasted MnO Feed Premix Pellets */}
        {pile.map((pl, i) => (
          <mesh castShadow key={i} position={pl.p} rotation={pl.rot}>
            <cylinderGeometry args={[0.028, 0.028, 0.065, 8]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? "#6b4a2e" : "#8d5c33"}
              roughness={0.85}
            />
          </mesh>
        ))}

        {/* 1. COW (Back-Left, facing center feed bowl) */}
        <group position={[-0.76, 0.01, -0.34]} rotation={[0, -0.42, 0]}>
          <Cow3D />
        </group>

        {/* 2. SHEEP (Back-Right, facing center feed bowl) */}
        <group position={[0.76, 0.01, -0.34]} rotation={[0, Math.PI + 0.42, 0]}>
          <Sheep3D />
        </group>

        {/* 3. HEN (Front-Left, pecking toward feed grains) */}
        <group position={[-0.58, 0.01, 0.62]} rotation={[0, 0.72, 0]}>
          <Hen3D />
        </group>

        {/* 4. FISH (Front-Right, swimming in translucent aquaculture pond) */}
        <group position={[0.58, 0.01, 0.58]} rotation={[0, -2.35, 0]}>
          <Fish3D />
        </group>

        {/* Glowing Bioavailable Nutrient Particles radiating to all 4 animals */}
        <group ref={sparks}>
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh key={i}>
              <sphereGeometry args={[1, 10, 10]} />
              <meshBasicMaterial color={LIME} toneMapped={false} />
            </mesh>
          ))}
        </group>
      </Spin>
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
