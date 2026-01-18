import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const Nebula = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  // Optimized Shader for better visibility
  const nebulaMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;

      // Fractional Brownian Motion for cloud effect
      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }

      void main() {
        vec2 uv = vUv * 4.0;
        float n = noise(uv + uTime * 0.05);
        
        // Deep Space Colors
        vec3 color1 = vec3(0.04, 0.05, 0.1); // Deep Navy
        vec3 color2 = vec3(0.1, 0.2, 0.4);   // Nebula Blue
        
        vec3 finalColor = mix(color1, color2, n);
        float dist = length(vUv - 0.5);
        
        gl_FragColor = vec4(finalColor, 0.15); // Adjust 0.15 for brightness
      }
    `,
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false, // Prevents the nebula from blocking stars
  });

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value =
        state.clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Reduced size from 25 to 18 to ensure it stays in camera view */}
      <sphereGeometry args={[18, 32, 32]} />
      <primitive object={nebulaMaterial} attach="material" />
    </mesh>
  );
};
