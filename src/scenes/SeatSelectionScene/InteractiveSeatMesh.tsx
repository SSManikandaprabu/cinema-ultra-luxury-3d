import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Seat } from '../../types';
import { useBookingStore } from '../../store/useBookingStore';

interface InteractiveSeatMeshProps {
  seat: Seat;
  onHover?: (seat: Seat | null) => void;
}

export const InteractiveSeatMesh: React.FC<InteractiveSeatMeshProps> = ({ seat, onHover }) => {
  const meshRef = useRef<THREE.Group>(null);
  const backrestGroupRef = useRef<THREE.Group>(null);
  const footrestGroupRef = useRef<THREE.Group>(null);
  const [isHovered, setIsHovered] = useState(false);

  const toggleSeat = useBookingStore((s) => s.toggleSeat);
  const selectedSeats = useBookingStore((s) => s.selectedSeats);

  const isSelected = selectedSeats.some((s) => s.id === seat.id);
  const isBooked = seat.status === 'booked';
  const isRecliner = seat.category === 'Recliner';
  const isPremium = seat.category === 'Premium';

  // Dynamic lerping refs for motorized recliner power animation
  const reclineAngleRef = useRef(0);
  const footrestExtRef = useRef(0);

  // Crisp metallic brass badge for headrest with seat identifier
  const seatBadgeTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 80;
    const ctx = canvas.getContext('2d')!;

    if (isSelected) {
      ctx.fillStyle = '#D4AF37';
      ctx.fillRect(0, 0, 160, 80);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, 152, 72);
      ctx.fillStyle = '#0A0A0C';
    } else {
      ctx.fillStyle = '#140408';
      ctx.fillRect(0, 0, 160, 80);
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, 152, 72);
      ctx.fillStyle = '#F5EFE6';
    }

    ctx.font = 'bold 36px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${seat.row}${seat.number}`, 80, 40);

    const tex = new THREE.CanvasTexture(canvas);
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    return tex;
  }, [seat.row, seat.number, isSelected]);

  // Luxury Velvet & Material Palette
  const {
    cushionColor,
    backColor,
    shellColor,
    accentTrimColor,
    emissiveColor,
    emissiveIntensity,
    roughness,
    metalness,
  } = useMemo(() => {
    if (isBooked) {
      return {
        cushionColor: '#1F1E24',
        backColor: '#18171C',
        shellColor: '#0E0D10',
        accentTrimColor: '#3A3840',
        emissiveColor: '#000000',
        emissiveIntensity: 0.0,
        roughness: 0.85,
        metalness: 0.1,
      };
    }

    if (isSelected) {
      return {
        cushionColor: '#F5DE9B',
        backColor: '#D4AF37',
        shellColor: '#1E1408',
        accentTrimColor: '#FFEAA7',
        emissiveColor: '#D4AF37',
        emissiveIntensity: 0.85,
        roughness: 0.25,
        metalness: 0.65,
      };
    }

    if (isRecliner) {
      // Royal Burgundy Velvet with dark walnut shell & gold inlays
      return {
        cushionColor: isHovered ? '#B32040' : '#8A142A',
        backColor: isHovered ? '#941731' : '#721022',
        shellColor: '#140509',
        accentTrimColor: '#D4AF37',
        emissiveColor: isHovered ? '#D4AF37' : '#560C1B',
        emissiveIntensity: isHovered ? 0.45 : 0.06,
        roughness: 0.6,
        metalness: 0.18,
      };
    }

    if (isPremium) {
      // Crimson Velvet
      return {
        cushionColor: isHovered ? '#A41D38' : '#7D1327',
        backColor: isHovered ? '#86152C' : '#680E1F',
        shellColor: '#120408',
        accentTrimColor: '#C5A030',
        emissiveColor: isHovered ? '#D4AF37' : '#4C0916',
        emissiveIntensity: isHovered ? 0.4 : 0.05,
        roughness: 0.62,
        metalness: 0.15,
      };
    }

    // Classic Theatre Red Velvet
    return {
      cushionColor: isHovered ? '#981A32' : '#741124',
      backColor: isHovered ? '#7B1327' : '#5C0D1B',
      shellColor: '#100307',
      accentTrimColor: '#B89228',
      emissiveColor: isHovered ? '#D4AF37' : '#3E0711',
      emissiveIntensity: isHovered ? 0.35 : 0.04,
      roughness: 0.65,
      metalness: 0.12,
    };
  }, [isBooked, isSelected, isRecliner, isPremium, isHovered]);

  // Smooth Motorized Recliner Animation loop
  useFrame((_, delta) => {
    const targetRecline = isSelected && isRecliner ? 0.26 : isSelected ? 0.14 : 0;
    const targetFootrest = isSelected && isRecliner ? 1.0 : isSelected ? 0.5 : 0;

    reclineAngleRef.current = THREE.MathUtils.damp(reclineAngleRef.current, targetRecline, 5, delta);
    footrestExtRef.current = THREE.MathUtils.damp(footrestExtRef.current, targetFootrest, 5, delta);

    if (backrestGroupRef.current) {
      // Backrest smoothly reclines backward (+X rotation rotates top towards +Z)
      backrestGroupRef.current.rotation.x = -reclineAngleRef.current;
    }

    if (footrestGroupRef.current) {
      // Footrest extends forward (-Z) and tilts upward
      const ext = footrestExtRef.current;
      footrestGroupRef.current.position.z = -0.22 - ext * 0.28;
      footrestGroupRef.current.position.y = 0.12 + ext * 0.14;
      footrestGroupRef.current.rotation.x = -ext * 0.45;
    }
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    if (isBooked) return;
    toggleSeat(seat.id);
  };

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    if (!isBooked) {
      setIsHovered(true);
      onHover?.(seat);
      document.body.style.cursor = 'pointer';
    }
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    setIsHovered(false);
    onHover?.(null);
    document.body.style.cursor = 'auto';
  };

  const yOffset = isSelected ? 0.16 : isHovered && !isBooked ? 0.08 : 0;

  return (
    <group
      ref={meshRef}
      position={[seat.position3D[0], seat.position3D[1] + yOffset, seat.position3D[2]]}
      // Facing rotation [0, 0, 0] ensures seats face FORWARD towards the screen (-Z)
      rotation={[0, 0, 0]}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* ================================================================ */}
      {/* 1. REAR ACOUSTIC CRADLE SHELL (Visible from rows behind)          */}
      {/* ================================================================ */}
      {/* Dark Walnut / Piano Black Outer Structural Cradle */}
      <mesh position={[0, 0.52, 0.14]} castShadow receiveShadow>
        <boxGeometry args={[0.88, 0.92, 0.12]} />
        <meshStandardMaterial color={shellColor} roughness={0.35} metalness={0.4} />
      </mesh>

      {/* Gold Trim Crown Along Top Edge of Shell */}
      <mesh position={[0, 0.99, 0.14]}>
        <boxGeometry args={[0.86, 0.04, 0.13]} />
        <meshStandardMaterial color={accentTrimColor} metalness={0.92} roughness={0.22} />
      </mesh>

      {/* Rear Illuminated Brass Seat Number Badge (Facing rearward +Z) */}
      <mesh position={[0, 0.88, 0.205]}>
        <planeGeometry args={[0.24, 0.12]} />
        <meshBasicMaterial map={seatBadgeTexture} side={THREE.DoubleSide} />
      </mesh>
      {/* Polished Brass Bezel Frame Around Rear Badge */}
      <mesh position={[0, 0.88, 0.201]}>
        <boxGeometry args={[0.26, 0.14, 0.01]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.2} />
      </mesh>

      {/* Luxury Retractable Coat / Purse Hook on Rear of Seat Shell */}
      <mesh position={[0, 0.50, 0.205]}>
        <boxGeometry args={[0.04, 0.08, 0.02]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* ================================================================ */}
      {/* 2. ARTICULATED RECLINING BACKREST GROUP                           */}
      {/* ================================================================ */}
      <group ref={backrestGroupRef} position={[0, 0.26, 0.04]}>
        {/* Main Ergonomic Lumbar & Thoracic Backrest Cushion */}
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.78, 0.66, 0.16]} />
          <meshStandardMaterial
            color={backColor}
            emissive={emissiveColor}
            emissiveIntensity={emissiveIntensity * 0.9}
            roughness={roughness}
            metalness={metalness}
          />
        </mesh>

        {/* Left Lateral VIP Bolster Wing */}
        <mesh position={[-0.37, 0.32, -0.04]} rotation={[0, 0.22, 0]}>
          <boxGeometry args={[0.08, 0.64, 0.14]} />
          <meshStandardMaterial color={backColor} roughness={roughness} metalness={metalness} />
        </mesh>

        {/* Right Lateral VIP Bolster Wing */}
        <mesh position={[0.37, 0.32, -0.04]} rotation={[0, -0.22, 0]}>
          <boxGeometry args={[0.08, 0.64, 0.14]} />
          <meshStandardMaterial color={backColor} roughness={roughness} metalness={metalness} />
        </mesh>

        {/* Vertical French Channel Stitches (Polished Gold Thread Inlay) */}
        <mesh position={[-0.2, 0.32, -0.085]}>
          <boxGeometry args={[0.018, 0.60, 0.015]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.25} metalness={0.85} />
        </mesh>
        <mesh position={[0.2, 0.32, -0.085]}>
          <boxGeometry args={[0.018, 0.60, 0.015]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.25} metalness={0.85} />
        </mesh>
        <mesh position={[0, 0.20, -0.085]}>
          <boxGeometry args={[0.72, 0.018, 0.015]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.25} metalness={0.85} />
        </mesh>

        {/* Sculpted Articulated Headrest Pillow */}
        <mesh position={[0, 0.70, 0.03]} castShadow>
          <boxGeometry args={[0.70, 0.22, 0.18]} />
          <meshStandardMaterial
            color={cushionColor}
            emissive={emissiveColor}
            emissiveIntensity={emissiveIntensity}
            roughness={roughness}
            metalness={metalness}
          />
        </mesh>

        {/* Front Headrest Gold Identifier Badge (Facing Forward -Z) */}
        <mesh position={[0, 0.70, -0.065]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.22, 0.10]} />
          <meshBasicMaterial map={seatBadgeTexture} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* ================================================================ */}
      {/* 3. DUAL-TUFTED DEEP SEAT CUSHION                                  */}
      {/* ================================================================ */}
      <mesh position={[0, 0.24, -0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.82, 0.22, 0.68]} />
        <meshStandardMaterial
          color={cushionColor}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
          roughness={roughness}
          metalness={metalness}
        />
      </mesh>
      {/* Cushion Front Ergonomic Waterfall Bolster Roll */}
      <mesh position={[0, 0.22, -0.38]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 0.80, 16]} />
        <meshStandardMaterial color={cushionColor} roughness={roughness} metalness={metalness} />
      </mesh>

      {/* ================================================================ */}
      {/* 4. MOTORIZED EXTENDING POWER FOOTREST (Recliners)                 */}
      {/* ================================================================ */}
      <group ref={footrestGroupRef} position={[0, 0.12, -0.22]}>
        {/* Padded Leather / Velvet Calf Rest Pad */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.76, 0.14, 0.28]} />
          <meshStandardMaterial color={cushionColor} roughness={roughness} metalness={metalness} />
        </mesh>
        {/* Polished Gold Footplate Trim Bar */}
        <mesh position={[0, -0.04, -0.14]}>
          <boxGeometry args={[0.78, 0.03, 0.04]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.2} />
        </mesh>
        {/* Telescopic Gold Scissor Extension Linkage */}
        <mesh position={[-0.32, -0.06, 0.08]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.03, 0.03, 0.22]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.25} />
        </mesh>
        <mesh position={[0.32, -0.06, 0.08]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.03, 0.03, 0.22]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.25} />
        </mesh>
      </group>

      {/* ================================================================ */}
      {/* 5. SCULPTED LUXURY LEFT ARMREST WITH SOLID BRASS CUPHOLDER        */}
      {/* ================================================================ */}
      <group position={[-0.45, 0.38, -0.02]}>
        {/* Walnut Armrest Body */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.13, 0.34, 0.66]} />
          <meshStandardMaterial color="#1E070F" roughness={0.45} metalness={0.3} />
        </mesh>
        {/* Padded Leatherette Armrest Top */}
        <mesh position={[0, 0.18, 0]}>
          <boxGeometry args={[0.14, 0.04, 0.68]} />
          <meshStandardMaterial color="#14040A" roughness={0.38} metalness={0.25} />
        </mesh>
        {/* Solid Brass Cup Holder Ring (Front of Armrest) */}
        <mesh position={[0, 0.21, -0.22]}>
          <cylinderGeometry args={[0.048, 0.048, 0.03, 16]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.18} />
        </mesh>
        {/* Cupholder Interior Glow */}
        <mesh position={[0, 0.215, -0.22]}>
          <cylinderGeometry args={[0.038, 0.038, 0.02, 16]} />
          <meshStandardMaterial color="#0A0A0E" roughness={0.2} metalness={0.9} />
        </mesh>

        {/* VIP Recliner Electronic Touch Buttons Console */}
        {isRecliner && (
          <group position={[0.066, 0.12, 0.05]}>
            <mesh>
              <boxGeometry args={[0.005, 0.08, 0.16]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Micro Illuminated LED Touch Controls */}
            {[-0.04, 0, 0.04].map((zDot, idx) => (
              <mesh key={`btn-l-${idx}`} position={[0.004, 0, zDot]}>
                <sphereGeometry args={[0.008, 8, 8]} />
                <meshBasicMaterial color={isSelected ? '#60A5FA' : '#D4AF37'} />
              </mesh>
            ))}
          </group>
        )}
      </group>

      {/* ================================================================ */}
      {/* 6. SCULPTED LUXURY RIGHT ARMREST WITH SOLID BRASS CUPHOLDER       */}
      {/* ================================================================ */}
      <group position={[0.45, 0.38, -0.02]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.13, 0.34, 0.66]} />
          <meshStandardMaterial color="#1E070F" roughness={0.45} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <boxGeometry args={[0.14, 0.04, 0.68]} />
          <meshStandardMaterial color="#14040A" roughness={0.38} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.21, -0.22]}>
          <cylinderGeometry args={[0.048, 0.048, 0.03, 16]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.215, -0.22]}>
          <cylinderGeometry args={[0.038, 0.038, 0.02, 16]} />
          <meshStandardMaterial color="#0A0A0E" roughness={0.2} metalness={0.9} />
        </mesh>

        {/* VIP Recliner Electronic Touch Buttons Console */}
        {isRecliner && (
          <group position={[-0.066, 0.12, 0.05]}>
            <mesh>
              <boxGeometry args={[0.005, 0.08, 0.16]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
            </mesh>
            {[-0.04, 0, 0.04].map((zDot, idx) => (
              <mesh key={`btn-r-${idx}`} position={[-0.004, 0, zDot]}>
                <sphereGeometry args={[0.008, 8, 8]} />
                <meshBasicMaterial color={isSelected ? '#60A5FA' : '#D4AF37'} />
              </mesh>
            ))}
          </group>
        )}
      </group>

      {/* ================================================================ */}
      {/* 7. ARCHITECTURAL CAST METAL PEDESTAL BASE & BOLTS                 */}
      {/* ================================================================ */}
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.84, 0.12, 0.64]} />
        <meshStandardMaterial color="#121116" roughness={0.7} metalness={0.6} />
      </mesh>
      {/* Front Gold Kickplate / Footrest Bar */}
      <mesh position={[0, 0.05, -0.32]}>
        <boxGeometry args={[0.78, 0.04, 0.04]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.2} />
      </mesh>

      {/* ================================================================ */}
      {/* 8. UNDER-SEAT AMBIENT FLOOR HALO & COURTESY STEP LIGHT            */}
      {/* ================================================================ */}
      {isSelected && (
        <group position={[0, 0.02, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.46, 0.65, 32]} />
            <meshBasicMaterial
              color="#D4AF37"
              transparent
              opacity={0.85}
              side={THREE.DoubleSide}
            />
          </mesh>
          <pointLight color="#FFE5A0" intensity={1.2} distance={2.5} decay={2} />
        </group>
      )}
    </group>
  );
};
