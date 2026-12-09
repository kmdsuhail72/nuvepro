import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  ExtrudeGeometry,
  MathUtils,
  ShaderMaterial,
  Shape,
  type Group,
  type Mesh,
  type MeshBasicMaterial,
  type PointLight,
} from "three";

const DUST_MOTE_COUNT = 54;
const BLADE_COUNT = 10;

const PALETTE = {
  cyan: "#F08A3C",
  periwinkle: "#8B5CF6",
  rose: "#FDBA74",
  titanium: "#EDE5FF",
  slateAmbient: "#1A1125",
  ice: "#FAF7FF",
};

const CAUSTIC_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/** Layer 4: 12s drifting caustic light ripples projected beneath the frosted glass iris */
const CAUSTIC_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uOpen;
  uniform vec2 uPointer;
  varying vec2 vUv;

  void main() {
    vec2 centered = (vUv - vec2(0.5)) * 2.0;
    centered -= uPointer * 0.12;
    float dist = length(centered);
    if (dist > 1.0) discard;

    float t = uTime * (6.2831853 / 12.0);
    float angle = atan(centered.y, centered.x);

    float wave1 = sin(dist * 10.0 - t + sin(angle * 4.0 + t * 0.5) * 0.7);
    float wave2 = cos(dist * 14.0 + t * 0.8 - cos(angle * 5.0 - t * 0.4) * 0.6);
    float caustic = pow(clamp((wave1 * 0.5 + wave2 * 0.5) * 0.5 + 0.5, 0.0, 1.0), 3.2);

    float radialMask = smoothstep(1.0, 0.18, dist) * smoothstep(0.05, 0.3, dist);
    float intensity = caustic * radialMask * (0.28 + 0.25 * uOpen);

    vec3 cCyan = vec3(0.941, 0.541, 0.235);
    vec3 cPeri = vec3(0.545, 0.361, 0.965);
    vec3 cRose = vec3(0.992, 0.729, 0.455);

    vec3 col = mix(cCyan, cPeri, 0.5 + 0.5 * sin(angle * 2.0 + t * 0.4));
    col = mix(col, cRose, 0.14 * smoothstep(0.5, 0.9, caustic));

    gl_FragColor = vec4(col * intensity, intensity);
  }
`;

function createApertureBladeGeometry(): ExtrudeGeometry {
  const shape = new Shape();
  // Tapered curved trapezoid blade that interlocks cleanly as an optical aperture leaf
  shape.moveTo(-0.34, 0.18);
  shape.lineTo(0.36, 0.1);
  shape.lineTo(0.66, 0.96);
  shape.lineTo(-0.08, 1.12);
  shape.closePath();

  const geom = new ExtrudeGeometry(shape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  geom.center();
  return geom;
}

function HolographicIrisScene({
  reducedMotion,
  onReady,
}: {
  reducedMotion: boolean;
  onReady: () => void;
}) {
  const tiltRoot = useRef<Group>(null);
  const outerRing = useRef<Mesh>(null);
  const middleRing = useRef<Mesh>(null);
  const innerRing = useRef<Mesh>(null);
  const bladeRefs = useRef<(Mesh | null)[]>([]);
  const coreMesh = useRef<Mesh>(null);
  const coreHalo = useRef<Mesh>(null);
  const coreHaloMat = useRef<MeshBasicMaterial>(null);
  const coreLight = useRef<PointLight>(null);
  const moteGeom = useRef<BufferGeometry>(null);

  const elapsed = useRef(0);
  const frames = useRef(0);

  const bladeGeom = useMemo(() => createApertureBladeGeometry(), []);
  const cyanAttenuation = useMemo(() => new Color(PALETTE.cyan), []);

  const causticMaterial = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uOpen: { value: 0.3 },
          uPointer: { value: [0, 0] },
        },
        vertexShader: CAUSTIC_VERTEX,
        fragmentShader: CAUSTIC_FRAGMENT,
        transparent: true,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      bladeGeom.dispose();
      causticMaterial.dispose();
    };
  }, [bladeGeom, causticMaterial]);

  const initialMotes = useMemo(() => {
    const pos = new Float32Array(DUST_MOTE_COUNT * 3);
    for (let i = 0; i < DUST_MOTE_COUNT; i++) {
      const angle = (i / DUST_MOTE_COUNT) * Math.PI * 2 * 2.5;
      const radius = 1.15 + ((i * 31) % 100) / 45;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = -1.7 + ((i * 29) % 100) / 28;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  useEffect(() => {
    const geom = moteGeom.current;
    if (!geom) return;
    geom.setAttribute("position", new BufferAttribute(initialMotes.slice(), 3));
  }, [initialMotes]);

  useFrame((state, delta) => {
    frames.current += 1;
    if (frames.current === 3) onReady();

    const dt = Math.min(delta, 0.05);
    if (reducedMotion) return;
    elapsed.current += dt;
    const t = elapsed.current;

    // Scroll choreography: map hero scroll progression (0% -> 100% of 900px)
    const maxHeroScroll = Math.max(window.innerHeight * 0.95, 720);
    const scrollProgress = Math.min(window.scrollY / maxHeroScroll, 1.2);
    // Open smoothly between 0% and 25% scroll
    const scrollOpen = MathUtils.clamp(scrollProgress / 0.25, 0, 1);
    const speedBoost = 1 + scrollOpen * 0.45;

    // Mouse tilt: max +/- 8 deg (~0.14 rad) with 0.05 smooth lerp
    const root = tiltRoot.current;
    if (root) {
      const targetRotX = state.pointer.y * 0.14;
      const targetRotY = state.pointer.x * 0.14;
      root.rotation.x = MathUtils.lerp(root.rotation.x, targetRotX, 0.05);
      root.rotation.y = MathUtils.lerp(root.rotation.y, targetRotY, 0.05);

      // Parallax drift on scroll (0.3x upward + subtle right drift past 50%)
      const driftRight = Math.max(scrollProgress - 0.5, 0) * 1.4;
      root.position.x = 0.15 + driftRight;
      root.position.y = 0.06 + window.scrollY * 0.00055;
    }

    // Layer 1: 3 concentric titanium/glass rings rotating in alternating directions (60s / 48s / 40s)
    if (outerRing.current) {
      outerRing.current.rotation.z -= dt * ((Math.PI * 2) / 58) * speedBoost;
    }
    if (middleRing.current) {
      middleRing.current.rotation.z += dt * ((Math.PI * 2) / 48) * speedBoost;
    }
    if (innerRing.current) {
      innerRing.current.rotation.z -= dt * ((Math.PI * 2) / 40) * speedBoost;
    }

    // Layer 2: 10 frosted glass aperture blades — 8s breathing cycle + scroll expansion
    const breath = 0.5 + 0.5 * Math.sin(t * ((Math.PI * 2) / 8));
    const apertureOpen = Math.min(1, breath * 0.45 + scrollOpen * 0.72);
    for (let i = 0; i < BLADE_COUNT; i++) {
      const blade = bladeRefs.current[i];
      if (!blade) continue;
      const baseAngle = (i / BLADE_COUNT) * Math.PI * 2;
      const radius = 0.76 + apertureOpen * 0.36;
      const angle = baseAngle + apertureOpen * 0.24;
      blade.position.x = Math.cos(angle) * radius;
      blade.position.y = Math.sin(angle) * radius;
      blade.position.z = (i % 2 === 0 ? 0.03 : -0.03) + (i / BLADE_COUNT - 0.5) * 0.12 - apertureOpen * 0.08;
      blade.rotation.z = angle - Math.PI / 2 - 0.34 - apertureOpen * 0.28;
      blade.rotation.x = 0.14;
    }

    // Layer 3: Inner Glowing Core — 4s pulse (100% -> 108% scale, intensity 0.6 -> 1.0 synchronized)
    const corePulseWave = 0.5 + 0.5 * Math.sin(t * ((Math.PI * 2) / 4));
    const scale = 1.0 + corePulseWave * 0.08;
    const glowFactor = (0.4 + 0.6 * scrollOpen) * (0.65 + 0.35 * corePulseWave);
    if (coreMesh.current) {
      coreMesh.current.scale.setScalar(scale);
    }
    if (coreHalo.current) {
      coreHalo.current.scale.setScalar(scale * (1.35 + 0.2 * apertureOpen));
    }
    if (coreHaloMat.current) {
      coreHaloMat.current.opacity = 0.22 + glowFactor * 0.34;
    }
    if (coreLight.current) {
      coreLight.current.intensity = 6 + glowFactor * 14;
      coreLight.current.position.x = MathUtils.lerp(coreLight.current.position.x, state.pointer.x * 0.45, 0.05);
      coreLight.current.position.y = MathUtils.lerp(coreLight.current.position.y, state.pointer.y * 0.45, 0.05);
    }

    // Layer 4: Update Caustic floor shader
    causticMaterial.uniforms.uTime!.value = t;
    causticMaterial.uniforms.uOpen!.value = apertureOpen;
    causticMaterial.uniforms.uPointer!.value = [state.pointer.x, state.pointer.y];

    // Gentle upward dust motes (0.5x parallax complement)
    const attr = moteGeom.current?.getAttribute("position") as BufferAttribute | undefined;
    if (attr) {
      const arr = attr.array as Float32Array;
      for (let i = 0; i < DUST_MOTE_COUNT; i++) {
        const idx = i * 3 + 1;
        let y = (arr[idx] ?? 0) + dt * (0.08 + (i % 3) * 0.02);
        if (y > 2.0) y = -1.7;
        arr[idx] = y;
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group>
      <group ref={tiltRoot} position={[0.15, 0.06, 0]}>
        {/* Layer 1: 3 Concentric Translucent Titanium & Glass Rings */}
        <mesh ref={outerRing} position={[0, 0, -0.18]}>
          <torusGeometry args={[2.08, 0.045, 16, 128]} />
          <meshPhysicalMaterial
            color={PALETTE.titanium}
            metalness={0.55}
            roughness={0.26}
            transmission={0.42}
            thickness={0.6}
            ior={1.45}
            clearcoat={0.9}
          />
        </mesh>

        <mesh ref={middleRing} position={[0, 0, -0.06]}>
          <torusGeometry args={[1.82, 0.032, 16, 128]} />
          <meshPhysicalMaterial
            color={PALETTE.periwinkle}
            metalness={0.25}
            roughness={0.16}
            transmission={0.78}
            thickness={0.9}
            ior={1.5}
            iridescence={0.95}
            iridescenceIOR={1.35}
            clearcoat={1.0}
          />
        </mesh>

        <mesh ref={innerRing} position={[0, 0, 0.08]}>
          <torusGeometry args={[1.52, 0.022, 16, 128]} />
          <meshPhysicalMaterial
            color={PALETTE.cyan}
            metalness={0.12}
            roughness={0.1}
            transmission={0.9}
            thickness={1.1}
            ior={1.52}
            iridescence={1.0}
            clearcoat={1.0}
          />
        </mesh>

        {/* Layer 2: 10 Overlapping Frosted Glass Aperture Blades */}
        <group>
          {Array.from({ length: BLADE_COUNT }).map((_, i) => (
            <mesh
              key={i}
              ref={(el) => {
                bladeRefs.current[i] = el;
              }}
              geometry={bladeGeom}
            >
              <meshPhysicalMaterial
                color={PALETTE.ice}
                transmission={0.94}
                thickness={0.85}
                roughness={0.12}
                metalness={0.04}
                ior={1.5}
                iridescence={1.0}
                iridescenceIOR={1.3}
                iridescenceThicknessRange={[120, 420]}
                clearcoat={1.0}
                clearcoatRoughness={0.06}
                attenuationColor={cyanAttenuation}
                attenuationDistance={2.2}
                transparent
                opacity={0.9}
              />
            </mesh>
          ))}
        </group>

        {/* Layer 3: Soft Pulsating Icy Cyan Core */}
        <mesh ref={coreMesh} position={[0, 0, -0.25]}>
          <sphereGeometry args={[0.42, 32, 32]} />
          <meshBasicMaterial color={PALETTE.cyan} toneMapped={false} />
        </mesh>
        <mesh ref={coreHalo} position={[0, 0, -0.25]}>
          <sphereGeometry args={[0.72, 32, 32]} />
          <meshBasicMaterial
            ref={coreHaloMat}
            color={PALETTE.cyan}
            transparent
            opacity={0.35}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <pointLight ref={coreLight} position={[0, 0, 0.25]} intensity={14} distance={16} color={PALETTE.cyan} />
      </group>

      {/* Layer 4: Drifting Caustic Light Floor Shader */}
      <mesh position={[0.15, -2.08, -0.8]} rotation={[-Math.PI / 2.08, 0, 0]}>
        <planeGeometry args={[9.5, 8.5]} />
        <primitive object={causticMaterial} attach="material" />
      </mesh>

      {/* Ambient Floating Dust Motes */}
      <points>
        <bufferGeometry ref={moteGeom} />
        <pointsMaterial
          color={PALETTE.ice}
          size={0.022}
          transparent
          opacity={0.32}
          blending={AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function NuveproHologramScene() {
  const wrapper = useRef<HTMLDivElement>(null);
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
    <div ref={wrapper} className="h-full w-full">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.02, 5.6], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.85} color={PALETTE.slateAmbient} />
        <directionalLight position={[4, 5, 4]} intensity={1.7} color={PALETTE.ice} />
        <pointLight position={[-4.5, 1.8, 3]} intensity={14} distance={22} color={PALETTE.cyan} />
        <pointLight position={[4.5, -1.5, 3]} intensity={11} distance={22} color={PALETTE.periwinkle} />
        <pointLight position={[0, -3, 2]} intensity={5} distance={16} color={PALETTE.rose} />
        <HolographicIrisScene
          reducedMotion={reducedMotion}
          onReady={() => wrapper.current?.setAttribute("data-scene-ready", "true")}
        />
        <Environment resolution={256}>
          <Lightformer intensity={2.4} color={PALETTE.ice} position={[0, 5, -2]} scale={[10, 10, 1]} />
          <Lightformer
            intensity={2.0}
            color={PALETTE.cyan}
            position={[-5, 1.5, -1]}
            rotation-y={Math.PI / 2}
            scale={[18, 1.4, 1]}
          />
          <Lightformer
            intensity={1.8}
            color={PALETTE.periwinkle}
            position={[5, -1.5, -1]}
            rotation-y={-Math.PI / 2}
            scale={[18, 1.4, 1]}
          />
          <Lightformer
            intensity={1.1}
            color={PALETTE.rose}
            position={[0, -4, 1]}
            rotation-x={Math.PI / 2}
            scale={[14, 1.2, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}
