# 3D models (optional)

The site works with no files here: every vehicle and the plane are built from primitives.
Drop real models in this folder and they are used automatically (the procedural version is the fallback).

| File | Used for |
| --- | --- |
| `e-class.glb` | Premium Sedan |
| `suv.glb` | Luxury SUV |
| `sprinter.glb` | Executive Sprinter |
| `plane.glb` | Plane in the Journey and airport hero |

- Keep each file **under 3 MB**. Compress with Draco (`gltf-transform optimize in.glb out.glb --compress draco`). Draco decoder files are already in `public/draco/`.
- Model should face +Z, sit on the ground (y = 0) and be about 4.5 units long (sedan). Scale in Blender before export.
- `manifest.json` is generated automatically by `npm run dev` / `npm run build` (script: `scripts/models-manifest.mjs`). Do not edit it by hand.
- Free sources: Sketchfab (filter "Downloadable" + Creative Commons), Poly Pizza, Kenney.nl.
- **Follow each model's licence** (credit the author if CC-BY) and do not use branded vehicles you have no right to use.
