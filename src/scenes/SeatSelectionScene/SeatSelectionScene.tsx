import React, { useState, Suspense, useRef, useMemo, useEffect } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { InteractiveSeatMesh } from './InteractiveSeatMesh';
import { Auditorium360Environment, CanvasTextBadge } from './Auditorium360Environment';
import { useBookingStore } from '../../store/useBookingStore';
import { Seat } from '../../types';
import {
  RotateCw,
  Film,
  DoorOpen,
  Eye,
  ArrowLeft,
  ArrowRight,
  Compass,
  Maximize2,
  Lightbulb,
  Armchair,
  Volume2,
  VolumeX,
  Music,
  SkipBack,
  SkipForward,
  Tv,
  Radio,
  Sparkles,
  Check,
} from 'lucide-react';
import { CinemaTrack, CINEMA_TRACKS } from '../../data/cinemaTracks';

// Floating Cinematic Dust Particles with smooth circular texture
const CinematicDust: React.FC<{ count?: number }> = ({ count = 220 }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const circleTexture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255, 235, 180, 0.95)');
    g.addColorStop(0.35, 'rgba(212, 175, 55, 0.45)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);

    const tex = new THREE.CanvasTexture(c);
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    return tex;
  }, []);

  const [positions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = Math.random() * 9 + 0.8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 26;
    }
    return [pos];
  }, [count]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={circleTexture}
        size={0.07}
        color="#FFE8B0"
        transparent
        opacity={0.4}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

export type TheatreViewAngle = 'screen' | 'back' | 'left-exit' | 'right-exit' | 'top-down' | 'recliners';

interface LookAtControllerProps {
  viewAngle: TheatreViewAngle;
  focusedSeat: Seat | null;
}

/**
 * First-person 360° Panorama Rig with "Sit in Seat" teleportation capability:
 * Camera remains firmly seated inside the auditorium at eye-level, or teleports
 * directly into a selected chair to preview the exact viewing angle.
 */
const FirstPersonAuditoriumRig: React.FC<LookAtControllerProps> = ({ viewAngle, focusedSeat }) => {
  const { camera, gl } = useThree();
  const seats = useBookingStore((s) => s.seats);

  const midSeat = useMemo(() => {
    if (!seats || seats.length === 0) return null;
    return seats[Math.floor(seats.length / 2)];
  }, [seats]);

  const lastSeat = useMemo(() => {
    if (!seats || seats.length === 0) return null;
    return seats[seats.length - 1];
  }, [seats]);

  const minSeatZ = useMemo(() => {
    if (!seats || seats.length === 0) return -7.5;
    return Math.min(...seats.map((s) => s.position3D[2]));
  }, [seats]);

  const maxSeatZ = useMemo(() => {
    if (!seats || seats.length === 0) return 9.15;
    return Math.max(...seats.map((s) => s.position3D[2]));
  }, [seats]);

  // Dynamic natural eye-level observer position based on actual room size
  const defaultPos = useMemo(() => {
    if (!midSeat) return new THREE.Vector3(0, 4.4, 2.5);
    return new THREE.Vector3(
      0,
      Math.max(3.6, midSeat.position3D[1] + 1.8),
      midSeat.position3D[2] + 1.2
    );
  }, [midSeat]);

  const currentPos = useRef<THREE.Vector3>(defaultPos.clone());
  const targetPos = useRef<THREE.Vector3>(defaultPos.clone());

  const anglesRef = useRef({
    yaw: 0,
    pitch: -0.05,
    targetYaw: 0,
    targetPitch: -0.05,
  });

  // When focused on a specific seat, teleport camera into that seat
  useEffect(() => {
    if (focusedSeat) {
      targetPos.current.set(
        focusedSeat.position3D[0],
        focusedSeat.position3D[1] + 1.25,
        focusedSeat.position3D[2] - 0.15
      );
      anglesRef.current.targetYaw = 0;
      anglesRef.current.targetPitch = 0.02;
    } else {
      targetPos.current.copy(defaultPos);
    }
  }, [focusedSeat, defaultPos]);

  // Handle Preset Angle jumps smoothly
  useEffect(() => {
    if (focusedSeat) return;

    if (viewAngle === 'screen') {
      targetPos.current.set(0, defaultPos.y, defaultPos.z);
      anglesRef.current.targetYaw = 0;
      anglesRef.current.targetPitch = 0.04;
    } else if (viewAngle === 'back') {
      targetPos.current.copy(defaultPos);
      anglesRef.current.targetYaw = Math.PI;
      anglesRef.current.targetPitch = 0.02;
    } else if (viewAngle === 'left-exit') {
      targetPos.current.copy(defaultPos);
      anglesRef.current.targetYaw = Math.PI / 2;
      anglesRef.current.targetPitch = -0.02;
    } else if (viewAngle === 'right-exit') {
      targetPos.current.copy(defaultPos);
      anglesRef.current.targetYaw = -Math.PI / 2;
      anglesRef.current.targetPitch = -0.02;
    } else if (viewAngle === 'recliners') {
      if (lastSeat) {
        targetPos.current.set(0, lastSeat.position3D[1] + 1.25, lastSeat.position3D[2] - 0.2);
      } else {
        targetPos.current.set(0, 5.5, 8.8);
      }
      anglesRef.current.targetYaw = 0;
      anglesRef.current.targetPitch = 0.02;
    } else if (viewAngle === 'top-down') {
      const midZ = (minSeatZ + maxSeatZ) / 2;
      targetPos.current.set(0, 8.8, midZ + 2.5);
      anglesRef.current.targetYaw = 0;
      anglesRef.current.targetPitch = -0.68;
    }
  }, [viewAngle, focusedSeat, defaultPos, lastSeat, minSeatZ, maxSeatZ]);

  // Direct 360° Drag
  useEffect(() => {
    const dom = gl.domElement;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      const sens = 0.0055;
      // Intuitive drag: dragging left (dx < 0) turns view left; dragging right (dx > 0) turns view right
      // Dragging down pulls view down; dragging up pulls view up
      anglesRef.current.targetYaw += dx * sens;
      anglesRef.current.targetPitch += dy * sens;
      anglesRef.current.targetPitch = Math.max(-0.95, Math.min(1.05, anglesRef.current.targetPitch));
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {}
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [gl]);

  // Smooth per-frame camera damping & lookAt
  useFrame(() => {
    currentPos.current.lerp(targetPos.current, 0.1);
    camera.position.copy(currentPos.current);

    anglesRef.current.yaw += (anglesRef.current.targetYaw - anglesRef.current.yaw) * 0.12;
    anglesRef.current.pitch += (anglesRef.current.targetPitch - anglesRef.current.pitch) * 0.12;

    const { yaw, pitch } = anglesRef.current;

    const lookDir = new THREE.Vector3(
      -Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      -Math.cos(yaw) * Math.cos(pitch)
    );

    const targetLookAt = currentPos.current.clone().add(lookDir.multiplyScalar(10));
    camera.lookAt(targetLookAt);
  });

  return null;
};

export const SeatSelectionScene: React.FC = () => {
  const seats = useBookingStore((s) => s.seats);
  const selectedShowtime = useBookingStore((s) => s.selectedShowtime);

  const rows = useMemo(() => {
    if (!seats || seats.length === 0) return ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'];
    const unique = Array.from(new Set(seats.map((s) => s.row)));
    return unique.sort();
  }, [seats]);

  const [hoveredSeat, setHoveredSeat] = useState<Seat | null>(null);
  const [activeView, setActiveView] = useState<TheatreViewAngle>('screen');
  const [seatedPreviewSeat, setSeatedPreviewSeat] = useState<Seat | null>(null);
  const [isDimmed, setIsDimmed] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);

  // VIP Cinema Multi-Track Channel Switcher State
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const activeTrack = CINEMA_TRACKS[activeTrackIndex];
  const [isChannelGuideOpen, setIsChannelGuideOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Tamil Song' | 'Hollywood IMAX'>('All');
  const [channelToast, setChannelToast] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const tuneToChannel = (index: number) => {
    setActiveTrackIndex(index);
    const track = CINEMA_TRACKS[index];
    setChannelToast(`CH 0${track.channelNumber} • ${track.title} (${track.movie})`);

    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setChannelToast(null);
    }, 2800);
  };

  const handleNextTrack = () => {
    const nextIdx = (activeTrackIndex + 1) % CINEMA_TRACKS.length;
    tuneToChannel(nextIdx);
  };

  const handlePrevTrack = () => {
    const prevIdx = (activeTrackIndex - 1 + CINEMA_TRACKS.length) % CINEMA_TRACKS.length;
    tuneToChannel(prevIdx);
  };

  const filteredTracks = useMemo(() => {
    if (selectedFilter === 'All') return CINEMA_TRACKS;
    return CINEMA_TRACKS.filter((t) => t.category === selectedFilter);
  }, [selectedFilter]);

  return (
    <div className="w-full h-[660px] md:h-[740px] rounded-3xl overflow-hidden relative glass-cinema-velvet border border-[#D4AF37]/40 shadow-2xl select-none cursor-grab active:cursor-grabbing">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 4.4, 2.5], fov: 62, near: 0.1, far: 140 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: isDimmed ? 1.05 : 1.28,
        }}
        dpr={[1, 1.75]}
      >
        <color attach="background" args={['#08070A']} />

        <Suspense fallback={null}>
          {/* Balanced Warm Interior Cinematic Lighting with Dimmer Switch */}
          <ambientLight intensity={isDimmed ? 0.45 : 1.3} color="#5A3D44" />
          <directionalLight position={[0, 12, 0]} intensity={isDimmed ? 0.5 : 1.5} color="#FFF5DC" castShadow />
          <directionalLight position={[0, 8, -10]} intensity={isDimmed ? 0.35 : 1.1} color="#FFD8B0" />

          {/* First Person 360° Head Turn & Seat-Teleport Controller */}
          <FirstPersonAuditoriumRig viewAngle={activeView} focusedSeat={seatedPreviewSeat} />

          {/* 1. Complete Enclosed 360 Theatre Room with Multi-Track Feed */}
          <Auditorium360Environment
            isShowtimeDimmed={isDimmed}
            activeTrack={activeTrack}
            isAudioMuted={isAudioMuted}
          />

          {/* 2. Soft Golden Dust Motes */}
          <CinematicDust count={240} />

          {/* 3. Dynamic Interactive Luxury Auditorium Seats */}
          {seats.map((seat) => (
            <InteractiveSeatMesh
              key={seat.id}
              seat={seat}
              onHover={(s) => setHoveredSeat(s)}
            />
          ))}

          {/* 4. Canvas-based Floating Wall Row Badges */}
          {rows.map((rowName, rIdx) => {
            const rowSeats = seats.filter((s) => s.row === rowName);
            const sampleSeat = rowSeats[0];
            const z = sampleSeat ? sampleSeat.position3D[2] : -7.5 + rIdx * 1.85;
            const y = sampleSeat ? sampleSeat.position3D[1] + 0.45 : 0.65 + rIdx * 0.44;
            return (
              <group key={`label-${rowName}`}>
                <group position={[-10.4, y, z]}>
                  <CanvasTextBadge
                    text={rowName}
                    width={128}
                    height={128}
                    color="#D4AF37"
                    bg="transparent"
                    border=""
                    fontSize={76}
                    scale={[0.35, 0.35, 0.35]}
                  />
                </group>
                <group position={[10.4, y, z]}>
                  <CanvasTextBadge
                    text={rowName}
                    width={128}
                    height={128}
                    color="#D4AF37"
                    bg="transparent"
                    border=""
                    fontSize={76}
                    scale={[0.35, 0.35, 0.35]}
                  />
                </group>
              </group>
            );
          })}
        </Suspense>
      </Canvas>

      {/* Top Header Bar: Clean, spacious, high-contrast VIP control toolbar */}
      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 pointer-events-auto z-20">
        {/* Left: Quick Channel Surfer & Audio Switch */}
        <div className="flex items-center gap-2.5">
          {/* Channel Surfer */}
          <div className="bg-[#0A0A0E]/95 backdrop-blur-xl px-3 py-1.5 rounded-full border border-[#D4AF37]/50 flex items-center gap-2 shadow-2xl">
            <button
              onClick={handlePrevTrack}
              className="p-1 rounded-full hover:bg-[#D4AF37]/20 text-[#E8D49A] hover:text-white transition-colors cursor-pointer"
              title="Previous Channel (⏮)"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <span className="px-2 py-0.5 rounded-md bg-[#D4AF37] text-[#0A0A0C] font-mono text-[11px] font-bold shrink-0 shadow-sm">
              CH 0{activeTrack.channelNumber}
            </span>

            <div
              className="hidden sm:flex items-center gap-1.5 max-w-[160px] md:max-w-[240px] truncate"
              title={`${activeTrack.title} (${activeTrack.movie})`}
            >
              <span className="text-xs font-serif font-semibold text-[#F5EFE6] truncate">
                {activeTrack.title}
              </span>
              <span className="text-[10px] text-[#D4AF37] font-mono font-medium truncate shrink-0">
                ({activeTrack.movie})
              </span>
            </div>

            <button
              onClick={handleNextTrack}
              className="p-1 rounded-full hover:bg-[#D4AF37]/20 text-[#E8D49A] hover:text-white transition-colors cursor-pointer"
              title="Next Channel (⏭)"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            <div className="h-4 w-[1px] bg-[#D4AF37]/30" />

            {/* Channel Guide Expand Button */}
            <button
              onClick={() => setIsChannelGuideOpen(!isChannelGuideOpen)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                isChannelGuideOpen
                  ? 'bg-[#D4AF37] text-[#0A0A0C] font-bold shadow-gold-glow'
                  : 'bg-[#181622] hover:bg-[#252234] text-[#E8D49A] border border-[#D4AF37]/40'
              }`}
              title={`Open VIP Broadcast Guide (${CINEMA_TRACKS.length} Channels)`}
            >
              <Tv className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Channels ({CINEMA_TRACKS.length})</span>
            </button>
          </div>

          {/* Sound Mute / Unmute Toggle for Screen Audio */}
          <button
            onClick={() => setIsAudioMuted(!isAudioMuted)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider flex items-center gap-2 transition-all shadow-2xl cursor-pointer whitespace-nowrap ${
              !isAudioMuted
                ? 'bg-emerald-600 border border-emerald-400 text-white shadow-lg animate-pulse'
                : 'bg-[#0A0A0E]/95 backdrop-blur-xl border border-[#D4AF37]/40 text-[#B3B0B8] hover:text-[#F5EFE6] hover:border-[#D4AF37]'
            }`}
            title={isAudioMuted ? 'Click to Unmute Song Audio' : 'Click to Mute Song Audio'}
          >
            {!isAudioMuted ? (
              <Volume2 className="w-3.5 h-3.5 text-white" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
            )}
            <span>{!isAudioMuted ? 'Sound ON' : 'Sound Muted'}</span>
          </button>
        </div>

        {/* Right: Showtime Ambience Dimmer + Auditorium Format Pill */}
        <div className="flex items-center gap-2.5">
          {selectedShowtime && (
            <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0E]/95 backdrop-blur-xl border border-[#D4AF37]/40 text-xs font-mono text-[#E8D49A] shadow-2xl whitespace-nowrap">
              <Armchair className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span className="font-bold text-[#F5EFE6]">{selectedShowtime.screenName}</span>
              <span className="text-[#D4AF37]">•</span>
              <span>{seats.length} Seats</span>
              <span className="text-[#D4AF37]">•</span>
              <span className="text-[#D4AF37] font-bold">{selectedShowtime.format}</span>
            </div>
          )}

          {/* House Lights Dimmer Toggle */}
          <button
            onClick={() => setIsDimmed(!isDimmed)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-all shadow-2xl cursor-pointer whitespace-nowrap ${
              isDimmed
                ? 'bg-[#5B0F1E] border border-[#D4AF37] text-[#E8D49A]'
                : 'bg-[#0A0A0E]/95 backdrop-blur-xl border border-[#D4AF37]/40 text-[#B3B0B8] hover:text-[#F5EFE6] hover:border-[#D4AF37]'
            }`}
            title="Toggle between House Lights & Showtime Dimmed"
          >
            <Lightbulb className={`w-3.5 h-3.5 ${isDimmed ? 'text-[#D4AF37]' : 'text-zinc-400'}`} />
            <span>{isDimmed ? 'Showtime' : 'Lights'}</span>
          </button>
        </div>
      </div>

      {/* Dropdown VIP Channel Guide Menu Drawer */}
      {isChannelGuideOpen && (
        <div className="absolute top-16 left-4 z-30 w-[360px] glass-cinema-gold p-3.5 rounded-2xl border border-[#D4AF37]/60 shadow-2xl backdrop-blur-xl animate-fade-in flex flex-col gap-2.5">
          <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-2">
            <div className="flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
              <span className="text-xs font-serif font-bold text-[#F5EFE6]">
                VIP Cinema Broadcast Guide
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#D4AF37]">
              {CINEMA_TRACKS.length} Live Feeds
            </span>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1">
            {(['All', 'Tamil Song', 'Hollywood IMAX'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono tracking-wider transition-colors cursor-pointer ${
                  selectedFilter === cat
                    ? 'bg-[#D4AF37] text-[#0A0A0C] font-bold shadow-gold-glow'
                    : 'bg-[#0A0A0C]/40 text-[#B3B0B8] hover:text-white'
                }`}
              >
                {cat === 'All' ? `All (${CINEMA_TRACKS.length})` : cat === 'Tamil Song' ? 'Tamil Hits (6)' : 'IMAX (2)'}
              </button>
            ))}
          </div>

          {/* Channel List */}
          <div className="flex flex-col gap-1.5 max-h-[260px] overflow-y-auto pr-1">
            {filteredTracks.map((track) => {
              const isCurrent = track.id === activeTrack.id;
              const origIndex = CINEMA_TRACKS.findIndex((t) => t.id === track.id);
              return (
                <div
                  key={track.id}
                  onClick={() => {
                    tuneToChannel(origIndex);
                    setIsChannelGuideOpen(false);
                  }}
                  className={`p-2 rounded-xl transition-all cursor-pointer flex items-center justify-between border ${
                    isCurrent
                      ? 'bg-[#5B0F1E] border-[#D4AF37] shadow-gold-glow'
                      : 'bg-[#0A0A0C]/50 hover:bg-[#0A0A0C]/80 border-transparent hover:border-[#D4AF37]/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-6 h-6 rounded flex items-center justify-center font-mono font-bold text-[11px] shrink-0 ${
                        isCurrent
                          ? 'bg-[#D4AF37] text-[#0A0A0C]'
                          : 'bg-white/10 text-white/70'
                      }`}
                    >
                      0{track.channelNumber}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-serif font-bold text-[#F5EFE6] truncate">
                          {track.title}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded font-mono font-bold uppercase bg-[#D4AF37]/20 text-[#E8D49A] border border-[#D4AF37]/30">
                          {track.badge}
                        </span>
                      </div>
                      <span className="text-[10px] text-zinc-400 truncate">
                        {track.artist}
                      </span>
                    </div>
                  </div>

                  {isCurrent && (
                    <div className="flex items-center gap-1 shrink-0 text-[#D4AF37]">
                      <span className="w-1 h-3 bg-[#D4AF37] animate-pulse" />
                      <span className="w-1 h-4 bg-[#D4AF37] animate-pulse" style={{ animationDelay: '0.2s' }} />
                      <span className="w-1 h-2 bg-[#D4AF37] animate-pulse" style={{ animationDelay: '0.4s' }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* On-Screen OSD Channel Toast Banner */}
      {channelToast && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none animate-fade-in">
          <div className="glass-cinema-gold px-6 py-2.5 rounded-full border-2 border-[#D4AF37] flex items-center gap-3 shadow-2xl backdrop-blur-xl">
            <Radio className="w-4 h-4 text-[#D4AF37] animate-pulse" />
            <div className="flex flex-col">
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#D4AF37] font-bold">
                BROADCAST CHANNEL TUNED
              </span>
              <span className="text-xs font-serif font-bold text-[#F5EFE6]">
                {channelToast}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Subtle 360 Drag Hint (Bottom Left) */}
      <div className="absolute bottom-4 left-4 z-20 pointer-events-none hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-cinema border border-[#D4AF37]/30 text-[10px] font-mono text-[#E8D49A]">
        <Compass className="w-3 h-3 text-[#D4AF37]" />
        <span>360° Drag to Look Around</span>
      </div>

      {/* 360 Camera Perspective Floating Dock (Bottom Right - Never Collides!) */}
      <div className="absolute bottom-4 right-4 flex items-center gap-1 glass-cinema-gold p-1.5 rounded-2xl border border-[#D4AF37]/50 shadow-2xl backdrop-blur-xl z-20 pointer-events-auto">
        <span className="hidden xl:flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider text-[#D4AF37] px-2 font-bold">
          <Compass className="w-3 h-3" />
          <span>View:</span>
        </span>

        <button
          onClick={() => {
            setSeatedPreviewSeat(null);
            setActiveView('screen');
          }}
          className={`px-2.5 py-1.5 rounded-xl text-[10px] font-mono uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer font-bold ${
            activeView === 'screen' && !seatedPreviewSeat
              ? 'bg-[#5B0F1E] border border-[#D4AF37] text-[#E8D49A] shadow-gold-glow'
              : 'text-[#B3B0B8] hover:text-white hover:bg-white/10'
          }`}
          title="Face Screen"
        >
          <Film className="w-3 h-3 text-[#D4AF37]" />
          <span>Screen</span>
        </button>

        <button
          onClick={() => {
            setSeatedPreviewSeat(null);
            setActiveView('back');
          }}
          className={`px-2.5 py-1.5 rounded-xl text-[10px] font-mono uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer font-bold ${
            activeView === 'back' && !seatedPreviewSeat
              ? 'bg-[#5B0F1E] border border-[#D4AF37] text-[#E8D49A] shadow-gold-glow'
              : 'text-[#B3B0B8] hover:text-white hover:bg-white/10'
          }`}
          title="VIP Entry Doors"
        >
          <DoorOpen className="w-3 h-3 text-emerald-400" />
          <span>Back</span>
        </button>

        <button
          onClick={() => {
            setSeatedPreviewSeat(null);
            setActiveView('left-exit');
          }}
          className={`px-2.5 py-1.5 rounded-xl text-[10px] font-mono uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer font-bold ${
            activeView === 'left-exit' && !seatedPreviewSeat
              ? 'bg-[#5B0F1E] border border-[#D4AF37] text-[#E8D49A] shadow-gold-glow'
              : 'text-[#B3B0B8] hover:text-white hover:bg-white/10'
          }`}
          title="Left Exit"
        >
          <ArrowLeft className="w-3 h-3 text-emerald-400" />
          <span>Left</span>
        </button>

        <button
          onClick={() => {
            setSeatedPreviewSeat(null);
            setActiveView('right-exit');
          }}
          className={`px-2.5 py-1.5 rounded-xl text-[10px] font-mono uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer font-bold ${
            activeView === 'right-exit' && !seatedPreviewSeat
              ? 'bg-[#5B0F1E] border border-[#D4AF37] text-[#E8D49A] shadow-gold-glow'
              : 'text-[#B3B0B8] hover:text-white hover:bg-white/10'
          }`}
          title="Right Exit"
        >
          <ArrowRight className="w-3 h-3 text-emerald-400" />
          <span>Right</span>
        </button>

        <button
          onClick={() => {
            setSeatedPreviewSeat(null);
            setActiveView('recliners');
          }}
          className={`px-2.5 py-1.5 rounded-xl text-[10px] font-mono uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer font-bold ${
            activeView === 'recliners' && !seatedPreviewSeat
              ? 'bg-[#5B0F1E] border border-[#D4AF37] text-[#E8D49A] shadow-gold-glow'
              : 'text-[#B3B0B8] hover:text-white hover:bg-white/10'
          }`}
          title={`Commanding view from rear VIP row (Row ${rows[rows.length - 1]})`}
        >
          <Eye className="w-3 h-3 text-[#D4AF37]" />
          <span>VIP Row</span>
        </button>

        <button
          onClick={() => {
            setSeatedPreviewSeat(null);
            setActiveView('top-down');
          }}
          className={`px-2.5 py-1.5 rounded-xl text-[10px] font-mono uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer font-bold ${
            activeView === 'top-down' && !seatedPreviewSeat
              ? 'bg-[#5B0F1E] border border-[#D4AF37] text-[#E8D49A] shadow-gold-glow'
              : 'text-[#B3B0B8] hover:text-white hover:bg-white/10'
          }`}
          title="Look down toward seats"
        >
          <Maximize2 className="w-3 h-3 text-[#D4AF37]" />
          <span>Down</span>
        </button>
      </div>

      {/* Active Seated Preview Notification Banner */}
      {seatedPreviewSeat && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
          <div className="glass-cinema-gold px-5 py-2 rounded-full border border-[#D4AF37] flex items-center gap-3 shadow-2xl backdrop-blur-md">
            <Armchair className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs font-serif font-bold text-[#F5EFE6]">
              Sitting in Row {seatedPreviewSeat.row} • Seat {seatedPreviewSeat.number}
            </span>
            <button
              onClick={() => setSeatedPreviewSeat(null)}
              className="text-[10px] font-mono uppercase bg-[#5B0F1E] hover:bg-[#8A152E] text-[#E8D49A] px-2.5 py-1 rounded-full cursor-pointer transition-colors"
            >
              Stand Up
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Hovered Seat HUD at Bottom with "Sit in this Seat" Preview Action */}
      {hoveredSeat && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
          <div className="glass-cinema-gold px-5 py-2.5 rounded-2xl shadow-2xl border border-[#D4AF37] flex items-center gap-3.5 backdrop-blur-md animate-fade-in">
            <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-ping" />
            <div>
              <span className="font-serif font-bold text-sm text-[#F5EFE6]">
                Row {hoveredSeat.row} • Seat {hoveredSeat.number}
              </span>
              <span className="text-xs text-[#E8D49A] font-mono ml-2">
                ({hoveredSeat.category} — ₹{hoveredSeat.price})
              </span>
            </div>

            {/* Quick Sit Here Button */}
            <button
              onClick={() => setSeatedPreviewSeat(hoveredSeat)}
              className="px-3 py-1 rounded-lg bg-[#D4AF37] hover:bg-[#E8D49A] text-[#0A0A0C] font-bold text-[10px] uppercase font-mono tracking-wider transition-colors cursor-pointer flex items-center gap-1 shadow-gold-glow"
              title="Experience exact view of the IMAX screen from this seat"
            >
              <Eye className="w-3 h-3" />
              <span>Sit Here</span>
            </button>

            <span className="text-[10px] font-mono uppercase text-[#A68A2D] bg-[#0A0A0C]/60 px-2 py-0.5 rounded border border-[#D4AF37]/30">
              {hoveredSeat.status === 'booked' ? 'Reserved' : 'Click to Reserve'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
