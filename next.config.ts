import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/the-clearing',
  assetPrefix: '/the-clearing',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
