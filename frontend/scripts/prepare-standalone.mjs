import { cp, mkdir } from "node:fs/promises";

// Vercel consumes Next.js output directly and does not need the Docker bundle.
if (process.env.VERCEL) process.exit(0);

const standalone = ".next/standalone";

await mkdir(`${standalone}/.next`, { recursive: true });
await cp("public", `${standalone}/public`, { recursive: true, force: true });
await cp(".next/static", `${standalone}/.next/static`, {
  recursive: true,
  force: true,
});
