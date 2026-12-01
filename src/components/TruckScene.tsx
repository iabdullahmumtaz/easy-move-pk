import { ContactShadows, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import type { Group } from "three";

const navy = "#0c2344";
const cab = "#f7f9fb";
const boxColor = "#e39a4a";
const boxLight = "#f0c48a";

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.26, 0.26, 0.18, 24]} />
        <meshStandardMaterial color={navy} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.04, 16]} />
        <meshStandardMaterial color={cab} />
      </mesh>
    </group>
  );
}

function HouseMark() {
  return (
    <group position={[-0.08, 1.08, -0.55]}>
      <mesh position={[0, 0.78, 0]}>
        <boxGeometry args={[1.35, 0.85, 0.72]} />
        <meshStandardMaterial color="#f4f7fb" />
      </mesh>
      <mesh position={[0, 1.45, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.05, 0.62, 4]} />
        <meshStandardMaterial color={navy} />
      </mesh>
      <mesh position={[-0.48, 1.42, 0]}>
        <boxGeometry args={[0.16, 0.32, 0.16]} />
        <meshStandardMaterial color={navy} />
      </mesh>
      <mesh position={[0.12, 0.95, 0.37]}>
        <boxGeometry args={[0.28, 0.28, 0.05]} />
        <meshStandardMaterial color={navy} />
      </mesh>
    </group>
  );
}

function MoversTruck() {
  return (
    <group>
      <mesh position={[-0.15, 0.5, 0]}>
        <boxGeometry args={[1.9, 0.08, 1.2]} />
        <meshStandardMaterial color={navy} />
      </mesh>
      <mesh position={[-0.15, 1.48, 0]}>
        <boxGeometry args={[1.9, 0.08, 1.2]} />
        <meshStandardMaterial color={navy} />
      </mesh>
      <mesh position={[-0.15, 0.99, -0.56]}>
        <boxGeometry args={[1.9, 0.98, 0.08]} />
        <meshStandardMaterial color={navy} />
      </mesh>
      <mesh position={[0.78, 0.99, 0]}>
        <boxGeometry args={[0.08, 0.98, 1.2]} />
        <meshStandardMaterial color={navy} />
      </mesh>
      <mesh position={[-1.08, 0.99, 0]}>
        <boxGeometry args={[0.08, 0.98, 1.2]} />
        <meshStandardMaterial color={navy} />
      </mesh>

      <RoundedBox args={[0.55, 0.36, 0.42]} radius={0.05} position={[-0.55, 0.76, 0.05]}>
        <meshStandardMaterial color="#1c3f6b" />
      </RoundedBox>
      <RoundedBox args={[0.34, 0.3, 0.32]} radius={0.03} position={[-0.05, 0.73, 0.12]}>
        <meshStandardMaterial color={boxColor} />
      </RoundedBox>
      <RoundedBox args={[0.28, 0.24, 0.28]} radius={0.03} position={[0.02, 1.0, 0.08]}>
        <meshStandardMaterial color={boxLight} />
      </RoundedBox>
      <RoundedBox args={[0.3, 0.24, 0.28]} radius={0.03} position={[-0.32, 0.7, 0.18]}>
        <meshStandardMaterial color={boxColor} />
      </RoundedBox>
      <mesh position={[0.28, 0.66, 0.12]}>
        <cylinderGeometry args={[0.07, 0.06, 0.12, 16]} />
        <meshStandardMaterial color="#f7f9fb" />
      </mesh>
      <mesh position={[0.28, 0.82, 0.12]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#2f9e5a" />
      </mesh>

      <mesh position={[-0.15, 0.32, 0.95]} rotation={[1.05, 0, 0]}>
        <boxGeometry args={[0.42, 0.045, 0.78]} />
        <meshStandardMaterial color="#d5dee6" />
      </mesh>

      <RoundedBox args={[1.02, 0.86, 1.12]} radius={0.08} position={[1.22, 0.92, 0]}>
        <meshStandardMaterial color={cab} roughness={0.38} />
      </RoundedBox>
      <mesh position={[1.22, 0.58, 0]}>
        <boxGeometry args={[1.04, 0.12, 1.14]} />
        <meshStandardMaterial color={navy} />
      </mesh>
      <mesh position={[1.55, 1.08, 0]}>
        <boxGeometry args={[0.28, 0.32, 0.9]} />
        <meshStandardMaterial color="#16365f" roughness={0.25} />
      </mesh>
      <mesh position={[1.74, 0.78, 0.32]}>
        <boxGeometry args={[0.04, 0.1, 0.16]} />
        <meshStandardMaterial color="#fff6ea" />
      </mesh>
      <mesh position={[1.74, 0.78, -0.32]}>
        <boxGeometry args={[0.04, 0.1, 0.16]} />
        <meshStandardMaterial color="#fff6ea" />
      </mesh>

      <Wheel position={[-0.72, 0.26, 0.62]} />
      <Wheel position={[-0.72, 0.26, -0.62]} />
      <Wheel position={[1.35, 0.26, 0.62]} />
      <Wheel position={[1.35, 0.26, -0.62]} />
    </group>
  );
}

function Streaks({ animate }: { animate: boolean }) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    const group = ref.current;
    if (!group || !animate) return;
    group.children.forEach((child, index) => {
      const speed = 0.55 + index * 0.08;
      child.position.x = ((clock.elapsedTime * speed + index * 0.45) % 1.4) - 1.4;
    });
  });
  return (
    <group ref={ref} position={[-1.95, 1.15, 0.2]}>
      {[0, 1, 2, 3].map((index) => (
        <mesh key={index} position={[0, -index * 0.16, 0]}>
          <boxGeometry args={[0.72 - index * 0.1, 0.055, 0.055]} />
          <meshStandardMaterial color={index % 2 === 0 ? "#f36b21" : navy} />
        </mesh>
      ))}
    </group>
  );
}

function Rig({ animate }: { animate: boolean }) {
  const ref = useRef<Group>(null);
  const camera = useThree((state) => state.camera);

  useLayoutEffect(() => {
    camera.position.set(0.15, 1.9, 6.6);
    camera.lookAt(0.12, 0.85, 0);
  }, [camera]);

  useFrame(({ clock }) => {
    const group = ref.current;
    if (!group || !animate) return;
    const t = clock.elapsedTime;
    group.rotation.y = 0.28 + Math.sin(t * 0.4) * 0.1;
    group.position.y = Math.sin(t * 0.8) * 0.04;
  });

  return (
    <group ref={ref} position={[0.35, -0.08, 0]} rotation={[0, 0.22, 0]} scale={0.92}>
      <HouseMark />
      <MoversTruck />
      <Streaks animate={animate} />
    </group>
  );
}

export default function TruckScene() {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas
      camera={{ position: [0.15, 1.9, 6.6], fov: 32 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      frameloop={reduce ? "demand" : "always"}
    >
      <color attach="background" args={["#f4efe8"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 4]} intensity={1.35} />
      <directionalLight position={[-3, 2, 1]} intensity={0.45} color="#ffb088" />
      <Rig animate={!reduce} />
      <ContactShadows position={[0.2, 0, 0]} opacity={0.35} scale={8} blur={2.4} far={3} />
    </Canvas>
  );
}
