import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

// Bundlers drop module-level directives, so add "use client" back. Components use hooks and
// event handlers; without it, Next.js App Router fails when they are imported from a Server Component.
// The leading ";" in the source map shifts mappings down by the inserted line.
const js = readFileSync("dist/index.js", "utf8");
if (!js.startsWith('"use client"')) {
  writeFileSync("dist/index.js", `"use client";\n${js}`);
  const map = JSON.parse(readFileSync("dist/index.js.map", "utf8"));
  map.mappings = `;${map.mappings}`;
  writeFileSync("dist/index.js.map", JSON.stringify(map));
}

// theme.css for Tailwind v4 apps: tokens + an @source so Tailwind scans our compiled JS for class names.
const theme = readFileSync("src/styles/theme.css", "utf8");
writeFileSync("dist/theme.css", `@source "./";\n\n${theme}`);

// styles.css for apps without Tailwind.
execFileSync(
  "tailwindcss",
  ["-i", "src/styles/standalone.css", "-o", "dist/styles.css", "--minify"],
  { stdio: "inherit" },
);
