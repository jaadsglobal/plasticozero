import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { loader: 'custom', loaderFile: './lib/image-loader.ts', deviceSizes: [480, 768, 1024, 1600], imageSizes: [32, 64, 128, 256, 384], qualities: [75, 85] },
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
};
export default config;
