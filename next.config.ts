import createNextIntlPlugin from 'next-intl/plugin';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

initOpenNextCloudflareForDev();

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 允许局域网 IP 访问 dev server 时建立 HMR / hydration 连接（手机真机调试）
  allowedDevOrigins: ['192.168.0.103', 'localhost', 'http://192.168.0.103:3000', 'http://localhost:3000'],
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
  },
  async headers() {
    // 开发模式 React 需要 eval() 重建调用栈；生产模式不需要，移除可提升 XSS 防护
    const isDev = process.env.NODE_ENV === 'development';
    const unsafeEval = isDev ? " 'unsafe-eval'" : '';
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          // CSP: 允许 PayPal SDK、Clerk 与内联样式（项目大量使用内联 style）
          // 生产环境不含 'unsafe-eval'；'unsafe-inline' 暂保留（后续可引入 nonce 替代）
          { key: 'Content-Security-Policy', value: `default-src 'self'; script-src 'self' 'unsafe-inline'${unsafeEval} https://*.paypal.com https://*.paypalobjects.com https://*.clerk.accounts.dev https://clerk.accounts.dev https://*.clerk.com https://clerk.com https://clerk.getyourchinesename.com https://getyourchinesename.com https://cdn.jsdelivr.net https://unpkg.com https://gcore.jsdelivr.net https://fastly.jsdelivr.net https://static.cloudflareinsights.com https://challenges.cloudflare.com https://hcaptcha.com https://*.hcaptcha.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://hcaptcha.com https://*.hcaptcha.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: https: blob: https://*.clerk.com https://clerk.com https://*.clerk.accounts.dev https://clerk.accounts.dev https://clerk.getyourchinesename.com; connect-src 'self' https://*.paypal.com https://*.paypalobjects.com https://*.clerk.accounts.dev https://clerk.accounts.dev https://*.clerk.com https://clerk.com https://clerk.getyourchinesename.com https://api.clerk.com https://getyourchinesename.com https://cdn.jsdelivr.net https://unpkg.com https://gcore.jsdelivr.net https://fastly.jsdelivr.net https://cloudflareinsights.com https://*.cloudflareinsights.com https://challenges.cloudflare.com https://hcaptcha.com https://*.hcaptcha.com; frame-src https://*.paypal.com https://*.paypalobjects.com https://*.clerk.accounts.dev https://clerk.accounts.dev https://*.clerk.com https://clerk.com https://clerk.getyourchinesename.com https://challenges.cloudflare.com https://hcaptcha.com https://*.hcaptcha.com;` },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
