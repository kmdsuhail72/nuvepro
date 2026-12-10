import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  CatmullRomCurve3,
  Color,
  TubeGeometry,
  Vector3,
  type Group,
  type Mesh,
  type MeshStandardMaterial,
} from "three";

type CloudNodeSpec = {
  id: string;
  position: [number, number, number];
  size: number;
  isDeployedTarget?: boolean;
};

const CLOUD_NODES: CloudNodeSpec[] = [
  { id: "vpc-gateway", position: [-2.2, 1.05, -0.5], size: 0.34 },
  { id: "eks-control", position: [-0.25, 1.4, -0.2], size: 0.4 },
  { id: "ai-workload", position: [1.55, 0.65, 0.15], size: 0.48, isDeployedTarget: true },
  { id: "vector-store", position: [-1.15, -1.05, -0.3], size: 0.36 },
  { id: "telemetry-bus", position: [1.1, -1.15, -0.45], size: 0.34 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [4, 2],
  [1, 4],
];

function CloudArchitecture({
  deployedActive,
  fastMode,
  reducedMotion,
}: {
  deployedActive: boolean;
  fastMode: boolean;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<Group>(null);
  const pulseRefs = useRef<(Mesh | null)[]>([]);
  const targetMatRef = useRef<MeshStandardMaterial>(null);
  const targetHaloRef = useRef<Mesh>(null);
  const elapsed = useRef(0);

  const cyanColor = useMemo(() => new Color("#A855F7"), []);
  const periwinkleColor = useMemo(() => new Color("#8B5CF6"), []);

  const edgeCurves = useMemo(() => {
    return EDGES.map(([aIdx, bIdx]) => {
      const a = new Vector3(...CLOUD_NODES[aIdx]!.position);
      const b = new Vector3(...CLOUD_NODES[bIdx]!.position);
      const mid = a.clone().lerp(b, 0.5);
      mid.z += 0.25;
      mid.y += 0.12;
      const curve = new CatmullRomCurve3([a, mid, b]);
      const geom = new TubeGeometry(curve, 32, 0.014, 8, false);
      return { curve, geom };
    });
  }, []);

  useEffect(() => {
    return () => {
      for (const e of edgeCurves) e.geom.dispose();
    };
  }, [edgeCurves]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (reducedMotion) return;
    elapsed.current += dt * (fastMode ? 2.1 : 1.0);
    const t = elapsed.current;

    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(t * 0.18) * 0.12 + state.pointer.x * 0.08;
      rootRef.current.rotation.x = Math.cos(t * 0.14) * 0.06 + state.pointer.y * 0.06;
    }

    // Move glowing data packets along TubeGeometry connection curves
    edgeCurves.forEach((edge, i) => {
      const mesh = pulseRefs.current[i];
      if (!mesh) return;
      const progress = (t * (0.28 + (i % 3) * 0.07) + i * 0.19) % 1;
      const pt = edge.curve.getPointAt(progress);
      mesh.position.copy(pt);
    });

    // Glow intensity on deployed target node when terminal reaches validation
    if (targetMatRef.current) {
      const targetEmissive = deployedActive ? 2.0 : 0.45;
      targetMatRef.current.emissiveIntensity += (targetEmissive - targetMatRef.current.emissiveIntensity) * 0.08;
      targetMatRef.current.emissive.lerp(deployedActive ? cyanColor : periwinkleColor, 0.08);
    }

    if (targetHaloRef.current) {
      const targetScale = deployedActive ? 1.55 + Math.sin(t * 3.2) * 0.15 : 0.9;
      targetHaloRef.current.scale.lerp(new Vector3(targetScale, targetScale, targetScale), 0.08);
    }
  });

  return (
    <group ref={rootRef}>
      {/* Glowing TubeGeometry Connection Lines */}
      {edgeCurves.map((edge, i) => (
        <group key={i}>
          <mesh geometry={edge.geom}>
            <meshBasicMaterial
              color={i % 2 === 0 ? "#A855F7" : "#8B5CF6"}
              transparent
              opacity={0.34}
              blending={AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh
            ref={(el) => {
              pulseRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color="#A855F7" transparent opacity={0.9} blending={AdditiveBlending} depthWrite={false} />
          </mesh>
        </group>
      ))}

      {/* Translucent Glass AWS Service Nodes */}
      {CLOUD_NODES.map((node) => (
        <group key={node.id} position={node.position}>
          <mesh>
            <octahedronGeometry args={[node.size, 1]} />
            {node.isDeployedTarget ? (
              <meshStandardMaterial
                ref={targetMatRef}
                color="#A855F7"
                emissive="#8B5CF6"
                emissiveIntensity={0.45}
                roughness={0.18}
                metalness={0.2}
                transparent
                opacity={0.85}
              />
            ) : (
              <meshPhysicalMaterial
                color="#C4B5FD"
                transmission={0.82}
                thickness={0.8}
                roughness={0.15}
                ior={1.45}
                transparent
                opacity={0.68}
              />
            )}
          </mesh>

          {node.isDeployedTarget && (
            <mesh ref={targetHaloRef}>
              <sphereGeometry args={[node.size * 1.45, 20, 20]} />
              <meshBasicMaterial
                color="#A855F7"
                transparent
                opacity={deployedActive ? 0.28 : 0.08}
                blending={AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

export default function CloudArchScene({
  deployedActive,
  fastMode,
}: {
  deployedActive: boolean;
  fastMode: boolean;
}) {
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
      <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 5.4], fov: 44 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.7} color="#1E132B" />
        <pointLight position={[-3, 2.5, 3]} intensity={14} color="#A855F7" />
        <pointLight position={[3, -2, 3]} intensity={12} color="#8B5CF6" />
        <CloudArchitecture deployedActive={deployedActive} fastMode={fastMode} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
