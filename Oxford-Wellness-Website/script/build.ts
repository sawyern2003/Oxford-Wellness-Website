import { build as esbuild } from "esbuild";
import { build as viteBuild } from "vite";
import { readdir, rm, readFile, unlink } from "fs/promises";
import path from "path";
import { prerender } from "./prerender";
import { isPrivateComparisonAsset } from "./privateComparisonAssets";

// server deps to bundle to reduce openat(2) syscalls
// which helps cold start times
const allowlist = [
  "@google/generative-ai",
  "axios",
  "connect-pg-simple",
  "cors",
  "date-fns",
  "drizzle-orm",
  "drizzle-zod",
  "express",
  "express-rate-limit",
  "express-session",
  "jsonwebtoken",
  "memorystore",
  "multer",
  "nanoid",
  "nodemailer",
  "openai",
  "passport",
  "passport-local",
  "pg",
  "stripe",
  "uuid",
  "ws",
  "xlsx",
  "zod",
  "zod-validation-error",
];

async function buildAll() {
  console.log("checking hero assets...");
  const { checkHeroAssets } = await import("./check-hero-assets");
  await checkHeroAssets();

  await rm("dist", { recursive: true, force: true });

  console.log("building client...");
  await viteBuild();

  if (process.env.VITE_ILLUSTRATIVE_COMPARISONS !== "true") {
    const assetsDir = path.resolve("dist/public/assets");
    const files = await readdir(assetsDir);
    const privateLayers = files.filter((file) => isPrivateComparisonAsset(file));
    await Promise.all(privateLayers.map((file) => unlink(path.join(assetsDir, file))));
    if (privateLayers.length) {
      console.log(`kept private comparison layers out of production (${privateLayers.join(", ")})`);
    }
  }

  console.log("prerendering pages...");
  await prerender();

  console.log("building server...");
  const pkg = JSON.parse(await readFile("package.json", "utf-8"));
  const allDeps = [
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.devDependencies || {}),
  ];
  const externals = allDeps.filter((dep) => !allowlist.includes(dep));

  await esbuild({
    entryPoints: ["server/index.ts"],
    platform: "node",
    bundle: true,
    format: "cjs",
    outfile: "dist/index.cjs",
    define: {
      "process.env.NODE_ENV": '"production"',
    },
    minify: true,
    external: externals,
    logLevel: "info",
  });
}

buildAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
