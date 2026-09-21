import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static export served from GitHub Pages at /slides/ and mounted at maxghenis.com/slides/.
  // Static export for GitHub Pages at /slides/. Trailing slashes give each deck a directory with index.html,
  // which Pages serves with a 200; maxghenis.com adds one exact rewrite per deck so the slash survives its proxy.
  output: 'export',
  trailingSlash: true,
  basePath: '/slides',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: '/slides',
  },
  // Pin the workspace root so Turbopack does not silently pick up a stray
  // lockfile from a parent directory during local development or CI.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
