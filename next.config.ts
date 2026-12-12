import type { NextConfig } from "next";
import { randomUUID } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(process.env.STATIC_EXPORT === "1"
    ? { output: "export" as const }
    : { cacheComponents: true, partialPrefetching: true }),
  reactCompiler: true,
  compiler: {
    // Include lazy chunks (notably Recharts) even on a first visit to a different view.
    async runAfterProductionCompile({projectDir, distDir}) {
      const files = await readdir(join(distDir, "static"), {recursive: true});
      const assets = files.map(file => file.replaceAll("\\", "/"))
        .filter(file => /^(immutable\/)?(chunks\/[^/]+\.(js|css)|media\/[^/]+\.woff2)$/.test(file))
        .map(file => `/_next/static/${file}`).sort();
      for (const ext of [".js", ".css", ".woff2"]) {
        if (!assets.some(file => file.endsWith(ext))) throw new Error(`Missing offline assets: ${ext}`);
      }
      const worker = await readFile(join(projectDir, "scripts/service-worker.js"), "utf8");
      const build = JSON.stringify({version: randomUUID(), assets});
      await writeFile(join(projectDir, "public/sw.js"), `self.build = ${build};\n${worker}`);
    },
  },
  ...(process.env.STATIC_EXPORT === "1" ? {} : {
    async headers() {
      return [{
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      }];
    },
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
