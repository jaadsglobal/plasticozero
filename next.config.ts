import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true, qualities: [75, 85] },
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
};
export default config;
