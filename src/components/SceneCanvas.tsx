import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, Mesh } from "three";
import { roleModes, type RoleId } from "../content/portfolio";

type SceneCanvasProps = {
  activeMode: RoleId;
};

const satellites: Array<{ position: [number, number, number]; scale: number }> = [
  { position: [-2.9, 1.4, -0.8], scale: 0.34 },
  { position: [2.7, 1.1, 0.5], scale: 0.26 },
  { position: [3.2, -1.2, -0.6], scale: 0.21 },
  { position: [-2.5, -1.8, 0.4], scale: 0.3 },
  { position: [0.2, 2.7, -1.2], scale: 0.18 },
];

const particles: Array<{ position: [number, number, number]; scale: number }> = [
  { position: [-4.8, 2.4, -1.5], scale: 0.06 },
  { position: [-3.9, -1.8, 0.7], scale: 0.05 },
  { position: [-3.4, 0.8, -0.5], scale: 0.04 },
  { position: [-2.8, -2.6, -1.4], scale: 0.05 },
  { position: [-1.9, 2.8, -0.7], scale: 0.04 },
  { position: [-1.2, -3.1, 0.8], scale: 0.05 },
  { position: [-0.3, 3.2, -1.3], scale: 0.05 },
  { position: [0.8, -2.7, -0.8], scale: 0.06 },
  { position: [1.5, 2.5, 0.9], scale: 0.04 },
  { position: [2.8, -2.3, -1.2], scale: 0.05 },
  { position: [3.4, 1.6, -0.3], scale: 0.05 },
  { position: [4.2, -0.4, -1.5], scale: 0.04 },
];

function BackdropField({ activeMode }: SceneCanvasProps) {
  const accent = roleModes[activeMode].palette;
  const planeRef = useRef<Mesh>(null);
  const haloRef = useRef<Mesh>(null);
  const particleRefs = useRef<Array<Mesh | null>>([]);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();

    if (planeRef.current) {
      planeRef.current.rotation.z += delta * 0.03;
      planeRef.current.position.y = -1.1 + Math.sin(elapsed * 0.35) * 0.12;
    }

    if (haloRef.current) {
      haloRef.current.rotation.z -= delta * 0.05;
      haloRef.current.scale.x = 11.4 + Math.sin(elapsed * 0.6) * 0.18;
      haloRef.current.scale.y = 11.4 + Math.sin(elapsed * 0.6) * 0.18;
    }

    particleRefs.current.forEach((particle, index) => {
      if (!particle) {
        return;
      }

      const base = particles[index];
      particle.position.y = base.position[1] + Math.sin(elapsed * 0.45 + index) * 0.18;
      particle.position.x = base.position[0] + Math.cos(elapsed * 0.35 + index) * 0.12;
    });
  });

  return (
    <>
      <mesh
        ref={planeRef}
        position={[0, -1.1, -4.1]}
        rotation={[-1.08, 0, 0.12]}
        scale={[13.8, 8.2, 1]}
      >
        <planeGeometry args={[1, 1, 26, 16]} />
        <meshBasicMaterial
          color={accent.secondary}
          transparent
          opacity={0.16}
          wireframe
        />
      </mesh>

      <mesh ref={haloRef} position={[0, 0.2, -5.8]} scale={[11.4, 11.4, 1]}>
        <ringGeometry args={[0.92, 0.95, 128]} />
        <meshBasicMaterial color={accent.primary} transparent opacity={0.18} />
      </mesh>

      <mesh position={[0, 0.1, -6.6]} scale={[12.5, 6.8, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color={accent.primary} transparent opacity={0.06} />
      </mesh>

      {particles.map((particle, index) => (
        <mesh
          key={particle.position.join("-")}
          position={particle.position}
          scale={particle.scale}
          ref={(node: Mesh | null) => {
            particleRefs.current[index] = node;
          }}
        >
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color={accent.primary} transparent opacity={0.9} />
        </mesh>
      ))}
    </>
  );
}

function Orbiters({ activeMode }: SceneCanvasProps) {
  const accent = roleModes[activeMode].palette;
  const orbRefs = useRef<Array<Mesh | null>>([]);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    orbRefs.current.forEach((orb, index) => {
      if (!orb) {
        return;
      }

      const base = satellites[index];
      orb.position.x = base.position[0] + Math.sin(elapsed * 0.8 + index) * 0.22;
      orb.position.y = base.position[1] + Math.cos(elapsed * 0.9 + index) * 0.18;
      orb.position.z = base.position[2] + Math.sin(elapsed * 0.7 + index) * 0.16;
    });
  });

  return (
    <>
      {satellites.map((satellite, index) => (
        <mesh
          key={satellite.position.join("-")}
          position={satellite.position}
          scale={satellite.scale}
          ref={(node: Mesh | null) => {
            orbRefs.current[index] = node;
          }}
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial
            color={accent.warm}
            emissive={accent.glow}
            emissiveIntensity={0.8}
            metalness={0.25}
            roughness={0.3}
          />
        </mesh>
      ))}
    </>
  );
}

function SignalCore({ activeMode }: SceneCanvasProps) {
  const clusterRef = useRef<Group>(null);
  const accent = roleModes[activeMode].palette;

  useFrame((state, delta) => {
    if (!clusterRef.current) {
      return;
    }

    clusterRef.current.rotation.y += delta * 0.14;
    clusterRef.current.rotation.x = state.pointer.y * 0.14;
    clusterRef.current.rotation.z = state.pointer.x * 0.06;
  });

  return (
    <group ref={clusterRef}>
      <mesh scale={1.65}>
        <icosahedronGeometry args={[1, 1]} />
        <meshPhysicalMaterial
          color={accent.primary}
          emissive={accent.glow}
          emissiveIntensity={1.05}
          roughness={0.15}
          metalness={0.38}
          transmission={0.18}
          thickness={0.8}
        />
      </mesh>

      <mesh rotation={[0.7, 0.2, 0.4]} scale={2.2}>
        <torusGeometry args={[1.25, 0.018, 16, 160]} />
        <meshBasicMaterial color={accent.secondary} transparent opacity={0.85} />
      </mesh>

      <mesh rotation={[1.2, 0.9, 0.1]} scale={2.7}>
        <torusGeometry args={[1.2, 0.02, 12, 140]} />
        <meshBasicMaterial color={accent.primary} transparent opacity={0.46} />
      </mesh>

      <Orbiters activeMode={activeMode} />
    </group>
  );
}

export function SceneCanvas({ activeMode }: SceneCanvasProps) {
  const accent = roleModes[activeMode].palette;

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      className="scene-canvas"
      camera={{ position: [0, 0, 9], fov: 38 }}
    >
      <fog attach="fog" args={["#06101d", 9, 18]} />
      <ambientLight intensity={0.85} />
      <pointLight position={[4, 3, 5]} intensity={25} color={accent.primary} />
      <pointLight position={[-4, -3, 2]} intensity={16} color={accent.secondary} />
      <pointLight position={[0, 3, -4]} intensity={12} color={accent.warm} />

      <BackdropField activeMode={activeMode} />
      <SignalCore activeMode={activeMode} />
    </Canvas>
  );
}
