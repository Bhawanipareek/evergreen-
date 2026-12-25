"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type RobotMood = "idle" | "dragging" | "falling" | "happy" | "flying" | "tapping";

interface SceneProps {
  mood: RobotMood;
  lookTargetRef: React.MutableRefObject<{ x: number; y: number }>;
  flightTiltRef: React.MutableRefObject<number>;
  isBlinking: boolean;
}

function StudioEnv() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const rt = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.95;
    return () => {
      scene.environment = null;
      rt.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function CuteRobotMesh({ mood, lookTargetRef, flightTiltRef, isBlinking }: SceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const eyesRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const chestCoreRef = useRef<THREE.MeshStandardMaterial>(null);
  const leftFlameRef = useRef<THREE.Group>(null);
  const rightFlameRef = useRef<THREE.Group>(null);

  const fallClockRef = useRef(0);
  const prevMoodRef = useRef<RobotMood>("idle");

  // Curved cute horn geometry (left & right mirrored)
  const hornGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.08, 0.14, 0.01),
      new THREE.Vector3(0.11, 0.28, -0.02),
    ]);
    return new THREE.TubeGeometry(curve, 14, 0.052, 12, false);
  }, []);

  // Happy ^ eye arc geometry
  const happyArcGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.085, -0.025, 0),
      new THREE.Vector3(0, 0.045, 0),
      new THREE.Vector3(0.085, -0.025, 0),
    ]);
    return new THREE.TubeGeometry(curve, 12, 0.022, 8, false);
  }, []);

  // Materials
  const shellMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f4f7f2",
        roughness: 0.14,
        metalness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      }),
    []
  );

  const darkMetalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#222830",
        metalness: 0.85,
        roughness: 0.22,
      }),
    []
  );

  const visorMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#060c10",
        roughness: 0.05,
        metalness: 0.28,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      }),
    []
  );

  const limeGlowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#b7ff42",
        emissive: "#84D00B",
        emissiveIntensity: 2.3,
        roughness: 0.15,
        toneMapped: false,
      }),
    []
  );

  const pupilMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#0d1f05",
        roughness: 0.08,
        metalness: 0.2,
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
        opacity: 0.82,
      }),
    []
  );

  const flameCoreMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#f4ffba",
        transparent: true,
        opacity: 0.96,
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
      if (mood === "falling") {
        fallClockRef.current = 0;
      }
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
      // Smooth dramatic backward fall (-1.18 rad) then bouncy recovery
      let rx = 0;
      let rz = 0;
      let py = 0;
      if (p < 0.42) {
        const k = p / 0.42;
        const ease = 1 - Math.pow(1 - k, 3);
        rx = -1.18 * ease;
        rz = -0.24 * ease;
        py = -0.18 * ease;
      } else if (p < 0.68) {
        const k = (p - 0.42) / 0.26;
        rx = -1.18 + Math.sin(k * Math.PI) * 0.14;
        rz = -0.24 + k * 0.08;
        py = -0.18;
      } else {
        const k = (p - 0.68) / 0.32;
        const ease = 1 - Math.pow(1 - k, 3);
        rx = -1.18 * (1 - ease) + Math.sin(k * Math.PI) * 0.18;
        rz = -0.16 * (1 - ease);
        py = -0.18 * (1 - ease) + Math.sin(k * Math.PI) * 0.08;
      }
      root.rotation.x = rx;
      root.rotation.z = rz;
      root.position.y = py - 0.12;
    } else if (mood === "flying") {
      // Lean dynamically into flight direction with booster hover vibration!
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, 0.24, 0.16);
      root.rotation.z = THREE.MathUtils.lerp(
        root.rotation.z,
        flightTiltRef.current,
        0.18
      );
      root.position.y = THREE.MathUtils.lerp(
        root.position.y,
        0.1 + Math.sin(t * 28) * 0.02,
        0.25
      );
    } else if (mood === "tapping") {
      // Lean forward to poke/click the header link!
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, 0.18, 0.25);
      root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, -0.08, 0.25);
      root.position.y = THREE.MathUtils.lerp(root.position.y, 0.14, 0.25);
    } else if (mood === "dragging") {
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, 0.14, 0.14);
      root.rotation.z = THREE.MathUtils.lerp(
        root.rotation.z,
        Math.sin(t * 9) * 0.12,
        0.18
      );
      root.position.y = THREE.MathUtils.lerp(root.position.y, 0.06, 0.15);
    } else {
      // Gentle floating hover
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, 0, 0.12);
      root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, 0, 0.12);
      root.position.y = -0.1 + Math.sin(t * 2.2) * 0.055;
    }

    // 2. 3D Cursor-Tracking Head & Eyes
    const lx = lookTargetRef.current.x; // -1..1
    const ly = lookTargetRef.current.y; // -1..1

    const targetHeadY = mood === "falling" ? 0 : lx * 0.52;
    const targetHeadX = mood === "falling" ? -0.25 : ly * 0.34;
    head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, targetHeadY, 0.14);
    head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, targetHeadX, 0.14);

    // Subtle body follow toward cursor
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, lx * 0.18, 0.08);

    // Eyes shift inside visor
    const targetEyeX = mood === "falling" ? 0 : lx * 0.07;
    const targetEyeY = mood === "falling" ? 0 : -ly * 0.048;
    eyes.position.x = THREE.MathUtils.lerp(eyes.position.x, targetEyeX, 0.2);
    eyes.position.y = THREE.MathUtils.lerp(eyes.position.y, targetEyeY, 0.2);

    // Natural blink scale
    const targetScaleY = isBlinking && mood === "idle" ? 0.12 : 1;
    eyes.scale.y = THREE.MathUtils.lerp(eyes.scale.y, targetScaleY, 0.42);

    // 3. Expressive 3D Arms
    if (mood === "tapping") {
      // Right arm reaches high up & forward to tap the navbar link!
      lArm.rotation.z = THREE.MathUtils.lerp(lArm.rotation.z, -0.25, 0.2);
      lArm.rotation.x = THREE.MathUtils.lerp(lArm.rotation.x, 0, 0.2);
      rArm.rotation.z = THREE.MathUtils.lerp(rArm.rotation.z, 2.35, 0.32);
      rArm.rotation.x = THREE.MathUtils.lerp(rArm.rotation.x, -0.55, 0.32);
    } else {
      const targetArmZ =
        mood === "falling"
          ? 1.35
          : mood === "flying"
          ? -0.28 // swept back like a jetpack superhero!
          : mood === "happy"
          ? 0.85 + Math.sin(t * 10) * 0.2
          : mood === "dragging"
          ? 0.55
          : 0.18 + Math.sin(t * 2.2 + 0.5) * 0.06;

      lArm.rotation.z = THREE.MathUtils.lerp(lArm.rotation.z, -targetArmZ, 0.18);
      rArm.rotation.z = THREE.MathUtils.lerp(rArm.rotation.z, targetArmZ, 0.18);
      lArm.rotation.x = THREE.MathUtils.lerp(lArm.rotation.x, mood === "flying" ? 0.45 : 0, 0.18);
      rArm.rotation.x = THREE.MathUtils.lerp(rArm.rotation.x, mood === "flying" ? 0.45 : 0, 0.18);
    }

    // 4. Jet Booster Flame Flicker (under both feet while flying or tapping)
    const boostersActive = mood === "flying" || mood === "tapping";
    const flicker = 0.82 + Math.sin(t * 54) * 0.18 + Math.cos(t * 37) * 0.12;
    const targetScaleYFlame = boostersActive ? (mood === "flying" ? 1.25 * flicker : 0.65 * flicker) : 0.001;
    const targetScaleXZFlame = boostersActive ? (mood === "flying" ? 1.05 : 0.72) : 0.001;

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
        mood === "flying" ? 3.2 : 1.6 + Math.sin(t * 3.2) * 0.6;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.1, 0]}>
      {/* ================= 3D HEAD ================= */}
      <group ref={headRef} position={[0, 0.52, 0]}>
        {/* Main Rounded Glossy Head */}
        <mesh material={shellMat} scale={[1.14, 0.9, 0.94]}>
          <sphereGeometry args={[0.56, 36, 32]} />
        </mesh>

        {/* Left & Right Cute Metallic Horns */}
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

        {/* Side Metallic Ear Pods */}
        <mesh
          material={darkMetalMat}
          position={[-0.63, -0.02, 0]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.14, 0.15, 0.09, 24]} />
        </mesh>
        <mesh
          material={darkMetalMat}
          position={[0.63, -0.02, 0]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.14, 0.15, 0.09, 24]} />
        </mesh>

        {/* Glossy Dark Curved Visor */}
        <mesh
          material={visorMat}
          position={[0, -0.01, 0.2]}
          scale={[1.05, 0.72, 0.72]}
        >
          <sphereGeometry args={[0.5, 36, 28]} />
        </mesh>

        {/* Eyes Group (tracks cursor in 3D on visor surface) */}
        <group ref={eyesRef} position={[0, 0, 0.56]}>
          {mood === "falling" ? (
            /* Dizzy > < Neon Eyes + Blush */
            <group>
              {/* Left > */}
              <mesh
                material={limeGlowMat}
                position={[-0.2, 0.035, 0]}
                rotation={[0, 0, -0.45]}
              >
                <boxGeometry args={[0.15, 0.036, 0.025]} />
              </mesh>
              <mesh
                material={limeGlowMat}
                position={[-0.2, -0.035, 0]}
                rotation={[0, 0, 0.45]}
              >
                <boxGeometry args={[0.15, 0.036, 0.025]} />
              </mesh>
              {/* Right < */}
              <mesh
                material={limeGlowMat}
                position={[0.2, 0.035, 0]}
                rotation={[0, 0, 0.45]}
              >
                <boxGeometry args={[0.15, 0.036, 0.025]} />
              </mesh>
              <mesh
                material={limeGlowMat}
                position={[0.2, -0.035, 0]}
                rotation={[0, 0, -0.45]}
              >
                <boxGeometry args={[0.15, 0.036, 0.025]} />
              </mesh>
              {/* Blush Cheeks */}
              <mesh material={blushMat} position={[-0.3, -0.12, -0.03]}>
                <sphereGeometry args={[0.045, 16, 12]} />
              </mesh>
              <mesh material={blushMat} position={[0.3, -0.12, -0.03]}>
                <sphereGeometry args={[0.045, 16, 12]} />
              </mesh>
            </group>
          ) : mood === "happy" ? (
            /* Happy ^ ^ Smiling Neon Eyes + Blush */
            <group>
              <mesh
                geometry={happyArcGeom}
                material={limeGlowMat}
                position={[-0.2, 0.01, 0]}
              />
              <mesh
                geometry={happyArcGeom}
                material={limeGlowMat}
                position={[0.2, 0.01, 0]}
              />
              <mesh material={blushMat} position={[-0.3, -0.11, -0.03]}>
                <sphereGeometry args={[0.042, 16, 12]} />
              </mesh>
              <mesh material={blushMat} position={[0.3, -0.11, -0.03]}>
                <sphereGeometry args={[0.042, 16, 12]} />
              </mesh>
            </group>
          ) : (
            /* Signature Glowing 3D Ring Eyes (Evergreen Lime) */
            <group>
              {/* Left Eye Ring + Glossy Pupil + Specular Dot */}
              <group position={[-0.2, 0, -0.01]} rotation={[0, -0.18, 0]}>
                <mesh material={limeGlowMat} scale={mood === "dragging" ? 1.12 : 1}>
                  <torusGeometry args={[0.11, 0.028, 16, 32]} />
                </mesh>
                <mesh material={pupilMat} position={[0, 0, -0.01]}>
                  <sphereGeometry args={[0.095, 20, 20]} />
                </mesh>
                <mesh position={[-0.03, 0.035, 0.085]}>
                  <sphereGeometry args={[0.024, 12, 12]} />
                  <meshBasicMaterial color="#ebffbe" />
                </mesh>
              </group>

              {/* Right Eye Ring + Glossy Pupil + Specular Dot */}
              <group position={[0.2, 0, -0.01]} rotation={[0, 0.18, 0]}>
                <mesh material={limeGlowMat} scale={mood === "dragging" ? 1.12 : 1}>
                  <torusGeometry args={[0.11, 0.028, 16, 32]} />
                </mesh>
                <mesh material={pupilMat} position={[0, 0, -0.01]}>
                  <sphereGeometry args={[0.095, 20, 20]} />
                </mesh>
                <mesh position={[-0.03, 0.035, 0.085]}>
                  <sphereGeometry args={[0.024, 12, 12]} />
                  <meshBasicMaterial color="#ebffbe" />
                </mesh>
              </group>
            </group>
          )}
        </group>
      </group>

      {/* ================= NECK & CHUBBY TORSO ================= */}
      <mesh material={darkMetalMat} position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.17, 0.2, 0.14, 24]} />
      </mesh>

      <mesh material={shellMat} position={[0, -0.34, 0]} scale={[1.05, 0.94, 0.92]}>
        <sphereGeometry args={[0.42, 32, 28]} />
      </mesh>

      {/* Metallic Chest Collar Accent */}
      <mesh
        material={darkMetalMat}
        position={[0, -0.14, 0.31]}
        rotation={[0.35, 0, 0]}
      >
        <torusGeometry args={[0.12, 0.022, 12, 24]} />
      </mesh>

      {/* Glowing Evergreen Lime Chest Core LED */}
      <mesh position={[0, -0.14, 0.34]}>
        <sphereGeometry args={[0.075, 20, 20]} />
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
          <sphereGeometry args={[0.095, 18, 18]} />
        </mesh>
        <mesh material={shellMat} position={[-0.07, -0.2, 0]} rotation={[0, 0, -0.15]}>
          <capsuleGeometry args={[0.1, 0.22, 12, 18]} />
        </mesh>
        <mesh material={darkMetalMat} position={[-0.1, -0.38, 0]}>
          <sphereGeometry args={[0.068, 16, 16]} />
        </mesh>
      </group>

      <group ref={rightArmRef} position={[0.45, -0.16, 0]}>
        <mesh material={darkMetalMat}>
          <sphereGeometry args={[0.095, 18, 18]} />
        </mesh>
        <mesh material={shellMat} position={[0.07, -0.2, 0]} rotation={[0, 0, 0.15]}>
          <capsuleGeometry args={[0.1, 0.22, 12, 18]} />
        </mesh>
        <mesh material={darkMetalMat} position={[0.1, -0.38, 0]}>
          <sphereGeometry args={[0.068, 16, 16]} />
        </mesh>
      </group>

      {/* ================= STUBBY 3D LEGS, FEET & JET BOOSTERS ================= */}
      <group position={[-0.2, -0.78, 0]}>
        <mesh material={shellMat}>
          <capsuleGeometry args={[0.135, 0.16, 12, 18]} />
        </mesh>
        <mesh material={darkMetalMat} position={[0, -0.16, 0.03]} scale={[1.05, 0.5, 1.2]}>
          <sphereGeometry args={[0.14, 18, 14]} />
        </mesh>
        {/* Left Foot Booster Flame Cone */}
        <group ref={leftFlameRef} position={[0, -0.24, 0]} visible={false}>
          <mesh material={flameOuterMat} position={[0, -0.22, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.11, 0.52, 16]} />
          </mesh>
          <mesh material={flameCoreMat} position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.06, 0.34, 14]} />
          </mesh>
        </group>
      </group>

      <group position={[0.2, -0.78, 0]}>
        <mesh material={shellMat}>
          <capsuleGeometry args={[0.135, 0.16, 12, 18]} />
        </mesh>
        <mesh material={darkMetalMat} position={[0, -0.16, 0.03]} scale={[1.05, 0.5, 1.2]}>
          <sphereGeometry args={[0.14, 18, 14]} />
        </mesh>
        {/* Right Foot Booster Flame Cone */}
        <group ref={rightFlameRef} position={[0, -0.24, 0]} visible={false}>
          <mesh material={flameOuterMat} position={[0, -0.22, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.11, 0.52, 16]} />
          </mesh>
          <mesh material={flameCoreMat} position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.06, 0.34, 14]} />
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
}: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.06, 3.55], fov: 37 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <StudioEnv />
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 4]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-3, -1, 2]} intensity={0.65} color="#b7ff42" />
      <CuteRobotMesh
        mood={mood}
        lookTargetRef={lookTargetRef}
        flightTiltRef={flightTiltRef}
        isBlinking={isBlinking}
      />
    </Canvas>
  );
}
