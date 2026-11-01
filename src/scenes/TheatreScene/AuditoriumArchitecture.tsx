import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useAudioStore } from '../../store/useAudioStore';

export const AuditoriumArchitecture: React.FC = () => {
  const audioIntensity = useAudioStore((s) => s.audioIntensity);

  // Materials
  const floorCarpetMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#0D0D10'),
        roughness: 0.95,
        metalness: 0.05,
      }),
    []
  );

  const aisleCarpetMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#380913'), // Rich velvet aisle carpet
        roughness: 0.92,
        metalness: 0.05,
      }),
    []
  );

  const acousticPanelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#141318'),
        roughness: 0.75,
        metalness: 0.2,
      }),
    []
  );

  const goldTrimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D4AF37'),
        roughness: 0.35,
        metalness: 0.85,
      }),
    []
  );

  const wallSconceGlowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#E8D49A'),
        emissive: new THREE.Color('#D4AF37'),
        emissiveIntensity: 0.8 + audioIntensity * 0.4,
        roughness: 0.2,
      }),
    [audioIntensity]
  );

  // Rows tiering steps
  const rowCount = 8;

  return (
    <group>
      {/* 1. Main Tiered Auditorium Floor & Central Aisle */}
      {Array.from({ length: rowCount }).map((_, idx) => {
        const z = -7 + idx * 1.9;
        const y = 0.2 + idx * 0.45;
        return (
          <group key={`tier-${idx}`} position={[0, y - 0.2, z]}>
            {/* Left and Right Tiered Seating Platforms */}
            <mesh position={[-6.2, 0, 0]} material={floorCarpetMat} receiveShadow>
              <boxGeometry args={[10.5, 0.45, 1.9]} />
            </mesh>
            <mesh position={[6.2, 0, 0]} material={floorCarpetMat} receiveShadow>
              <boxGeometry args={[10.5, 0.45, 1.9]} />
            </mesh>

            {/* Central Aisle Carpet Strip */}
            <mesh position={[0, 0.02, 0]} material={aisleCarpetMat} receiveShadow>
              <boxGeometry args={[2.2, 0.45, 1.9]} />
            </mesh>

            {/* Gold Step Runner Lights along the Aisle */}
            <mesh position={[-1.15, 0.24, 0.9]}>
              <cylinderGeometry args={[0.025, 0.025, 0.2, 8]} />
              <meshStandardMaterial
                color="#D4AF37"
                emissive="#D4AF37"
                emissiveIntensity={1.2 + audioIntensity * 0.8}
              />
            </mesh>
            <mesh position={[1.15, 0.24, 0.9]}>
              <cylinderGeometry args={[0.025, 0.025, 0.2, 8]} />
              <meshStandardMaterial
                color="#D4AF37"
                emissive="#D4AF37"
                emissiveIntensity={1.2 + audioIntensity * 0.8}
              />
            </mesh>
          </group>
        );
      })}

      {/* 2. Side Acoustic Grooved Walls */}
      {/* Left Wall */}
      <group position={[-11.5, 6, 0]}>
        <mesh material={acousticPanelMat} receiveShadow>
          <boxGeometry args={[0.6, 14, 30]} />
        </mesh>
        {/* Acoustic Architectural Vertical Ribs & Gold Sconces */}
        {[-10, -5, 0, 5, 10].map((zPos, sIdx) => (
          <group key={`sconce-l-${sIdx}`} position={[0.35, 0, zPos]}>
            <mesh material={goldTrimMat}>
              <boxGeometry args={[0.1, 8, 0.3]} />
            </mesh>
            {/* Sconce fixture */}
            <mesh position={[0.08, 0.5, 0]} material={wallSconceGlowMat}>
              <cylinderGeometry args={[0.12, 0.08, 0.5, 16]} />
            </mesh>
            <pointLight
              position={[0.3, 0.5, 0]}
              color="#E8D49A"
              intensity={0.65 + audioIntensity * 0.5}
              distance={6}
              decay={2}
            />
          </group>
        ))}
      </group>

      {/* Right Wall */}
      <group position={[11.5, 6, 0]}>
        <mesh material={acousticPanelMat} receiveShadow>
          <boxGeometry args={[0.6, 14, 30]} />
        </mesh>
        {/* Right Wall Sconces */}
        {[-10, -5, 0, 5, 10].map((zPos, sIdx) => (
          <group key={`sconce-r-${sIdx}`} position={[-0.35, 0, zPos]}>
            <mesh material={goldTrimMat}>
              <boxGeometry args={[0.1, 8, 0.3]} />
            </mesh>
            <mesh position={[-0.08, 0.5, 0]} material={wallSconceGlowMat}>
              <cylinderGeometry args={[0.12, 0.08, 0.5, 16]} />
            </mesh>
            <pointLight
              position={[-0.3, 0.5, 0]}
              color="#E8D49A"
              intensity={0.65 + audioIntensity * 0.5}
              distance={6}
              decay={2}
            />
          </group>
        ))}
      </group>

      {/* 3. Ceiling Architecture with Recessed Spot Baffles */}
      <group position={[0, 12.8, 0]}>
        <mesh material={acousticPanelMat}>
          <boxGeometry args={[23.5, 0.6, 32]} />
        </mesh>
        {/* Ceiling Baffles with Gold Edges */}
        {[-12, -7, -2, 3, 8].map((zBaffle, bIdx) => (
          <group key={`baffle-${bIdx}`} position={[0, -0.4, zBaffle]}>
            <mesh material={acousticPanelMat}>
              <boxGeometry args={[21, 0.3, 0.6]} />
            </mesh>
            <mesh position={[0, -0.16, 0]} material={goldTrimMat}>
              <boxGeometry args={[21.1, 0.04, 0.62]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 4. Rear Auditorium Back Wall */}
      <mesh position={[0, 6, 14.5]} material={acousticPanelMat}>
        <boxGeometry args={[23.5, 14, 0.8]} />
      </mesh>
    </group>
  );
};
