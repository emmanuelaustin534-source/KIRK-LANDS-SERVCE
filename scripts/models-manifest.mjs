// Lists the .glb files found in public/models and writes public/models/manifest.json.
// Runs automatically before "npm run dev" and "npm run build" (see package.json).
// Drop e-class.glb, suv.glb, sprinter.glb or plane.glb into public/models and restart.
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public", "models");
const allowed = ["e-class.glb", "suv.glb", "sprinter.glb", "plane.glb"];

mkdirSync(dir, { recursive: true });
const found = readdirSync(dir).filter((name) => allowed.includes(name));
writeFileSync(join(dir, "manifest.json"), JSON.stringify({ files: found }, null, 2) + "\n");
console.log(found.length ? `3D models found: ${found.join(", ")}` : "No GLB models found. Using the built-in procedural vehicles.");
