import React from 'react';
import { useAudioStore } from '../../store/useAudioStore';

export const VolumetricSpotlights: React.FC<{ active?: boolean }> = ({ active = true }) => {
  const audioIntensity = useAudioStore((s) => s.audioIntensity);

  if (!active) return null;

  return (
    <group>
      {/* Downward Warm Spotlight Left on Aisle */}
      <spotLight
        position={[-3.5, 12, -2]}
        target-position={[-1.5, 0, -6]}
        color="#F5EFE6"
        intensity={1.2 + audioIntensity * 0.5}
        angle={Math.PI / 5}
        penumbra={0.85}
        distance={25}
        castShadow
      />

      {/* Downward Warm Spotlight Right on Aisle */}
      <spotLight
        position={[3.5, 12, -2]}
        target-position={[1.5, 0, -6]}
        color="#F5EFE6"
        intensity={1.2 + audioIntensity * 0.5}
        angle={Math.PI / 5}
        penumbra={0.85}
        distance={25}
        castShadow
      />

      {/* Rear High Projector Light Aimed at Screen */}
      <spotLight
        position={[0, 10, 12]}
        target-position={[0, 4.8, -16.5]}
        color="#FFF5DC"
        intensity={2.2 + audioIntensity * 0.8}
        angle={0.48}
        penumbra={0.9}
        distance={36}
      />
    </group>
  );
};
