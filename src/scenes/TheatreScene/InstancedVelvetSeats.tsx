import React, { useRef, useLayoutEffect, useMemo } from 'react';
import * as THREE from 'three';

export const InstancedVelvetSeats: React.FC = () => {
  const cushionMeshRef = useRef<THREE.InstancedMesh>(null);
  const backrestMeshRef = useRef<THREE.InstancedMesh>(null);
  const armrestMeshRef = useRef<THREE.InstancedMesh>(null);
  const cupholderMeshRef = useRef<THREE.InstancedMesh>(null);
  const headrestMeshRef = useRef<THREE.InstancedMesh>(null);

  const rows = 8;
  const seatsPerRow = 12;
  const totalSeats = rows * seatsPerRow;

  // Chair dimensions
  const seatWidth = 0.85;
  const seatDepth = 0.75;
  const seatHeight = 0.22;

  // Shared Geometries
  const cushionGeom = useMemo(() => new THREE.BoxGeometry(seatWidth, seatHeight, seatDepth), []);
  const backrestGeom = useMemo(() => new THREE.BoxGeometry(seatWidth, 0.9, 0.18), []);
  const headrestGeom = useMemo(() => new THREE.BoxGeometry(seatWidth * 0.88, 0.24, 0.14), []);
  const armrestGeom = useMemo(() => new THREE.BoxGeometry(0.14, 0.35, seatDepth * 0.9), []);
  const cupholderGeom = useMemo(() => new THREE.CylinderGeometry(0.045, 0.045, 0.08, 14), []);

  // Shared Materials
  const velvetBurgundy = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#8E162E'),
        roughness: 0.62,
        metalness: 0.18,
      }),
    []
  );

  const velvetDarkBackrest = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#741125'),
        roughness: 0.65,
        metalness: 0.15,
      }),
    []
  );

  const velvetDarkArmrest = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#22070E'),
        roughness: 0.5,
        metalness: 0.25,
      }),
    []
  );

  const metallicGold = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#D4AF37'),
        roughness: 0.28,
        metalness: 0.92,
      }),
    []
  );

  useLayoutEffect(() => {
    if (
      !cushionMeshRef.current ||
      !backrestMeshRef.current ||
      !armrestMeshRef.current ||
      !cupholderMeshRef.current ||
      !headrestMeshRef.current
    )
      return;

    const dummy = new THREE.Object3D();
    let seatIndex = 0;

    for (let r = 0; r < rows; r++) {
      const zPos = -7 + r * 1.9;
      const yTier = 0.2 + r * 0.45;

      for (let s = 0; s < seatsPerRow; s++) {
        const xOffset = (s - (seatsPerRow - 1) / 2) * 1.35;
        // Central aisle gap
        const xPos = s >= 6 ? xOffset + 0.9 : xOffset - 0.9;

        // 1. Cushion
        dummy.position.set(xPos, yTier + 0.4, zPos);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        cushionMeshRef.current.setMatrixAt(seatIndex, dummy.matrix);

        // 2. Backrest (slightly reclined backward)
        dummy.position.set(xPos, yTier + 0.92, zPos - 0.3);
        dummy.rotation.set(THREE.MathUtils.degToRad(-10), 0, 0);
        dummy.updateMatrix();
        backrestMeshRef.current.setMatrixAt(seatIndex, dummy.matrix);

        // 3. Headrest
        dummy.position.set(xPos, yTier + 1.38, zPos - 0.38);
        dummy.rotation.set(THREE.MathUtils.degToRad(-10), 0, 0);
        dummy.updateMatrix();
        headrestMeshRef.current.setMatrixAt(seatIndex, dummy.matrix);

        // 4. Armrest (placed on the right side of seat)
        dummy.position.set(xPos + seatWidth / 2 + 0.08, yTier + 0.55, zPos);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        armrestMeshRef.current.setMatrixAt(seatIndex, dummy.matrix);

        // 5. Gold Cup holder on armrest
        dummy.position.set(xPos + seatWidth / 2 + 0.08, yTier + 0.74, zPos + 0.22);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        cupholderMeshRef.current.setMatrixAt(seatIndex, dummy.matrix);

        seatIndex++;
      }
    }

    cushionMeshRef.current.instanceMatrix.needsUpdate = true;
    backrestMeshRef.current.instanceMatrix.needsUpdate = true;
    headrestMeshRef.current.instanceMatrix.needsUpdate = true;
    armrestMeshRef.current.instanceMatrix.needsUpdate = true;
    cupholderMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [rows, seatsPerRow]);

  return (
    <group>
      <instancedMesh
        ref={cushionMeshRef}
        args={[cushionGeom, velvetBurgundy, totalSeats]}
        castShadow
        receiveShadow
      />
      <instancedMesh
        ref={backrestMeshRef}
        args={[backrestGeom, velvetDarkBackrest, totalSeats]}
        castShadow
        receiveShadow
      />
      <instancedMesh
        ref={headrestMeshRef}
        args={[headrestGeom, velvetBurgundy, totalSeats]}
        castShadow
      />
      <instancedMesh
        ref={armrestMeshRef}
        args={[armrestGeom, velvetDarkArmrest, totalSeats]}
        castShadow
        receiveShadow
      />
      <instancedMesh
        ref={cupholderMeshRef}
        args={[cupholderGeom, metallicGold, totalSeats]}
        castShadow
      />
    </group>
  );
};
