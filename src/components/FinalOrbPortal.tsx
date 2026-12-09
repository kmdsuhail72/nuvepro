import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, type Mesh } from "three";

const PORTAL_MOTES = 50;

function PortalOrb({ reducedMotion }: { reducedMotion: boolean }) {
  const ring1 = useRef<Mesh>(null);
  const ring2 = useRef<Mesh>(null);
  const sphereRef = useRef<Mesh>(null);
  const moteGeom = useRef<BufferGeometry>(null);
  const elapsed = useRef(0);

  const attenuationColor = useMemo(() => new Color("#C4B5FD"), []);

  const moteSeeds = useMemo(
    () =>
      Array.from({ length: PORTAL_MOTES }, (_, i) => ({
        angle: (i / PORTAL_MOTES) * Math.PI * 2 * 3,
        speed: 0.1 + (i % 5) * 0.03,
        phase: (i * 0.17) % 1,
        yOffset: (((i * 37) % 100) / 100 - 0.5) * 2.2,
      })),
    [],
  );

  useEffect(() => {
    const geom = moteGeom.current;
    if (!geom) return;
    geom.setAttribute("position", new BufferAttribute(new Float32Array(PORTAL_MOTES * 3), 3));
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (reducedMotion) return;
    elapsed.current += dt;

    if (ring1.current) ring1.current.rotation.z = (elapsed.current / 14) * Math.PI * 2;
    if (ring2.current) ring2.current.rotation.z = -(elapsed.current / 18) * Math.PI * 2;
    if (sphereRef.current) sphereRef.current.rotation.y = elapsed.current * 0.12;

    const attr = moteGeom.current?.getAttribute("position") as BufferAttribute | undefined;
    if (attr) {
      const arr = attr.array as Float32Array;
      for (let i = 0; i < PORTAL_MOTES; i++) {
        const seed = moteSeeds[i]!;
        const progress = (elapsed.current * seed.speed + seed.phase) % 1;
        const radius = 3.4 * (1 - progress) + 0.6;
        const a = seed.angle + progress * 1.1;
        arr[i * 3] = Math.cos(a) * radius;
        arr[i * 3 + 1] = seed.yOffset * (1 - progress * 0.7);
        arr[i * 3 + 2] = Math.sin(a) * radius;
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Solid translucent frosted glass sphere */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[1.28, 42, 32]} />
        <meshPhysicalMaterial
          color="#EFE7FF"
          emissive="#191026"
          emissiveIntensity={0.22}
          transmission={0.92}
          thickness={1.6}
          roughness={0.14}
          ior={1.5}
          clearcoat={1}
          iridescence={0.8}
          attenuationColor={attenuationColor}
          attenuationDistance={2.5}
        />
      </mesh>

      {/* Two gentle luminous rings (EcoCloud Orange & Violet) */}
      <mesh ref={ring1} rotation={[Math.PI / 2.25, 0.32, 0]}>
        <torusGeometry args={[1.72, 0.008, 12, 140]} />
        <meshBasicMaterial color="#F08A3C" transparent opacity={0.45} blending={AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 2.6, -0.42, 0.24]}>
        <torusGeometry args={[2.04, 0.007, 12, 140]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.42} blending={AdditiveBlending} depthWrite={false} />
      </mesh>

      <points>
        <bufferGeometry ref={moteGeom} />
        <pointsMaterial
          color="#F8F4FF"
          size={0.025}
          transparent
          opacity={0.35}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function FinalOrbPortal() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (reducedMotion) return null;

  return (
    <div className="h-full w-full">
      <Canvas dpr={[1, 1.4]} camera={{ position: [0, 0, 5.2], fov: 44 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} color="#EFE7FF" />
        <pointLight position={[-3.5, 2, 3]} intensity={16} color="#F08A3C" />
        <pointLight position={[3.5, -2, 3]} intensity={16} color="#8B5CF6" />
        <PortalOrb reducedMotion={reducedMotion} />
        <Environment resolution={128}>
          <Lightformer intensity={2.2} color="#FAF7FF" position={[0, 5, -2]} scale={[10, 10, 1]} />
          <Lightformer intensity={1.8} color="#F08A3C" position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[16, 1, 1]} />
          <Lightformer intensity={1.6} color="#8B5CF6" position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[16, 1, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}
