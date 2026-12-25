"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { ProductItem } from "@/data/evergreen";
import { assetPath } from "@/lib/assetPath";

function OfflineStudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;

    return () => {
      scene.environment = null;
      envRT.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function createMineralBumpTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  let seed = 25054;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.floor(rand() > 0.78 ? 235 : 95 + rand() * 115);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(12, 12);
  return tex;
}

function createBrushedMetalBump(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  const cx = size / 2;
  const cy = size / 2;
  for (let r = 8; r < size * 0.49; r += 1.5) {
    const shade = 110 + Math.floor((r * 17) % 35);
    ctx.strokeStyle = `rgb(${shade},${shade},${shade})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  return new THREE.CanvasTexture(c);
}

function GranuleBed({ visible }: { visible: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const count = 380;

  const matrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    const list: THREE.Matrix4[] = [];
    let seed = 8842;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const frac = Math.pow(rand(), 0.65);
      const r = frac * 0.164;
      const a = rand() * Math.PI * 2;
      const moundY = 0.056 * Math.pow(Math.max(0, 1 - r / 0.174), 1.18);
      dummy.position.set(Math.cos(a) * r, moundY + 0.011 + rand() * 0.004, Math.sin(a) * r);
      dummy.rotation.set(rand() * 3.14, rand() * 3.14, rand() * 3.14);
      const s = 0.0065 + rand() * 0.0075;
      dummy.scale.set(
        s * (0.8 + rand() * 0.55),
        s * (0.65 + rand() * 0.45),
        s * (0.8 + rand() * 0.55)
      );
      dummy.updateMatrix();
      list.push(dummy.matrix.clone());
    }
    return list;
  }, []);

  useEffect(() => {
    if (!meshRef.current || !visible) return;
    matrices.forEach((m, i) => meshRef.current!.setMatrixAt(i, m));
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [matrices, visible]);

  if (!visible) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow receiveShadow>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#23272D" roughness={0.68} metalness={0.38} />
    </instancedMesh>
  );
}

function SamplePlateModel({
  product,
  pointer,
}: {
  product: ProductItem;
  pointer: { x: number; y: number };
}) {
  const groupRef = useRef<THREE.Group | null>(null);
  const transitionRef = useRef(0);
  const prevIdRef = useRef(product.id);

  const gltf = useGLTF(assetPath("/models/sample-plate.glb")) as unknown as {
    nodes: Record<string, THREE.Mesh>;
  };

  const dishMesh =
    gltf.nodes.Plate_Dish || gltf.nodes.Sample_Dish || gltf.nodes["Sample_Dish.001"];
  const pileMesh = gltf.nodes.Plate_Powder_Pile || gltf.nodes.Powder_Pile;
  const clumpsMesh = gltf.nodes.Plate_Powder_Clumps;

  const mineralBump = useMemo(() => createMineralBumpTexture(), []);
  const metalBump = useMemo(() => createBrushedMetalBump(), []);

  useEffect(() => {
    if (prevIdRef.current !== product.id) {
      prevIdRef.current = product.id;
      transitionRef.current = 1;
    }
  }, [product.id]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);

    if (transitionRef.current > 0.001) {
      transitionRef.current = THREE.MathUtils.lerp(transitionRef.current, 0, dt * 6.5);
    }
    const pulse = transitionRef.current;

    groupRef.current.rotation.y += dt * 0.16 + pulse * 0.18;
    const targetRotX = pointer.y * 0.12;
    const targetRotZ = -pointer.x * 0.1;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      dt * 5
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRotZ,
      dt * 5
    );

    const baseScale = 3.1;
    groupRef.current.scale.setScalar(baseScale * (1 - pulse * 0.08));
    groupRef.current.position.y = Math.sin(pulse * Math.PI) * 0.04 - 0.03;
  });

  const isSolution = product.visualMode === "solution";
  const isGranules = product.visualMode === "granules";
  const showClumps =
    product.visualMode === "powder-dark" ||
    product.visualMode === "powder-brown" ||
    product.visualMode === "powder-pink";

  const dishMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#D8DCE0"),
        metalness: 0.9,
        roughness: 0.22,
        bumpMap: metalBump,
        bumpScale: 0.0018,
      }),
    [metalBump]
  );

  const powderMaterial = useMemo(() => {
    if (product.visualMode === "powder-pink") {
      return new THREE.MeshStandardMaterial({
        color: new THREE.Color("#E8BFC8"),
        roughness: 0.6,
        metalness: 0.05,
        bumpMap: mineralBump,
        bumpScale: 0.009,
      });
    }
    if (product.visualMode === "powder-brown") {
      return new THREE.MeshStandardMaterial({
        color: new THREE.Color("#4A3222"),
        roughness: 0.9,
        metalness: 0.1,
        bumpMap: mineralBump,
        bumpScale: 0.014,
      });
    }
    if (product.visualMode === "granules") {
      return new THREE.MeshStandardMaterial({
        color: new THREE.Color("#22262B"),
        roughness: 0.78,
        metalness: 0.3,
        bumpMap: mineralBump,
        bumpScale: 0.02,
      });
    }
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1E2024"),
      roughness: 0.92,
      metalness: 0.18,
      bumpMap: mineralBump,
      bumpScale: 0.016,
    });
  }, [product.visualMode, mineralBump]);

  return (
    <group ref={groupRef} scale={3.1}>
      {dishMesh && (
        <mesh geometry={dishMesh.geometry} material={dishMaterial} castShadow receiveShadow />
      )}

      {pileMesh && !isSolution && (
        <mesh
          geometry={pileMesh.geometry}
          material={powderMaterial}
          position={[0, 0.008, 0]}
          scale={isGranules ? [0.97, 0.84, 0.97] : [1, 1, 1]}
          castShadow
          receiveShadow
        />
      )}

      {clumpsMesh && showClumps && (
        <mesh
          geometry={clumpsMesh.geometry}
          material={powderMaterial}
          position={[0, 0.008, 0]}
          scale={product.visualMode === "powder-dark" ? [1, 1, 1] : [0.98, 0.65, 0.98]}
          castShadow
          receiveShadow
        />
      )}

      <GranuleBed visible={isGranules} />

      {isSolution && (
        <group position={[0, 0.022, 0]}>
          <mesh receiveShadow>
            <cylinderGeometry args={[0.218, 0.195, 0.018, 64]} />
            <meshPhysicalMaterial
              color="#F2CFD7"
              transmission={0.85}
              opacity={0.94}
              transparent
              roughness={0.06}
              metalness={0.02}
              ior={1.34}
              thickness={0.14}
              reflectivity={0.68}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

useGLTF.preload(assetPath("/models/sample-plate.glb"));

export function SidePlatePreview({
  product,
  side,
  onClick,
}: {
  product: ProductItem;
  side: "left" | "right";
  onClick: () => void;
}) {
  const isSolution = product.visualMode === "solution";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Switch to ${product.name}`}
      className={`group hidden w-[170px] shrink-0 flex-col items-center opacity-75 transition-opacity hover:opacity-100 focus:outline-none xl:flex ${
        side === "left" ? "-ml-14" : "-mr-14"
      }`}
    >
      <div className="relative flex h-[120px] w-[210px] items-center justify-center transition-transform duration-500 group-hover:scale-105">
        <div
          className="relative flex h-[96px] w-[200px] items-center justify-center rounded-[50%] shadow-[0_14px_24px_rgba(20,24,27,0.09)]"
          style={{
            background:
              "linear-gradient(135deg, #f3f5f7 0%, #cfd4da 35%, #eef0f3 68%, #adb4bc 100%)",
            border: "1.5px solid #e2e6ea",
          }}
        >
          <div
            className="flex h-[80px] w-[172px] items-center justify-center rounded-[50%]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 42%, #ffffff 0%, #dfe3e8 68%, #bec5cd 100%)",
            }}
          >
            <div
              className="h-[58px] w-[132px] rounded-[50%] transition-colors duration-500"
              style={{
                background: isSolution
                  ? "radial-gradient(ellipse at 45% 38%, rgba(255,245,247,0.95) 0%, rgba(242,205,214,0.82) 60%, rgba(222,172,184,0.9) 100%)"
                  : `radial-gradient(ellipse at 46% 35%, ${product.rimAccent} 0%, ${product.tintHex} 72%, #141619 100%)`,
              }}
            />
          </div>
        </div>
      </div>
    </button>
  );
}

export default function ProductPlate3D({
  product,
  active = true,
}: {
  product: ProductItem;
  active?: boolean;
}) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [webglOk, setWebglOk] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  if (!webglOk || reducedMotion) {
    return (
      <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden bg-transparent sm:h-[340px]">
        <img
          src={assetPath("/frames/bento_powder_dish.jpg")}
          alt={product.name}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className="relative h-[270px] w-full cursor-grab active:cursor-grabbing sm:h-[340px]"
      data-cursor="interactive"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: ((e.clientX - r.left) / r.width - 0.5) * 2,
          y: ((e.clientY - r.top) / r.height - 0.5) * 2,
        });
      }}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
    >
      <Canvas
        shadows
        frameloop={active ? "always" : "demand"}
        dpr={[1, 2]}
        camera={{ position: [0, 0.92, 1.98], fov: 28 }}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
      >
        <OfflineStudioEnvironment />
        <ambientLight intensity={0.52} />
        <directionalLight
          position={[3.2, 4.6, 2.8]}
          intensity={2.2}
          color="#FFFDF9"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-3.0, 2.4, -2.2]} intensity={1.25} color="#F4F7FC" />

        <Suspense fallback={null}>
          <SamplePlateModel product={product} pointer={pointer} />
          <ContactShadows
            position={[0, -0.036, 0]}
            opacity={0.3}
            scale={3.2}
            blur={2.4}
            far={1.4}
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 5.2}
          maxPolarAngle={Math.PI / 2.35}
        />
      </Canvas>
    </div>
  );
}
