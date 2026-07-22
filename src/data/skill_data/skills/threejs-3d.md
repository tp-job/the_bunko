---
name: threejs-3d
description: Three.js and React Three Fiber scene construction — geometry, materials, lighting, and draw-call budgets. Use when building 3D scenes on the web, debugging low frame rates, loading GLTF models, or setting up post-processing.
---

# Three.js / React Three Fiber

## Scene budget

Decide the budget before writing the scene, then hold it.

| Target | Draw calls | Triangles | Textures |
| --- | --- | --- | --- |
| Mobile | < 100 | < 150k | < 30 MB |
| Desktop | < 300 | < 1M | < 100 MB |

Check the live numbers with `renderer.info.render` every session — regressions
are invisible until the scene is already slow.

## Cost model

Frame cost comes from draw calls first, shader complexity second, and triangle
count a distant third.

- Merge static meshes that share a material (`BufferGeometryUtils.mergeGeometries`).
- Use `InstancedMesh` for anything repeated more than ~20 times.
- Reuse geometry and material instances; creating them per object is the most
  common performance mistake.
- Dispose geometries, materials, and textures when removing objects — the GPU
  memory is not garbage collected.

## Materials and lighting

- `MeshStandardMaterial` is the default. Drop to `MeshBasicMaterial` for anything
  unlit, and to `MeshLambertMaterial` on mobile when PBR is not needed.
- Bake lighting into textures for static scenes; real-time lights multiply shader
  cost per object.
- One shadow-casting light. Shadow maps are expensive; set a tight
  `shadow.camera` frustum around the area that actually needs them.
- Use an environment map for reflections instead of extra lights — it looks
  better and costs one texture lookup.

## Textures

- Power-of-two dimensions, compressed formats (KTX2/Basis) via `KTX2Loader`.
- Generate mipmaps; without them, minified textures alias and thrash the cache.
- Set `colorSpace = THREE.SRGBColorSpace` on color maps only — normal, roughness,
  and metalness maps stay linear or they render subtly wrong.

## Models

- Ship GLTF/GLB, compressed with Draco or Meshopt.
- Run `gltf-transform optimize` before committing an asset.
- In R3F, `useGLTF.preload(url)` at module scope so the fetch starts before mount.

## React Three Fiber specifics

- Never `setState` inside `useFrame` — it re-renders React 60 times a second.
  Mutate refs directly: `ref.current.rotation.y += delta`.
- Wrap the canvas subtree in `<Suspense>` and load assets with `useLoader`.
- Reuse objects across frames: allocate `new THREE.Vector3()` outside `useFrame`,
  not inside it, or the garbage collector will cause frame drops.
- `<Canvas frameloop="demand">` for scenes that only move on interaction — it
  stops rendering when idle and saves battery.

## Responsiveness and cleanup

- Cap `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`; retina at 3× costs
  9× the fragment work for no visible gain.
- Handle resize by updating both `camera.aspect` (then `updateProjectionMatrix()`)
  and `renderer.setSize`.
- Pause the loop when the tab is hidden (`document.visibilityState`).
- Always provide a non-WebGL fallback and respect `prefers-reduced-motion`.

## Debug checklist

- [ ] `renderer.info.render.calls` inside budget
- [ ] No geometry/material allocation inside the render loop
- [ ] Disposal on unmount for every created resource
- [ ] Pixel ratio capped at 2
- [ ] Scene pauses when off-screen or hidden
