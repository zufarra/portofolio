import * as icons from "simple-icons";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// Brand-colored local marks from Simple Icons (CC0). Rendered on a light paper background.
const names = [
  "siNextdotjs",
  "siTypescript",
  "siFlutter",
  "siDart",
  "siPython",
  "siDjango",
  "siSpringboot",
  "siPostgresql",
  "siDocker",
  "siGit",
  "siGithub",
  "siOpenjdk",
  "siNeon",
  "siFigma",
  "siReact",
  "siVite",
  "siFastapi",
  "siPytorch",
  "siOpencv",
  "siThymeleaf",
  "siTailwindcss",
];
const output = new URL("../public/tools/", import.meta.url);
await mkdir(output, { recursive: true });
for (const name of names) {
  const icon = icons[name];
  if (!icon) throw Error(`Missing icon ${name}`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#${icon.hex}"><title>${icon.title}</title><path d="${icon.path}"/></svg>\n`;
  await writeFile(fileURLToPath(new URL(`${icon.slug}.svg`, output)), svg);
}
console.log(`Generated ${names.length} local Simple Icons SVG assets.`);
