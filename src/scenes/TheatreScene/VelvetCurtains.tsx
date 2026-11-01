import React, { useMemo } from 'react';
import * as THREE from 'three';

interface VelvetCurtainsProps {
  openProgress: number; // 0 (closed) to 1 (fully parted)
}

export const VelvetCurtains: React.FC<VelvetCurtainsProps> = ({ openProgress }) => {
  // Generate pleated curtain geometry
  const curtainGeometry = useMemo(() => {
    const width = 11;
    const height = 15;
    const segmentsX = 32;
    const segmentsY = 16;
    const geom = new THREE.PlaneGeometry(width, height, segmentsX, segmentsY);
    const pos = geom.attributes.position;

    // Displace z vertices to create deep fabric folds / pleats
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const wave = Math.sin(x * 3.5) * 0.35 + Math.sin(x * 7.0) * 0.12;
      pos.setZ(i, wave);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Burgundy velvet material
  const velvetMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#4A0B18'),
      roughness: 0.88,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
  }, []);

  // Left and Right curtain X offsets based on openProgress
  // When openProgress is 0: left is at -5.4, right is at 5.4 (meeting in the middle)
  // When openProgress is 1: left is at -17, right is at 17 (curtains parted past screen)
  const leftX = -5.4 - openProgress * 12.0;
  const rightX = 5.4 + openProgress * 12.0;

  return (
    <group position={[0, 4.6, -15.5]}>
      {/* Top Gold Valance / Pelmet */}
      <mesh position={[0, 7.2, 0.4]}>
        <boxGeometry args={[26, 1.2, 0.8]} />
        <meshStandardMaterial
          color="#300812"
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>
      {/* Gold Valance Trim */}
      <mesh position={[0, 6.6, 0.85]}>
        <boxGeometry args={[26.2, 0.15, 0.15]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Left Curtain */}
      <mesh
        position={[leftX, 0, 0]}
        geometry={curtainGeometry}
        material={velvetMaterial}
        scale={[Math.max(0.2, 1 - openProgress * 0.55), 1, 1]}
      />

      {/* Right Curtain */}
      <mesh
        position={[rightX, 0, 0]}
        geometry={curtainGeometry}
        material={velvetMaterial}
        scale={[Math.max(0.2, 1 - openProgress * 0.55), 1, 1]}
      />
    </group>
  );
};
