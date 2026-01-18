import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Earth } from "./Earth";
import { MissionOrbits } from "./MissionOrbits";
import { Nebula } from "./Nebula";
import { Satellite } from "./Satellite";
import type { Mission } from "../../types";

interface SceneProps {
  missions?: Mission[];
}

export const Scene: React.FC<SceneProps> = ({ missions = [] }) => {
  return (
    <div className="h-[500px] w-full rounded-xl overflow-hidden border border-space-800 bg-space-900/50 relative group scanline-overlay">
      <div className="absolute top-4 left-4 z-10 pointer-events-none">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          DEEP SPACE TELEMETRY
        </h2>
        <div className="text-[10px] text-brand-400 font-mono mt-1 tracking-widest uppercase">
          Objects: {missions.length + 1} // Uplink: Established
        </div>
      </div>

      <Canvas camera={{ position: [0, 5, 15], fov: 45, far: 100 }}>
        <color attach="background" args={["#020205"]} />

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          autoRotate={false}
          minDistance={6}
          maxDistance={25}
          dampingFactor={0.05}
          enableDamping={true}
        />

        <Stars
          radius={50}
          depth={50}
          count={6000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />
        <Nebula />

        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={2.5} color="#ffffff" />
        <spotLight
          position={[-10, 10, 10]}
          angle={0.15}
          penumbra={1}
          intensity={2}
          color="#38bdf8"
        />

        <Earth />
        <Satellite />
        <MissionOrbits missions={missions} />
      </Canvas>
    </div>
  );
};
