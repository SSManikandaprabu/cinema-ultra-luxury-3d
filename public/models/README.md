# CINÉMA 3D Models Directory

This directory is designated for optional glTF/GLB models used in the 3D theatre scenes.

## Procedural Geometry Engine
CINÉMA utilizes an ultra-optimized procedural geometry pipeline built with Three.js and React Three Fiber:
- **Auditorium**: Stepped tiered seating planes, acoustic grooved wall panels, ceiling light baffles, grand IMAX curved screen frame.
- **Velvet Recliners**: Instanced meshes with ergonomic cushions, metallic gold cup holders, and realistic armrests.
- **Volumetric Spotlights & Light Shafts**: Custom cone geometries with additive blending and soft falloffs.

## Adding External GLB Models
If you wish to supplement or replace procedural meshes with custom 3D models:
1. Place `.glb` or `.gltf` files in this directory (`public/models/`).
2. Optimize with `gltf-transform` (draco compression or meshopt).
3. Keep polygon budgets under 50,000 triangles for mobile performance.
