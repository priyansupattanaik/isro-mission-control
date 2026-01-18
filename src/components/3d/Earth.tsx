import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";

export const Earth = () => {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (earthRef.current) {
      earthRef.current.rotation.y = t * 0.005;
    }
    if (cloudsRef.current) {
      // Clouds move at a different speed and tilt for realism
      cloudsRef.current.rotation.y = t * 0.008;
      cloudsRef.current.rotation.z = Math.sin(t * 0.05) * 0.1;
    }
  });

  return (
    <group>
      {/* 1. SOLID PLANET CORE */}
      <Sphere ref={earthRef} args={[2, 64, 64]}>
        <meshPhongMaterial
          color="#1e3a8a"
          emissive="#111827"
          specular="#60a5fa"
          shininess={20}
        />
      </Sphere>

      {/* 2. DYNAMIC CLOUD LAYER */}
      <Sphere ref={cloudsRef} args={[2.05, 64, 64]}>
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.15}
          alphaMap={new THREE.TextureLoader().load(
            "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_2048.png",
          )}
          roughness={1}
          metalness={0}
        />
      </Sphere>

      {/* 3. ATMOSPHERIC GLOW (Fresnel Effect) */}
      <Sphere ref={atmosphereRef} args={[2.15, 64, 64]}>
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.05}
          wireframe={false}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
};
