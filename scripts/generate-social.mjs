import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
const artwork = await readFile(new URL("../public/social-preview.svg", import.meta.url));
await sharp(artwork).png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL("../public/social-preview.png", import.meta.url)));
console.log("Generated social-preview.png (1200 × 630).");
