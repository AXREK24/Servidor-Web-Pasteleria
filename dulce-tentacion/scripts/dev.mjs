/**
 * Arranca backend y frontend a la vez en una sola terminal.
 *   node scripts/dev.mjs      (desde la carpeta dulce-tentacion)
 * Ctrl+C para los dos.
 */

import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const procs = [];

function run(name, dir, color) {
  const child = spawn(npm, ["run", "dev"], { cwd: path.join(root, dir), shell: process.platform === "win32" });
  const tag = `\x1b[${color}m[${name}]\x1b[0m `;
  const pipe = stream => stream.on("data", d => process.stdout.write(String(d).replace(/^(?=.)/gm, tag)));
  pipe(child.stdout);
  pipe(child.stderr);
  child.on("exit", code => {
    console.log(`${tag}terminó (código ${code})`);
    procs.forEach(p => p.kill());
    process.exit(code ?? 0);
  });
  procs.push(child);
}

run("api", "backend", "33");
run("web", "frontend", "35");

process.on("SIGINT", () => procs.forEach(p => p.kill()));
