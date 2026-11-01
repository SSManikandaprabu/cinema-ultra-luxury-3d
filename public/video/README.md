# CINÉMA Video Assets

This directory contains video loops projected onto the 3D IMAX screen.

## Main Assets
- `cinema-trailer.mp4`: Looping H.264 video projected onto the curved 3D cinema screen.

## Automatic Procedural Shader / Canvas Fallback
When `cinema-trailer.mp4` is absent, CINÉMA's 3D engine seamlessly switches to a dynamic, procedural GLSL cinematic light canvas texture that animates light sweeps, film grain, and high-contrast visuals, ensuring the auditorium screen remains luminous and reactive without console errors.

## Recommended Video Specifications
- Codec: H.264 / MP4 (AAC audio or muted)
- Resolution: 1920x1080 (16:9) or 2560x1080 (2.39:1 widescreen)
- Max Bitrate: 3500 kbps (optimized for web streaming)
- Audio: Muted by default (compliance with browser autoplay policies)
