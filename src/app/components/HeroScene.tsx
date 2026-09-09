import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import * as THREE from "three";

type OrbProps = {
  position: [number, number, number];
  scale?: number;
  color: string;
  speed?: number;
  distort?: number;
};

function Orb({
  position,
  scale = 1,
  color,
  speed = 1,
  distort = 0.35,
}: OrbProps) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.15 * speed;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.22 * speed;
  });

  return (
    <Float speed={1.4 * speed} rotationIntensity={0.45} floatIntensity={0.9}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.25}
          metalness={0.55}
          distort={distort}
          speed={2.2}
          transparent
          opacity={0.92}
        />
      </mesh>
    </Float>
  );
}

function WireRing({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.PI / 2.4 + Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    ref.current.rotation.z = state.clock.elapsedTime * 0.18;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <torusGeometry args={[1.35, 0.02, 16, 96]} />
      <meshBasicMaterial color="#dc2626" transparent opacity={0.55} />
    </mesh>
  );
}

function PointerParallax({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const target = useMemo(() => new THREE.Vector2(0, 0), []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [target]);

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      target.x * 0.35,
      0.05,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -target.y * 0.2,
      0.05,
    );
  });

  return <group ref={group}>{children}</group>;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 2]} intensity={1.1} color="#ff6b6b" />
      <pointLight position={[-3, -2, -2]} intensity={0.7} color="#dc2626" />
      <Stars
        radius={40}
        depth={40}
        count={900}
        factor={2.2}
        saturation={0}
        fade
        speed={0.4}
      />
      <PointerParallax>
        <Orb position={[0.2, 0.15, 0]} scale={1.15} color="#dc2626" speed={1} />
        <Orb
          position={[-1.7, 0.9, -1.2]}
          scale={0.45}
          color="#ff4444"
          speed={1.4}
          distort={0.5}
        />
        <Orb
          position={[1.6, -0.7, -0.8]}
          scale={0.55}
          color="#991b1b"
          speed={0.85}
          distort={0.4}
        />
        <WireRing position={[0.15, 0.1, 0.2]} scale={1.05} />
      </PointerParallax>
    </>
  );
}

type HeroSceneProps = {
  className?: string;
};

/**
 * Lightweight WebGL backdrop for the hero. Procedural geometry only —
 * swap in a GLB later via useGLTF when you have a personal model.
 */
export default function HeroScene({ className }: HeroSceneProps) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
