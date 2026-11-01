import React, { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { MOCK_MOVIES } from '../../data/mockData';

interface CinemaScreenProps {
  isPoweredOn: boolean;
  videoSrc?: string;
}

export const CinemaScreen: React.FC<CinemaScreenProps> = ({
  isPoweredOn,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  // Curved IMAX screen geometry with normalized UVs and realistic inward bend
  const curvedGeometry = useMemo(() => {
    const width = 25;
    const height = 10.5;
    const segments = 48;
    const geom = new THREE.PlaneGeometry(width, height, segments, 1);

    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      // Inward bend toward audience
      const z = Math.pow(x / (width / 2), 2) * -1.8;
      pos.setZ(i, z);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Pre-load vivid cinematic movie image for realistic screen projection
  const { canvas, ctx, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1920;
    c.height = 1080;
    const context = c.getContext('2d')!;

    // Initial placeholder
    const grad = context.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, '#150308');
    grad.addColorStop(0.5, '#450B17');
    grad.addColorStop(1, '#0C0A10');
    context.fillStyle = grad;
    context.fillRect(0, 0, c.width, c.height);

    const tex = new THREE.CanvasTexture(c);
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return { canvas: c, ctx: context, texture: tex };
  }, []);

  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = MOCK_MOVIES[0].backdrop;
    img.onload = () => {
      imageRef.current = img;
    };
  }, []);

  // Render animated cinematic frame loop
  useFrame(({ clock }) => {
    if (!ctx) return;
    const t = clock.getElapsedTime();

    if (!isPoweredOn) {
      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      texture.needsUpdate = true;
      return;
    }

    if (imageRef.current && imageRef.current.complete) {
      // Draw movie frame
      ctx.drawImage(imageRef.current, 0, 0, canvas.width, canvas.height);

      // Dynamic light sweep
      const sweepX = ((Math.sin(t * 0.5) + 1) / 2) * canvas.width;
      const lightGrad = ctx.createRadialGradient(
        sweepX,
        canvas.height * 0.45,
        60,
        sweepX,
        canvas.height * 0.45,
        canvas.width * 0.6
      );
      lightGrad.addColorStop(0, 'rgba(255, 235, 180, 0.14)');
      lightGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = lightGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Letterbox bars
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, 50);
      ctx.fillRect(0, canvas.height - 50, canvas.width, 50);

      // IMAX Laser Watermark
      ctx.save();
      ctx.font = 'bold 28px sans-serif';
      ctx.fillStyle = 'rgba(212, 175, 55, 0.85)';
      ctx.textAlign = 'right';
      ctx.fillText('IMAX® 70mm DUAL LASER', canvas.width - 60, canvas.height - 70);
      ctx.restore();
    } else {
      // Cinematic gradient fallback
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, '#1A0307');
      grad.addColorStop(0.5, '#5B0F1E');
      grad.addColorStop(1, '#111014');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    texture.needsUpdate = true;
  });

  return (
    <group position={[0, 4.8, -16.5]}>
      {/* 1. Curved IMAX Screen Mesh */}
      <mesh ref={meshRef} geometry={curvedGeometry}>
        <meshStandardMaterial
          map={texture}
          roughness={0.2}
          metalness={0.05}
          emissiveMap={texture}
          emissive="#FFFFFF"
          emissiveIntensity={isPoweredOn ? 0.7 : 0}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 2. Sleek Gold Beveled Frame Trim Around Screen */}
      <mesh position={[0, 0, -0.05]} geometry={curvedGeometry} scale={[1.018, 1.03, 1.018]}>
        <meshStandardMaterial color="#D4AF37" metalness={0.92} roughness={0.25} />
      </mesh>

      {/* 3. Screen Stage Bottom Platform with Recessed Uplight */}
      <mesh position={[0, -5.6, 0.6]}>
        <boxGeometry args={[27, 0.8, 3.8]} />
        <meshStandardMaterial color="#16141D" roughness={0.7} />
      </mesh>

      {/* 4. Realistic Dynamic Screen Glow Casting onto Front Rows */}
      {isPoweredOn && (
        <pointLight
          position={[0, 0, 3.5]}
          intensity={3.0}
          distance={26}
          color="#FFF0D0"
          decay={1.8}
        />
      )}
    </group>
  );
};
