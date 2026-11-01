import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { CinemaScreen } from './CinemaScreen';
import { VelvetCurtains } from './VelvetCurtains';
import { InstancedVelvetSeats } from './InstancedVelvetSeats';
import { AuditoriumArchitecture } from './AuditoriumArchitecture';
import { VolumetricSpotlights } from './VolumetricSpotlights';
import { DustMotes } from './DustMotes';

interface TheatreExperienceProps {
  isEntered: boolean;
  onIntroComplete?: () => void;
}

// Camera Rig controller for dolly and mouse parallax
const CameraRig: React.FC<{ isEntered: boolean; onCurtainOpenChange: (val: number) => void }> = ({
  isEntered,
  onCurtainOpenChange,
}) => {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const animState = useRef({
    camZ: 13.5,
    camY: 6.8,
    curtainOpen: 0,
    lookAtY: 4.8,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!isEntered) return;

    // Cinematic GSAP timeline: dolly camera forward & open velvet curtains
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
    });

    tl.to(
      animState.current,
      {
        curtainOpen: 1.0,
        duration: 3.5,
        onUpdate: () => onCurtainOpenChange(animState.current.curtainOpen),
      },
      0.5
    );

    tl.to(
      animState.current,
      {
        camZ: 3.5,
        camY: 4.2,
        lookAtY: 5.2,
        duration: 4.2,
      },
      0.8
    );

    return () => {
      tl.kill();
    };
  }, [isEntered, onCurtainOpenChange]);

  useFrame(() => {
    // Smooth camera dolly
    camera.position.z = animState.current.camZ;
    // Add subtle mouse parallax
    const targetX = mouseRef.current.x * 0.45;
    const targetY = animState.current.camY + mouseRef.current.y * 0.25;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);

    camera.lookAt(0, animState.current.lookAtY, -17);
  });

  return null;
};

export const TheatreScene: React.FC<TheatreExperienceProps> = ({
  isEntered,
  onIntroComplete,
}) => {
  const [curtainOpenProgress, setCurtainOpenProgress] = useState(0);
  const [isScreenPoweredOn, setIsScreenPoweredOn] = useState(false);

  useEffect(() => {
    if (isEntered) {
      const timer = setTimeout(() => {
        setIsScreenPoweredOn(true);
        onIntroComplete?.();
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [isEntered, onIntroComplete]);

  return (
    <div className="w-full h-full absolute inset-0 pointer-events-none select-none">
      <Canvas
        camera={{ position: [0, 6.8, 13.5], fov: 52, near: 0.1, far: 90 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.25,
        }}
        dpr={[1, 1.75]}
      >
        <color attach="background" args={['#08080A']} />
        <fog attach="fog" args={['#08080A', 25, 65]} />

        {/* Cinematic Ambient & Key Lighting */}
        <ambientLight intensity={1.1} color="#523B42" />
        <directionalLight position={[0, 16, 6]} intensity={1.5} color="#FFF5DC" />
        <pointLight position={[0, 4.8, -13]} intensity={2.6} color="#FFE6B0" distance={25} />

        {/* Camera Animator & Mouse Parallax */}
        <CameraRig
          isEntered={isEntered}
          onCurtainOpenChange={(val) => setCurtainOpenProgress(val)}
        />

        {/* 3D Scene Components */}
        <AuditoriumArchitecture />
        <InstancedVelvetSeats />
        <CinemaScreen isPoweredOn={isScreenPoweredOn} />
        <VelvetCurtains openProgress={curtainOpenProgress} />
        <VolumetricSpotlights active={isEntered} />
        <DustMotes count={300} />

        {/* Postprocessing Bloom & Vignette */}
        <EffectComposer enableNormalPass={false} multisampling={2}>
          <Bloom
            luminanceThreshold={0.55}
            luminanceSmoothing={0.7}
            intensity={0.65}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.15} darkness={0.85} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};
