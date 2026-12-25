"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type RobotMood = "idle" | "dragging" | "falling" | "happy" | "flying" | "tapping";

interface SceneProps {
  mood: RobotMood;
  lookTargetRef: React.MutableRefObject<{ x: number; y: number }>;
  flightTiltRef: React.MutableRefObject<number>;
  isBlinking: boolean;
  onReady?: () => void;
  onContextLost?: () => void;
}

function CuteRobotMesh({
  mood,
  lookTargetRef,
  flightTiltRef,
  isBlinking,
}: Omit<SceneProps, "onReady" | "onContextLost">) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const eyesRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const chestCoreRef = useRef<THREE.MeshStandardMaterial>(null);
  const leftFlameRef = useRef<THREE.Group>(null);
  const rightFlameRef = useRef<THREE.Group>(null);
  const tapGlowRef = useRef<THREE.Mesh>(null);

  const fallClockRef = useRef(0);
  const tapClockRef = useRef(0);
  const prevMoodRef = useRef<RobotMood>("idle");

  // Curved cute horn geometry
  const hornGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.08, 0.14, 0.01),
      new THREE.Vector3(0.11, 0.28, -0.02),
    ]);
    return new THREE.TubeGeometry(curve, 12, 0.052, 10, false);
  }, []);

  // Happy ^ eye arc geometry
  const happyArcGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.085, -0.025, 0),
      new THREE.Vector3(0, 0.045, 0),
      new THREE.Vector3(0.085, -0.025, 0),
    ]);
    return new THREE.TubeGeometry(curve, 10, 0.022, 8, false);
  }, []);

  // Lightweight high-gloss PBR materials (no heavy PMREM needed!)
  const shellMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f5f8f3",
        roughness: 0.2,
        metalness: 0.06,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
      }),
    []
  );

  const darkMetalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#2b333d",
        metalness: 0.72,
        roughness: 0.26,
      }),
    []
  );

  const visorMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#070e13",
        roughness: 0.08,
        metalness: 0.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
    []
  );

  const limeGlowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#b7ff42",
        emissive: "#84D00B",
        emissiveIntensity: 2.2,
        roughness: 0.15,
        toneMapped: false,
      }),
    []
  );

  const pupilMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#0d1f05",
        roughness: 0.1,
        metalness: 0.15,
        clearcoat: 1.0,
      }),
    []
  );

  const blushMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#ff6b98",
        emissive: "#ff4f86",
        emissiveIntensity: 0.85,
        transparent: true,
        opacity: 0.72,
      }),
    []
  );

  const flameOuterMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#84D00B",
        transparent: true,
        opacity: 0.85,
      }),
    []
  );

  const flameCoreMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#f4ffba",
        transparent: true,
        opacity: 0.98,
      }),
    []
  );

  useEffect(() => {
    return () => {
      hornGeom.dispose();
      happyArcGeom.dispose();
      shellMat.dispose();
      darkMetalMat.dispose();
      visorMat.dispose();
      limeGlowMat.dispose();
      pupilMat.dispose();
      blushMat.dispose();
      flameOuterMat.dispose();
      flameCoreMat.dispose();
    };
  }, [
    hornGeom,
    happyArcGeom,
    shellMat,
    darkMetalMat,
    visorMat,
    limeGlowMat,
    pupilMat,
    blushMat,
    flameOuterMat,
    flameCoreMat,
  ]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (mood !== prevMoodRef.current) {
      if (mood === "falling") fallClockRef.current = 0;
      if (mood === "tapping") tapClockRef.current = 0;
      prevMoodRef.current = mood;
    }

    const root = rootRef.current;
    const head = headRef.current;
    const eyes = eyesRef.current;
    const lArm = leftArmRef.current;
    const rArm = rightArmRef.current;

    if (!root || !head || !eyes || !lArm || !rArm) return;

    // 1. Body motion by mood
    if (mood === "falling") {
      fallClockRef.current += dt;
      const p = Math.min(1, fallClockRef.current / 0.64);
      let rx = 0;
      let rz = 0;
      let py = 0;
      if (p < 0.42) {
        const k = p / 0.42;
        const ease = 1 - Math.pow(1 - k, 3);
        rx = -1.15 * ease;
        rz = -0.22 * ease;
        py = -0.16 * ease;
      } else if (p < 0.68) {
        const k = (p - 0.42) / 0.26;
        rx = -1.15 + Math.sin(k * Math.PI) * 0.14;
        rz = -0.22 + k * 0.08;
        py = -0.16;
      } else {
        const k = (p - 0.68) / 0.32;
        const ease = 1 - Math.pow(1 - k, 3);
        rx = -1.15 * (1 - ease) + Math.sin(k * Math.PI) * 0.16;
        rz = -0.14 * (1 - ease);
        py = -0.16 * (1 - ease) + Math.sin(k * Math.PI) * 0.07;
      }
      root.rotation.x = rx;
      root.rotation.z = rz;
      root.position.y = py - 0.12;
    } else if (mood === "flying") {
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, 0.22, 0.18);
      root.rotation.z = THREE.MathUtils.lerp(
        root.rotation.z,
        flightTiltRef.current,
        0.18
      );
      root.position.y = THREE.MathUtils.lerp(
        root.position.y,
        0.06 + Math.sin(t * 28) * 0.02,
        0.25
      );
    } else if (mood === "tapping") {
      tapClockRef.current += dt;
      // Keep body slightly lower & angled back so ONLY the raised hand taps the header link (never the face!)
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, -0.06, 0.25);
      root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, -0.14, 0.25);
      root.position.y = THREE.MathUtils.lerp(root.position.y, -0.18, 0.25);
    } else if (mood === "dragging") {
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, 0.12, 0.14);
      root.rotation.z = THREE.MathUtils.lerp(
        root.rotation.z,
        Math.sin(t * 9) * 0.12,
        0.18
      );
      root.position.y = THREE.MathUtils.lerp(root.position.y, 0.04, 0.15);
    } else {
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, 0, 0.12);
      root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, 0, 0.12);
      root.position.y = -0.12 + Math.sin(t * 2.2) * 0.05;
    }

    // 2. 3D Cursor-Tracking Head & Eyes
    const lx = lookTargetRef.current.x;
    const ly = lookTargetRef.current.y;

    const targetHeadY =
      mood === "falling" ? 0 : mood === "tapping" ? 0.34 : lx * 0.5;
    const targetHeadX =
      mood === "falling" ? -0.25 : mood === "tapping" ? -0.36 : ly * 0.32;
    head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, targetHeadY, 0.16);
    head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, targetHeadX, 0.16);

    root.rotation.y = THREE.MathUtils.lerp(
      root.rotation.y,
      mood === "tapping" ? 0.24 : lx * 0.16,
      0.12
    );

    const targetEyeX = mood === "falling" ? 0 : mood === "tapping" ? 0.05 : lx * 0.07;
    const targetEyeY = mood === "falling" ? 0 : mood === "tapping" ? 0.045 : -ly * 0.048;
    eyes.position.x = THREE.MathUtils.lerp(eyes.position.x, targetEyeX, 0.22);
    eyes.position.y = THREE.MathUtils.lerp(eyes.position.y, targetEyeY, 0.22);

    const targetScaleY = isBlinking && mood === "idle" ? 0.12 : 1;
    eyes.scale.y = THREE.MathUtils.lerp(eyes.scale.y, targetScaleY, 0.42);

    // 3. Expressive 3D Arms — Clear Hand-Tap Motion when clicking header!
    if (mood === "tapping") {
      // Clear poke/press bounce with extended right arm reaching UP-RIGHT to click the header!
      const poke = Math.sin(Math.min(1, tapClockRef.current / 0.36) * Math.PI);
      lArm.rotation.z = THREE.MathUtils.lerp(lArm.rotation.z, -0.3, 0.25);
      lArm.rotation.x = THREE.MathUtils.lerp(lArm.rotation.x, 0.1, 0.25);
      rArm.rotation.z = THREE.MathUtils.lerp(rArm.rotation.z, 2.55 + poke * 0.28, 0.42);
      rArm.rotation.x = THREE.MathUtils.lerp(rArm.rotation.x, -0.22 - poke * 0.35, 0.42);
      rArm.position.y = THREE.MathUtils.lerp(rArm.position.y, -0.06 + poke * 0.16, 0.42);
    } else {
      const targetArmZ =
        mood === "falling"
          ? 1.35
          : mood === "flying"
          ? -0.28
          : mood === "happy"
          ? 0.85 + Math.sin(t * 10) * 0.2
          : mood === "dragging"
          ? 0.55
          : 0.18 + Math.sin(t * 2.2 + 0.5) * 0.06;

      lArm.rotation.z = THREE.MathUtils.lerp(lArm.rotation.z, -targetArmZ, 0.18);
      rArm.rotation.z = THREE.MathUtils.lerp(rArm.rotation.z, targetArmZ, 0.18);
      lArm.rotation.x = THREE.MathUtils.lerp(lArm.rotation.x, mood === "flying" ? 0.45 : 0, 0.18);
      rArm.rotation.x = THREE.MathUtils.lerp(rArm.rotation.x, mood === "flying" ? 0.45 : 0, 0.18);
      rArm.position.y = THREE.MathUtils.lerp(rArm.position.y, -0.16, 0.18);
    }

    // Glowing fingertip indicator when tapping!
    if (tapGlowRef.current) {
      tapGlowRef.current.visible = mood === "tapping";
      const s = 1 + Math.sin(t * 24) * 0.25;
      tapGlowRef.current.scale.set(s, s, s);
    }

    // 4. Jet Booster Flame Flicker
    const boostersActive = mood === "flying" || mood === "tapping";
    const flicker = 0.82 + Math.sin(t * 54) * 0.18 + Math.cos(t * 37) * 0.12;
    const targetScaleYFlame = boostersActive
      ? mood === "flying"
        ? 1.25 * flicker
        : 0.58 * flicker
      : 0.001;
    const targetScaleXZFlame = boostersActive
      ? mood === "flying"
        ? 1.05
        : 0.7
      : 0.001;

    if (leftFlameRef.current && rightFlameRef.current) {
      leftFlameRef.current.visible = boostersActive;
      rightFlameRef.current.visible = boostersActive;
      leftFlameRef.current.scale.set(targetScaleXZFlame, targetScaleYFlame, targetScaleXZFlame);
      rightFlameRef.current.scale.set(
        targetScaleXZFlame,
        targetScaleYFlame * (0.94 + Math.sin(t * 49) * 0.08),
        targetScaleXZFlame
      );
    }

    // 5. Chest Core LED Pulse
    if (chestCoreRef.current) {
      chestCoreRef.current.emissiveIntensity =
        mood === "flying" || mood === "tapping" ? 3.0 : 1.6 + Math.sin(t * 3.2) * 0.6;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.12, 0]}>
      {/* ================= 3D HEAD ================= */}
      <group ref={headRef} position={[0, 0.52, 0]}>
        <mesh material={shellMat} scale={[1.14, 0.9, 0.94]}>
          <sphereGeometry args={[0.56, 32, 28]} />
        </mesh>

        {/* Cute Metallic Horns */}
        <mesh
          geometry={hornGeom}
          material={darkMetalMat}
          position={[-0.36, 0.36, 0.02]}
          rotation={[0, Math.PI, 0.18]}
        />
        <mesh
          geometry={hornGeom}
          material={darkMetalMat}
          position={[0.36, 0.36, 0.02]}
          rotation={[0, 0, -0.18]}
        />

        {/* Ear Pods */}
        <mesh
          material={darkMetalMat}
          position={[-0.63, -0.02, 0]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.14, 0.15, 0.09, 20]} />
        </mesh>
        <mesh
          material={darkMetalMat}
          position={[0.63, -0.02, 0]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.14, 0.15, 0.09, 20]} />
        </mesh>

        {/* Curved Obsidian Visor */}
        <mesh
          material={visorMat}
          position={[0, -0.01, 0.2]}
          scale={[1.05, 0.72, 0.72]}
        >
          <sphereGeometry args={[0.5, 32, 24]} />
        </mesh>

        {/* Eyes Group */}
        <group ref={eyesRef} position={[0, 0, 0.56]}>
          {mood === "falling" ? (
            <group>
              <mesh material={limeGlowMat} position={[-0.2, 0.035, 0]} rotation={[0, 0, -0.45]}>
                <boxGeometry args={[0.15, 0.036, 0.025]} />
              </mesh>
              <mesh material={limeGlowMat} position={[-0.2, -0.035, 0]} rotation={[0, 0, 0.45]}>
                <boxGeometry args={[0.15, 0.036, 0.025]} />
              </mesh>
              <mesh material={limeGlowMat} position={[0.2, 0.035, 0]} rotation={[0, 0, 0.45]}>
                <boxGeometry args={[0.15, 0.036, 0.025]} />
              </mesh>
              <mesh material={limeGlowMat} position={[0.2, -0.035, 0]} rotation={[0, 0, -0.45]}>
                <boxGeometry args={[0.15, 0.036, 0.025]} />
              </mesh>
              <mesh material={blushMat} position={[-0.3, -0.12, -0.03]}>
                <sphereGeometry args={[0.045, 14, 12]} />
              </mesh>
              <mesh material={blushMat} position={[0.3, -0.12, -0.03]}>
                <sphereGeometry args={[0.045, 14, 12]} />
              </mesh>
            </group>
          ) : mood === "happy" ? (
            <group>
              <mesh geometry={happyArcGeom} material={limeGlowMat} position={[-0.2, 0.01, 0]} />
              <mesh geometry={happyArcGeom} material={limeGlowMat} position={[0.2, 0.01, 0]} />
              <mesh material={blushMat} position={[-0.3, -0.11, -0.03]}>
                <sphereGeometry args={[0.042, 14, 12]} />
              </mesh>
              <mesh material={blushMat} position={[0.3, -0.11, -0.03]}>
                <sphereGeometry args={[0.042, 14, 12]} />
              </mesh>
            </group>
          ) : (
            <group>
              <group position={[-0.2, 0, -0.01]} rotation={[0, -0.18, 0]}>
                <mesh material={limeGlowMat} scale={mood === "dragging" ? 1.12 : 1}>
                  <torusGeometry args={[0.11, 0.028, 14, 28]} />
                </mesh>
                <mesh material={pupilMat} position={[0, 0, -0.01]}>
                  <sphereGeometry args={[0.095, 18, 18]} />
                </mesh>
                <mesh position={[-0.03, 0.035, 0.085]}>
                  <sphereGeometry args={[0.024, 10, 10]} />
                  <meshBasicMaterial color="#ebffbe" />
                </mesh>
              </group>

              <group position={[0.2, 0, -0.01]} rotation={[0, 0.18, 0]}>
                <mesh material={limeGlowMat} scale={mood === "dragging" ? 1.12 : 1}>
                  <torusGeometry args={[0.11, 0.028, 14, 28]} />
                </mesh>
                <mesh material={pupilMat} position={[0, 0, -0.01]}>
                  <sphereGeometry args={[0.095, 18, 18]} />
                </mesh>
                <mesh position={[-0.03, 0.035, 0.085]}>
                  <sphereGeometry args={[0.024, 10, 10]} />
                  <meshBasicMaterial color="#ebffbe" />
                </mesh>
              </group>
            </group>
          )}
        </group>
      </group>

      {/* ================= NECK & TORSO ================= */}
      <mesh material={darkMetalMat} position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.17, 0.2, 0.14, 20]} />
      </mesh>

      <mesh material={shellMat} position={[0, -0.34, 0]} scale={[1.05, 0.94, 0.92]}>
        <sphereGeometry args={[0.42, 28, 24]} />
      </mesh>

      <mesh material={darkMetalMat} position={[0, -0.14, 0.31]} rotation={[0.35, 0, 0]}>
        <torusGeometry args={[0.12, 0.022, 10, 20]} />
      </mesh>

      <mesh position={[0, -0.14, 0.34]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial
          ref={chestCoreRef}
          color="#c8ff62"
          emissive="#84D00B"
          emissiveIntensity={2.0}
          roughness={0.15}
          toneMapped={false}
        />
      </mesh>

      {/* ================= ARTICULATED 3D ARMS ================= */}
      <group ref={leftArmRef} position={[-0.45, -0.16, 0]}>
        <mesh material={darkMetalMat}>
          <sphereGeometry args={[0.095, 14, 14]} />
        </mesh>
        <mesh material={shellMat} position={[-0.07, -0.2, 0]} rotation={[0, 0, -0.15]}>
          <capsuleGeometry args={[0.1, 0.22, 10, 16]} />
        </mesh>
        <mesh material={darkMetalMat} position={[-0.1, -0.38, 0]}>
          <sphereGeometry args={[0.068, 14, 14]} />
        </mesh>
      </group>

      <group ref={rightArmRef} position={[0.45, -0.16, 0]}>
        <mesh material={darkMetalMat}>
          <sphereGeometry args={[0.095, 14, 14]} />
        </mesh>
        <mesh material={shellMat} position={[0.07, -0.22, 0]} rotation={[0, 0, 0.15]}>
          <capsuleGeometry args={[0.1, 0.26, 10, 16]} />
        </mesh>
        <mesh material={darkMetalMat} position={[0.11, -0.42, 0]}>
          <sphereGeometry args={[0.072, 14, 14]} />
        </mesh>
        {/* Glowing Lime Fingertip Aura when clicking header! */}
        <mesh ref={tapGlowRef} material={limeGlowMat} position={[0.12, -0.48, 0.04]} visible={false}>
          <sphereGeometry args={[0.06, 12, 12]} />
        </mesh>
      </group>

      {/* ================= STUBBY 3D LEGS & JET BOOSTERS ================= */}
      <group position={[-0.2, -0.78, 0]}>
        <mesh material={shellMat}>
          <capsuleGeometry args={[0.135, 0.16, 10, 16]} />
        </mesh>
        <mesh material={darkMetalMat} position={[0, -0.16, 0.03]} scale={[1.05, 0.5, 1.2]}>
          <sphereGeometry args={[0.14, 16, 12]} />
        </mesh>
        <group ref={leftFlameRef} position={[0, -0.24, 0]} visible={false}>
          <mesh material={flameOuterMat} position={[0, -0.22, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.11, 0.52, 14]} />
          </mesh>
          <mesh material={flameCoreMat} position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.06, 0.34, 12]} />
          </mesh>
        </group>
      </group>

      <group position={[0.2, -0.78, 0]}>
        <mesh material={shellMat}>
          <capsuleGeometry args={[0.135, 0.16, 10, 16]} />
        </mesh>
        <mesh material={darkMetalMat} position={[0, -0.16, 0.03]} scale={[1.05, 0.5, 1.2]}>
          <sphereGeometry args={[0.14, 16, 12]} />
        </mesh>
        <group ref={rightFlameRef} position={[0, -0.24, 0]} visible={false}>
          <mesh material={flameOuterMat} position={[0, -0.22, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.11, 0.52, 14]} />
          </mesh>
          <mesh material={flameCoreMat} position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.06, 0.34, 12]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default function EvergreenRobot3D({
  mood,
  lookTargetRef,
  flightTiltRef,
  isBlinking,
  onReady,
  onContextLost,
}: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.04, 3.65], fov: 37 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", pointerEvents: "none" }}
      onCreated={({ gl }) => {
        onReady?.();
        const dom = gl.domElement;
        const handleLost = (e: Event) => {
          e.preventDefault();
          onContextLost?.();
        };
        dom.addEventListener("webglcontextlost", handleLost, false);
      }}
    >
      {/* Fast, reliable 4-point studio lighting (zero PMREM GPU stall!) */}
      <hemisphereLight args={["#ffffff", "#3a4a3f", 1.15]} />
      <directionalLight position={[3, 4.5, 4]} intensity={1.75} color="#ffffff" />
      <directionalLight position={[-3.5, 2, 3]} intensity={0.8} color="#dff7c2" />
      <directionalLight position={[0, -3, -2]} intensity={0.65} color="#84D00B" />
      <CuteRobotMesh
        mood={mood}
        lookTargetRef={lookTargetRef}
        flightTiltRef={flightTiltRef}
        isBlinking={isBlinking}
      />
    </Canvas>
  );
}
