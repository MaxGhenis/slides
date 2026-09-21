import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static export served from GitHub Pages at /slides/ and mounted at maxghenis.com/slides/.
  // No trailing slashes: GitHub Pages serves how-sure-are-the-pros.html at /how-sure-are-the-pros, so the
  // maxghenis.com rewrite (which strips a trailing slash) gets a 200 without a redirect off the domain.
  output: 'export',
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
