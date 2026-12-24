/**
 * Converts owner-supplied documentation in ./image into web-sized WebP files in ./public/docs.
 * Run: node scripts/optimize-docs.mjs
 */
import sharp from "sharp";
import { mkdir, readdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const source = path.join(root, "image");
const output = path.join(root, "public", "docs");

/** Source folder (relative to ./image) → public key. */
const map = [
  { from: "Achievements", key: "achievements" },
  { from: "BNI", key: "bni" },
  { from: "Excel Generator", key: "excel-generator" },
  { from: "Experience", key: "experience-logos" },
  { from: "RAISE", key: "codex-hackathon" },
  { from: "RISTEK", key: "ristek" },
  { from: "SiKecil", key: "si-kecil" },
  { from: "Sobat Tani", key: "sobat-tani" },
  { from: "Sovita Mobile", key: "sovita-mobile" },
  { from: "Teaching Assistant/Alin", key: "ta-linear-algebra" },
  { from: "Teaching Assistant/PSD Odd 2425", key: "ta-digital-system" },
  { from: "Udehnih", key: "udehnih" },
];

const isImage = (name) => /\.(jpe?g|png|webp|heic)$/i.test(name);

await rm(output, { recursive: true, force: true });

for (const { from, key } of map) {
  const dir = path.join(source, from);
  const files = (await readdir(dir)).filter(isImage).sort();
  await mkdir(path.join(output, key), { recursive: true });
  let index = 1;
  for (const file of files) {
    const input = path.join(dir, file);
    const base = path.join(output, key, String(index));
    const image = sharp(input, { limitInputPixels: false }).rotate();
    const meta = await image.metadata();
    await image
      .clone()
      .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(`${base}.webp`);
    await image
      .clone()
      .resize({ width: 720, height: 720, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(`${base}-sm.webp`);
    const out = await sharp(`${base}.webp`).metadata();
    console.log(`${from}/${file} (${meta.width}x${meta.height}) -> docs/${key}/${index}.webp ${out.width}x${out.height}`);
    index++;
  }
}
