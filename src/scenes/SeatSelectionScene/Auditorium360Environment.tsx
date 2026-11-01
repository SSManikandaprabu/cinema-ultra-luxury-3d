import React, { useMemo, useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useBookingStore } from '../../store/useBookingStore';
import { MOCK_MOVIES } from '../../data/mockData';
import { CinemaTrack, CINEMA_TRACKS } from '../../data/cinemaTracks';

export const CanvasTextBadge: React.FC<{
  text: string;
  width?: number;
  height?: number;
  color?: string;
  bg?: string;
  fontSize?: number;
  border?: string;
  scale?: [number, number, number];
}> = ({
  text,
  width = 512,
  height = 128,
  color = '#FFFFFF',
  bg = 'rgba(0,0,0,0.85)',
  fontSize = 44,
  border = '#10B981',
  scale = [1, 1, 1],
}) => {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;

    if (bg) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
    }

    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, width - 8, height - 8);
    }

    ctx.fillStyle = color;
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    return tex;
  }, [text, width, height, color, bg, fontSize, border]);

  return (
    <mesh scale={scale}>
      <planeGeometry args={[width / 140, height / 140]} />
      <meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} />
    </mesh>
  );
};

export interface Auditorium360EnvironmentProps {
  isShowtimeDimmed?: boolean;
  activeTrack?: CinemaTrack;
  isAudioMuted?: boolean;
}

export const Auditorium360Environment: React.FC<Auditorium360EnvironmentProps> = ({
  isShowtimeDimmed = false,
  activeTrack = CINEMA_TRACKS[0],
  isAudioMuted = true,
}) => {
  const selectedMovie = useBookingStore((s) => s.selectedMovie) || MOCK_MOVIES[0];
  const selectedShowtime = useBookingStore((s) => s.selectedShowtime);
  const seats = useBookingStore((s) => s.seats);
  const projectorBeamRef = useRef<THREE.SpotLight>(null);
  const screenLightRef = useRef<THREE.PointLight>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoActive, setIsVideoActive] = useState(false);

  // Dynamic rows and dimensions matching the active auditorium structure
  const rows = useMemo(() => {
    if (!seats || seats.length === 0) return ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'];
    const unique = Array.from(new Set(seats.map((s) => s.row)));
    return unique.sort();
  }, [seats]);
  const rowCount = rows.length;

  const maxSeatZ = useMemo(() => {
    if (!seats || seats.length === 0) return 9.15;
    return Math.max(...seats.map((s) => s.position3D[2]));
  }, [seats]);

  const minSeatZ = useMemo(() => {
    if (!seats || seats.length === 0) return -7.5;
    return Math.min(...seats.map((s) => s.position3D[2]));
  }, [seats]);

  const rearWallZ = maxSeatZ + 2.6;
  const roomDepth = rearWallZ - (-14.9);
  const roomCenterZ = (-14.9 + rearWallZ) / 2;

  // Dynamically distribute architectural acoustic features evenly along wall length
  const wallRibOffsets = useMemo(() => {
    const half = (roomDepth / 2) * 0.85;
    return [-half, -half * 0.5, 0, half * 0.5, half];
  }, [roomDepth]);

  const sconceOffsets = useMemo(() => {
    const half = (roomDepth / 2) * 0.75;
    return [-half, -half * 0.33, half * 0.33, half];
  }, [roomDepth]);

  const ceilingBaffleOffsets = useMemo(() => {
    const half = (roomDepth / 2) * 0.85;
    return [-half, -half * 0.6, -half * 0.2, half * 0.2, half * 0.6, half];
  }, [roomDepth]);

  // Dynamic movie screen canvas texture
  const { canvas, ctx, screenTexture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1920;
    c.height = 1080;
    const context = c.getContext('2d')!;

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
    return { canvas: c, ctx: context, screenTexture: tex };
  }, []);

  const imageRef = useRef<HTMLImageElement | null>(null);

  // Initialize Background Video Stream
  useEffect(() => {
    const video = document.createElement('video');
    video.src = activeTrack.src;
    video.crossOrigin = 'anonymous';
    video.loop = true;
    video.muted = isAudioMuted;
    video.playsInline = true;
    video.autoplay = true;

    const startPlay = () => {
      video.play().then(() => {
        setIsVideoActive(true);
      }).catch(() => {
        setIsVideoActive(false);
      });
    };

    video.addEventListener('canplay', startPlay);
    video.addEventListener('loadeddata', startPlay);
    startPlay();

    const handleInteraction = () => {
      if (video.paused) {
        startPlay();
      }
    };
    window.addEventListener('click', handleInteraction, { once: true });
    window.addEventListener('touchstart', handleInteraction, { once: true });

    videoRef.current = video;

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      video.removeEventListener('canplay', startPlay);
      video.removeEventListener('loadeddata', startPlay);
      video.pause();
      video.src = '';
    };
  }, []);

  // Handle Dynamic Video Track Switch
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const targetSrc = activeTrack.src;
    if (!video.src.endsWith(targetSrc)) {
      video.src = targetSrc;
      video.load();
      video.play().then(() => setIsVideoActive(true)).catch(() => {});
    }
  }, [activeTrack]);

  // Handle Audio Mute/Unmute State
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = isAudioMuted;
    }
  }, [isAudioMuted]);

  // Preload and store static backdrop fallback image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = selectedMovie.backdrop || MOCK_MOVIES[0].backdrop;

    img.onload = () => {
      imageRef.current = img;
    };
  }, [selectedMovie]);

  // Live Screen Rendering Loop: draws live video stream or high-res film frame
  useFrame(({ clock }) => {
    if (!ctx) return;
    const t = clock.getElapsedTime();

    if (isVideoActive && videoRef.current && videoRef.current.readyState >= 2) {
      // 1. Draw live video trailer frame
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

      // Anamorphic letterbox bars
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, 50);
      ctx.fillRect(0, canvas.height - 50, canvas.width, 50);

      // Soft dynamic lighting sweep
      const sweepX = ((Math.sin(t * 0.45) + 1) / 2) * canvas.width;
      const lightGrad = ctx.createRadialGradient(
        sweepX,
        canvas.height * 0.45,
        40,
        sweepX,
        canvas.height * 0.45,
        canvas.width * 0.55
      );
      lightGrad.addColorStop(0, 'rgba(255, 240, 200, 0.12)');
      lightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = lightGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Top Channel Identifier Bar
      ctx.fillStyle = 'rgba(212, 175, 55, 0.95)';
      ctx.font = 'bold 22px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        `CH 0${activeTrack.channelNumber} • ${activeTrack.badge}`,
        70,
        36
      );

      ctx.fillStyle = 'rgba(255, 240, 200, 0.8)';
      ctx.font = '18px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(
        `${activeTrack.category.toUpperCase()} • ${activeTrack.year}`,
        canvas.width - 70,
        36
      );

      // IMAX Watermarks
      ctx.fillStyle = 'rgba(232, 212, 154, 0.95)';
      ctx.font = 'bold 32px "Playfair Display", Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(activeTrack.watermark, 70, canvas.height - 75);

      ctx.fillStyle = 'rgba(212, 175, 55, 0.88)';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(activeTrack.subWatermark, canvas.width - 70, canvas.height - 75);

      screenTexture.needsUpdate = true;
    } else if (imageRef.current && imageRef.current.complete) {
      // Fallback: Draw movie backdrop frame
      ctx.drawImage(imageRef.current, 0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, 60);
      ctx.fillRect(0, canvas.height - 60, canvas.width, 60);

      const sweepX = ((Math.sin(t * 0.45) + 1) / 2) * canvas.width;
      const lightGrad = ctx.createRadialGradient(
        sweepX,
        canvas.height * 0.45,
        40,
        sweepX,
        canvas.height * 0.45,
        canvas.width * 0.55
      );
      lightGrad.addColorStop(0, 'rgba(255, 240, 200, 0.16)');
      lightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = lightGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(232, 212, 154, 0.9)';
      ctx.font = 'bold 36px "Playfair Display", Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(selectedMovie.title.toUpperCase(), 70, canvas.height - 90);

      ctx.fillStyle = 'rgba(212, 175, 55, 0.85)';
      ctx.font = 'bold 22px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('IMAX® DUAL 4K LASER • 1.43:1', canvas.width - 70, canvas.height - 90);

      screenTexture.needsUpdate = true;
    }

    if (projectorBeamRef.current) {
      projectorBeamRef.current.intensity = (isShowtimeDimmed ? 3.4 : 2.5) + Math.sin(t * 8) * 0.15;
    }
    if (screenLightRef.current) {
      screenLightRef.current.intensity = (isShowtimeDimmed ? 3.8 : 2.6) + Math.sin(t * 2) * 0.2;
    }
  });

  // Curved Screen Geometry (Bends inward toward audience +Z)
  const screenGeom = useMemo(() => {
    const width = 25;
    const height = 10.2;
    const segments = 96; // High horizontal resolution for smooth curvature
    const heightSegments = 32; // Eliminates vertical vertex normal creases/seams
    const geom = new THREE.PlaneGeometry(width, height, segments, heightSegments);

    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      // Gentle parabolic IMAX bend towards audience (+Z)
      const z = Math.pow(x / (width / 2), 2) * 1.75;
      pos.setZ(i, z);
    }
    // Normal UVs are preserved (no horizontal inversion) so text and video display correctly left-to-right
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Shared Architectural Materials
  const acousticWallMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#16141D',
        roughness: 0.75,
        metalness: 0.2,
      }),
    []
  );

  const flutedWoodMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1E1417',
        roughness: 0.65,
        metalness: 0.12,
      }),
    []
  );

  const carpetFloorMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0E0D12',
        roughness: 0.95,
        metalness: 0.05,
      }),
    []
  );

  const velvetAisleMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#4A0C19',
        roughness: 0.88,
        metalness: 0.08,
      }),
    []
  );

  const goldTrimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D4AF37',
        roughness: 0.28,
        metalness: 0.92,
      }),
    []
  );

  const doorWoodMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2A0A12',
        roughness: 0.45,
        metalness: 0.3,
      }),
    []
  );

  const sconceLightIntensity = isShowtimeDimmed ? 0.2 : 0.95;

  return (
    <group>
      {/* ============================================================== */}
      {/* 1. FRONT WALL & CURVED IMAX SCREEN (North)                      */}
      {/* ============================================================== */}
      {/* Recessed Front Structural Wall (Z = -14.9, clear of screen) */}
      <mesh position={[0, 6, -14.9]}>
        <boxGeometry args={[26.5, 14, 0.6]} />
        <primitive object={acousticWallMat} attach="material" />
      </mesh>

      <group position={[0, 5.5, -13.9]}>
        {/* Curved Screen Canvas with FrontSide and zero z-fighting */}
        <mesh position={[0, 0, 0.05]} geometry={screenGeom} receiveShadow={false}>
          <meshStandardMaterial
            map={screenTexture}
            emissiveMap={screenTexture}
            emissive="#FFFFFF"
            emissiveIntensity={isShowtimeDimmed ? 0.96 : 0.72}
            roughness={0.18}
            metalness={0.04}
            side={THREE.FrontSide}
          />
        </mesh>

        {/* Polished Gold Beveled Frame Border Around Screen */}
        <mesh position={[0, 0, 0.01]} geometry={screenGeom} scale={[1.018, 1.035, 1.018]}>
          <primitive object={goldTrimMat} attach="material" />
        </mesh>

        {/* Left IMAX Spatial Subwoofer Tower */}
        <group position={[-12.4, -0.2, 0.4]}>
          <mesh material={acousticWallMat}>
            <boxGeometry args={[1.4, 8.8, 1.6]} />
          </mesh>
          <mesh position={[0, 0, 0.82]} material={goldTrimMat}>
            <boxGeometry args={[1.2, 8.6, 0.05]} />
          </mesh>
          <mesh position={[0, 0, 0.85]}>
            <cylinderGeometry args={[0.4, 0.4, 0.1, 24]} />
            <meshStandardMaterial color="#0A0A0E" roughness={0.3} metalness={0.8} />
          </mesh>
          <mesh position={[0, 2.2, 0.85]}>
            <cylinderGeometry args={[0.3, 0.3, 0.1, 24]} />
            <meshStandardMaterial color="#0A0A0E" roughness={0.3} metalness={0.8} />
          </mesh>
          <mesh position={[0, -2.2, 0.85]}>
            <cylinderGeometry args={[0.4, 0.4, 0.1, 24]} />
            <meshStandardMaterial color="#0A0A0E" roughness={0.3} metalness={0.8} />
          </mesh>
        </group>

        {/* Right IMAX Spatial Subwoofer Tower */}
        <group position={[12.4, -0.2, 0.4]}>
          <mesh material={acousticWallMat}>
            <boxGeometry args={[1.4, 8.8, 1.6]} />
          </mesh>
          <mesh position={[0, 0, 0.82]} material={goldTrimMat}>
            <boxGeometry args={[1.2, 8.6, 0.05]} />
          </mesh>
          <mesh position={[0, 0, 0.85]}>
            <cylinderGeometry args={[0.4, 0.4, 0.1, 24]} />
            <meshStandardMaterial color="#0A0A0E" roughness={0.3} metalness={0.8} />
          </mesh>
          <mesh position={[0, 2.2, 0.85]}>
            <cylinderGeometry args={[0.3, 0.3, 0.1, 24]} />
            <meshStandardMaterial color="#0A0A0E" roughness={0.3} metalness={0.8} />
          </mesh>
          <mesh position={[0, -2.2, 0.85]}>
            <cylinderGeometry args={[0.4, 0.4, 0.1, 24]} />
            <meshStandardMaterial color="#0A0A0E" roughness={0.3} metalness={0.8} />
          </mesh>
        </group>

        {/* Stage Platform Beneath Screen */}
        <mesh position={[0, -5.9, 0.6]}>
          <boxGeometry args={[26, 0.9, 3.8]} />
          <primitive object={flutedWoodMat} attach="material" />
        </mesh>
        {/* Stage Recessed Gold LED Strip */}
        <mesh position={[0, -5.42, 2.5]}>
          <boxGeometry args={[25.8, 0.06, 0.06]} />
          <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={2.2} />
        </mesh>

        {/* Dynamic Light Casting from Screen onto Audience */}
        <pointLight
          ref={screenLightRef}
          position={[0, 0, 3.5]}
          color="#FFE8C0"
          intensity={2.8}
          distance={26}
          decay={1.8}
        />
      </group>

      {/* ============================================================== */}
      {/* 2. REAR WALL: VIP Entry Doors, Projection Booth (South)        */}
      {/* ============================================================== */}
      <group position={[0, 6, rearWallZ]}>
        <mesh receiveShadow>
          <boxGeometry args={[26.5, 14, 0.8]} />
          <primitive object={acousticWallMat} attach="material" />
        </mesh>

        {/* Acoustic Fluted Panels */}
        {[-8, -4, 4, 8].map((xPos, idx) => (
          <mesh key={`rear-panel-${idx}`} position={[xPos, 0, -0.38]}>
            <boxGeometry args={[3.2, 13.5, 0.1]} />
            <primitive object={flutedWoodMat} attach="material" />
          </mesh>
        ))}

        {/* Projection Booth Glass Window */}
        <group position={[0, 3.8, -0.35]}>
          <mesh>
            <boxGeometry args={[4.8, 2.4, 0.25]} />
            <meshStandardMaterial color="#0A0A0E" roughness={0.1} metalness={0.9} />
          </mesh>
          <mesh position={[0, 0, 0.15]}>
            <boxGeometry args={[4.5, 2.1, 0.05]} />
            <meshStandardMaterial
              color="#FFF8E0"
              emissive="#FFF2C2"
              emissiveIntensity={1.5}
              roughness={0.1}
            />
          </mesh>
          <spotLight
            ref={projectorBeamRef}
            position={[0, 0, -0.5]}
            color="#FFF4D8"
            intensity={2.6}
            angle={0.52}
            penumbra={0.85}
            distance={34}
            castShadow={false}
          />
        </group>

        {/* VIP Central Entry / Exit Double Doors */}
        <group position={[0, -2.8, -0.35]}>
          <mesh position={[-1.25, 0, 0]}>
            <boxGeometry args={[2.3, 4.5, 0.15]} />
            <primitive object={doorWoodMat} attach="material" />
          </mesh>
          <mesh position={[1.25, 0, 0]}>
            <boxGeometry args={[2.3, 4.5, 0.15]} />
            <primitive object={doorWoodMat} attach="material" />
          </mesh>
          <mesh position={[-0.2, 0, 0.15]}>
            <cylinderGeometry args={[0.045, 0.045, 1.0, 12]} />
            <primitive object={goldTrimMat} attach="material" />
          </mesh>
          <mesh position={[0.2, 0, 0.15]}>
            <cylinderGeometry args={[0.045, 0.045, 1.0, 12]} />
            <primitive object={goldTrimMat} attach="material" />
          </mesh>
          <mesh position={[0, 0, -0.05]}>
            <boxGeometry args={[5.0, 4.7, 0.12]} />
            <primitive object={goldTrimMat} attach="material" />
          </mesh>

          {/* Clean Illuminated VIP Entry / Exit Sign */}
          <group position={[0, 2.7, 0.1]}>
            <CanvasTextBadge
              text="VIP ENTRANCE / EXIT"
              width={540}
              height={110}
              color="#FFFFFF"
              bg="#052410"
              border="#10B981"
              fontSize={36}
              scale={[0.75, 0.75, 0.75]}
            />
            <pointLight position={[0, 0, 0.4]} color="#10B981" intensity={1.6} distance={6} />
          </group>
        </group>
      </group>

      {/* ============================================================== */}
      {/* 3. LEFT WALL: Acoustic Panels, Sconces, Emergency Exit (West) */}
      {/* ============================================================== */}
      <group position={[-13.2, 6, roomCenterZ]}>
        <mesh receiveShadow>
          <boxGeometry args={[0.8, 14, roomDepth + 1.0]} />
          <primitive object={acousticWallMat} attach="material" />
        </mesh>

        {wallRibOffsets.map((zOffset, idx) => (
          <mesh key={`l-rib-${idx}`} position={[0.38, 0, zOffset]}>
            <boxGeometry args={[0.1, 13.5, 1.6]} />
            <primitive object={flutedWoodMat} attach="material" />
          </mesh>
        ))}

        {/* Left Emergency Exit */}
        <group position={[0.38, -2.5, -roomCenterZ - 1.0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.08, 4.4, 2.5]} />
            <primitive object={doorWoodMat} attach="material" />
          </mesh>
          <mesh position={[-0.01, 0, 0]}>
            <boxGeometry args={[0.04, 4.6, 2.7]} />
            <primitive object={goldTrimMat} attach="material" />
          </mesh>
          <mesh position={[0.06, 0, 0]}>
            <boxGeometry args={[0.05, 0.08, 2.0]} />
            <primitive object={goldTrimMat} attach="material" />
          </mesh>
          <group position={[0.08, 2.55, 0]} rotation={[0, Math.PI / 2, 0]}>
            <CanvasTextBadge
              text="EMERGENCY EXIT ⬅"
              width={460}
              height={100}
              color="#FFFFFF"
              bg="#052812"
              border="#10B981"
              fontSize={34}
              scale={[0.55, 0.55, 0.55]}
            />
            <pointLight position={[0, 0, 0.5]} color="#10B981" intensity={1.5} distance={5} />
          </group>
        </group>

        {/* Wall Sconces with Dimmer support */}
        {sconceOffsets.map((zOffset, idx) => (
          <group key={`sconce-l-${idx}`} position={[0.35, 1.2, zOffset]}>
            <mesh>
              <boxGeometry args={[0.15, 2.2, 0.35]} />
              <primitive object={goldTrimMat} attach="material" />
            </mesh>
            <pointLight position={[0.4, 0.8, 0]} color="#F0DEB0" intensity={sconceLightIntensity} distance={8} />
            <pointLight position={[0.4, -0.8, 0]} color="#F0DEB0" intensity={sconceLightIntensity} distance={8} />
          </group>
        ))}
      </group>

      {/* ============================================================== */}
      {/* 4. RIGHT WALL: Acoustic Panels, Sconces, Emergency Exit (East)*/}
      {/* ============================================================== */}
      <group position={[13.2, 6, roomCenterZ]}>
        <mesh receiveShadow>
          <boxGeometry args={[0.8, 14, roomDepth + 1.0]} />
          <primitive object={acousticWallMat} attach="material" />
        </mesh>

        {wallRibOffsets.map((zOffset, idx) => (
          <mesh key={`r-rib-${idx}`} position={[-0.38, 0, zOffset]}>
            <boxGeometry args={[0.1, 13.5, 1.6]} />
            <primitive object={flutedWoodMat} attach="material" />
          </mesh>
        ))}

        {/* Right Emergency Exit */}
        <group position={[-0.38, -2.5, -roomCenterZ - 1.0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.08, 4.4, 2.5]} />
            <primitive object={doorWoodMat} attach="material" />
          </mesh>
          <mesh position={[0.01, 0, 0]}>
            <boxGeometry args={[0.04, 4.6, 2.7]} />
            <primitive object={goldTrimMat} attach="material" />
          </mesh>
          <mesh position={[-0.06, 0, 0]}>
            <boxGeometry args={[0.05, 0.08, 2.0]} />
            <primitive object={goldTrimMat} attach="material" />
          </mesh>
          <group position={[-0.08, 2.55, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <CanvasTextBadge
              text="➡ EMERGENCY EXIT"
              width={460}
              height={100}
              color="#FFFFFF"
              bg="#052812"
              border="#10B981"
              fontSize={34}
              scale={[0.55, 0.55, 0.55]}
            />
            <pointLight position={[0, 0, 0.5]} color="#10B981" intensity={1.5} distance={5} />
          </group>
        </group>

        {/* Wall Sconces with Dimmer support */}
        {sconceOffsets.map((zOffset, idx) => (
          <group key={`sconce-r-${idx}`} position={[-0.35, 1.2, zOffset]}>
            <mesh>
              <boxGeometry args={[0.15, 2.2, 0.35]} />
              <primitive object={goldTrimMat} attach="material" />
            </mesh>
            <pointLight position={[-0.4, 0.8, 0]} color="#F0DEB0" intensity={sconceLightIntensity} distance={8} />
            <pointLight position={[-0.4, -0.8, 0]} color="#F0DEB0" intensity={sconceLightIntensity} distance={8} />
          </group>
        ))}
      </group>

      {/* ============================================================== */}
      {/* 5. CEILING: Architectural Acoustic Grid & Gold Coves           */}
      {/* ============================================================== */}
      <group position={[0, 13, roomCenterZ]}>
        <mesh>
          <boxGeometry args={[26.5, 0.6, roomDepth + 1.0]} />
          <primitive object={acousticWallMat} attach="material" />
        </mesh>
        {ceilingBaffleOffsets.map((zBaffle, bIdx) => (
          <group key={`baffle-${bIdx}`} position={[0, -0.35, zBaffle]}>
            <mesh>
              <boxGeometry args={[24, 0.25, 0.45]} />
              <primitive object={flutedWoodMat} attach="material" />
            </mesh>
            <mesh position={[0, -0.15, 0]}>
              <boxGeometry args={[24.1, 0.05, 0.47]} />
              <primitive object={goldTrimMat} attach="material" />
            </mesh>
          </group>
        ))}
      </group>

      {/* ============================================================== */}
      {/* 5B. CONTINUOUS HALLWAY FLOORING: Front Stage to Back VIP Doors */}
      {/* ============================================================== */}
      {/* Front Floor (Stage edge Z=-13.5 to Front Row A Z=minSeatZ-0.9) */}
      <mesh position={[0, -0.2, (-13.5 + minSeatZ - 0.9) / 2]} receiveShadow>
        <boxGeometry args={[25.5, 0.4, Math.max(0.5, minSeatZ - 0.9 - (-13.5))]} />
        <primitive object={carpetFloorMat} attach="material" />
      </mesh>
      {/* Front Center Velvet Runner */}
      <mesh position={[0, -0.18, (-13.5 + minSeatZ - 0.9) / 2]} receiveShadow>
        <boxGeometry args={[2.5, 0.4, Math.max(0.5, minSeatZ - 0.9 - (-13.5))]} />
        <primitive object={velvetAisleMat} attach="material" />
      </mesh>

      {/* Rear VIP Mezzanine Floor (Back Row Z=maxSeatZ+0.9 to Rear Wall Z=rearWallZ) */}
      {(() => {
        const lastSeat = seats[seats.length - 1];
        const lastFloorY = lastSeat ? lastSeat.position3D[1] - 0.2 : 4.0;
        const rearStart = maxSeatZ + 0.8;
        const rearSpan = Math.max(0.6, rearWallZ - rearStart);
        return (
          <group position={[0, lastFloorY, rearStart + rearSpan / 2]}>
            <mesh receiveShadow>
              <boxGeometry args={[25.5, 0.44, rearSpan]} />
              <primitive object={carpetFloorMat} attach="material" />
            </mesh>
            <mesh position={[0, 0.02, 0]} receiveShadow>
              <boxGeometry args={[2.5, 0.44, rearSpan]} />
              <primitive object={velvetAisleMat} attach="material" />
            </mesh>
          </group>
        );
      })()}

      {/* ============================================================== */}
      {/* 6. TIERED FLOORING & EMBEDDED FLOOR ROW BADGES                */}
      {/* ============================================================== */}
      {rows.map((rowName, idx) => {
        const rowSeats = seats.filter((s) => s.row === rowName);
        const sampleSeat = rowSeats[0];
        const z = sampleSeat ? sampleSeat.position3D[2] : -7.5 + idx * 1.85;
        const y = sampleSeat ? sampleSeat.position3D[1] : 0.2 + idx * 0.44;
        const nextSeat = idx < rows.length - 1 ? seats.find((s) => s.row === rows[idx + 1]) : null;
        const stepDepth = nextSeat ? Math.max(1.6, nextSeat.position3D[2] - z) : 2.1;

        return (
          <group key={`tier-step-${rowName}`} position={[0, y - 0.2, z]}>
            <mesh position={[-6.2, 0, 0]} receiveShadow>
              <boxGeometry args={[11.5, 0.44, stepDepth]} />
              <primitive object={carpetFloorMat} attach="material" />
            </mesh>
            <mesh position={[6.2, 0, 0]} receiveShadow>
              <boxGeometry args={[11.5, 0.44, stepDepth]} />
              <primitive object={carpetFloorMat} attach="material" />
            </mesh>

            <mesh position={[0, 0.02, 0]} receiveShadow>
              <boxGeometry args={[2.5, 0.44, stepDepth]} />
              <primitive object={velvetAisleMat} attach="material" />
            </mesh>

            <mesh position={[-1.28, 0.23, stepDepth / 2 - 0.05]}>
              <boxGeometry args={[0.05, 0.05, stepDepth - 0.1]} />
              <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={2.2} />
            </mesh>
            <mesh position={[1.28, 0.23, stepDepth / 2 - 0.05]}>
              <boxGeometry args={[0.05, 0.05, stepDepth - 0.1]} />
              <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={2.2} />
            </mesh>

            {/* Embedded Illuminated Floor Medallion with Row Name */}
            <group position={[0, 0.245, stepDepth * 0.35]} rotation={[-Math.PI / 2, 0, 0]}>
              <mesh>
                <circleGeometry args={[0.42, 32]} />
                <meshStandardMaterial color="#16060C" roughness={0.4} metalness={0.7} />
              </mesh>
              <mesh position={[0, 0, 0.005]}>
                <ringGeometry args={[0.38, 0.42, 32]} />
                <meshStandardMaterial
                  color="#D4AF37"
                  emissive="#D4AF37"
                  emissiveIntensity={1.8}
                  metalness={0.9}
                  roughness={0.2}
                />
              </mesh>
              <group position={[0, 0, 0.01]}>
                <CanvasTextBadge
                  text={`ROW ${rowName}`}
                  width={280}
                  height={130}
                  color="#F5EFE6"
                  bg="transparent"
                  border=""
                  fontSize={52}
                  scale={[0.38, 0.38, 0.38]}
                />
              </group>
            </group>

            {/* Wing Floor Indicators */}
            <group position={[-1.6, 0.245, stepDepth * 0.35]} rotation={[-Math.PI / 2, 0, 0]}>
              <CanvasTextBadge
                text={rowName}
                width={128}
                height={128}
                color="#D4AF37"
                bg="transparent"
                border=""
                fontSize={70}
                scale={[0.26, 0.26, 0.26]}
              />
            </group>
            <group position={[1.6, 0.245, stepDepth * 0.35]} rotation={[-Math.PI / 2, 0, 0]}>
              <CanvasTextBadge
                text={rowName}
                width={128}
                height={128}
                color="#D4AF37"
                bg="transparent"
                border=""
                fontSize={70}
                scale={[0.26, 0.26, 0.26]}
              />
            </group>
          </group>
        );
      })}
    </group>
  );
};
