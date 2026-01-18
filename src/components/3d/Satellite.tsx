import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const Satellite = () => {
  const satRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (satRef.current) {
      // Slow orbital drift
      const t = state.clock.getElapsedTime() * 0.2;
      satRef.current.position.x = Math.cos(t) * 5;
      satRef.current.position.z = Math.sin(t) * 5;
      satRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={satRef}>
      {/* Satellite Body */}
      <mesh>
        <cylinderGeometry args={[0.2, 0.2, 0.5, 8]} />
        <meshStandardMaterial color="#94a3b8" metalness={1} roughness={0.3} />
      </mesh>

      {/* Solar Panel Left */}
      <mesh position={[-0.6, 0, 0]}>
        <boxGeometry args={[0.8, 0.3, 0.05]} />
        <meshStandardMaterial
          color="#1e40af"
          emissive="#1e3a8a"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Solar Panel Right */}
      <mesh position={[0.6, 0, 0]}>
        <boxGeometry args={[0.8, 0.3, 0.05]} />
        <meshStandardMaterial
          color="#1e40af"
          emissive="#1e3a8a"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Antenna */}
      <mesh position={[0, 0.3, 0]}>
        <coneGeometry args={[0.1, 0.2, 8]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
    </group>
  );
};
