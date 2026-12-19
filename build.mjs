import { build, context } from "esbuild";
import { copyFile, mkdir, rm } from "node:fs/promises";

const watch = process.argv.includes("--watch");

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });

const options = {
  entryPoints: ["index.js"],
  bundle: true,
  outfile: "dist/index.js",
  format: "iife",
  target: "chrome80",
  minify: false,
  sourcemap: false,
  logLevel: "info",
};

if (watch) {
  const ctx = await context(options);
  await ctx.watch();
  console.log("Watching index.js for changes...");
} else {
  await build(options);
}

await copyFile("index.html", "dist/index.html");
