import createNextIntlPlugin from 'next-intl/plugin';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

initOpenNextCloudflareForDev();

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Cloudflare optimization
  },
  outputFileTracingExcludes: {
    '*': [
      '**/node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf.bin',
    ],
  },
  experimental: {
    // If needed for specific CF compat
  }
};

export default withNextIntl(nextConfig);
