import React, { useMemo } from "react";
import * as THREE from "three";
// FIX: Added 'type' keyword
import type { Mission } from "../../types";

interface MissionOrbitsProps {
  missions: Mission[];
}

export const MissionOrbits: React.FC<MissionOrbitsProps> = ({ missions }) => {
  const orbits = useMemo(() => {
    return missions.map((mission, i) => {
      let radius = 2.5;
      let color = "#38bdf8";

      const orbitType = mission.orbit.toLowerCase();

      if (orbitType.includes("geo") || orbitType.includes("gto")) {
        radius = 4.5;
        color = "#a855f7";
      } else if (orbitType.includes("lunar")) {
        radius = 7;
        color = "#e2e8f0";
      } else if (orbitType.includes("martian")) {
        radius = 9;
        color = "#ef4444";
      }

      const seed = parseInt(mission.id) || i;
      const rotationX = Math.PI / 2 + (seed % 5) * 0.2;
      const rotationY = (seed % 10) * 0.5;

      return {
        id: mission.id,
        radius,
        color,
        rotation: [rotationX, rotationY, 0] as [number, number, number],
      };
    });
  }, [missions]);

  return (
    <group>
      {orbits.map((orbit) => (
        <group key={orbit.id} rotation={orbit.rotation}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[orbit.radius, 0.02, 16, 100]} />
            <meshBasicMaterial color={orbit.color} transparent opacity={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
