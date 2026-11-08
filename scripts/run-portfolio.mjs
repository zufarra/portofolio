import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
const mode = process.argv[2];
const localRuntime = fileURLToPath(new URL(`../.tools/node_modules/node/bin/${process.platform === "win32" ? "node.exe" : "node"}`, import.meta.url));
let runtime = process.execPath;
if (Number(process.versions.node.split(".")[0]) < 22) {
  if (existsSync(localRuntime)) runtime = localRuntime;
  else throw new Error("Node.js 22.13 or newer is required. Install Node 22, then run npm ci.");
}
const args = mode === "start"
  ? ["--import", "./scripts/sites-env.mjs", "./node_modules/wrangler/bin/wrangler.js", "dev", "--config", "dist/server/wrangler.json", "--local", "--persist-to", ".wrangler/state", "--ip", "127.0.0.1", "--inspector-port", "0", ...process.argv.slice(3)]
  : ["scripts/run-framework.mjs", mode, ...process.argv.slice(3)];
const child = spawn(runtime, args, {stdio:"inherit",env:process.env});
child.on("error", error => {console.error(error.message);process.exitCode=1;});
child.on("exit", code => {process.exitCode=code??1;});
for (const signal of ["SIGINT","SIGTERM"]) process.on(signal,()=>child.kill(signal));
