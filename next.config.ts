import createNextIntlPlugin from 'next-intl/plugin';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

initOpenNextCloudflareForDev();

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 允许局域网 IP 访问 dev server 时建立 HMR / hydration 连接（手机真机调试）
  allowedDevOrigins: ['192.168.0.103', '192.168.1.121', 'localhost', 'http://192.168.0.103:3000', 'http://192.168.1.121:3000', 'http://localhost:3000'],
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
    // 仅生产环境强制 HTTPS 升级（本地 http 会被这条规则打乱）
    const upgradeInsecure = isDev ? '' : ' upgrade-insecure-requests;';

    /*
     * CSP 说明（重要）：
     *
     * script-src 仍保留 'unsafe-inline'，这是**有意保留的最后一项**，原因不是偷懒：
     * 本站所有页面都内联 JSON-LD 结构化数据，要用 nonce 替代 'unsafe-inline'，
     * 必须让 Next 读到自己注入的 CSP request header 才能给 hydration 脚本加 nonce。
     * 而 next-intl 的 localePrefix: 'as-needed' 会用内部 rewrite 处理无语言前缀的路径
     * （如 /result/x → /en/result/x），rewrite 响应无法追加 request header；
     * 拿不到 request header，Next 就不会给自身的 inline 脚本加 nonce，页面直接白屏。
     *
     * 要做严格 nonce CSP，需要：重写 locale 解析层（自己完成 rewrite 并注入 header）
     * + 全站 JSON-LD 补 nonce + 登录/支付真机回归。属于独立迭代，不适合混在本次修复里。
     *
     * 作为补偿，这里做了三件事：
     *   1. script-src-attr 'none' —— 禁止内联事件处理器属性，
     *      挡住 `<img onerror=...>` 这类最典型的 HTML 注入载荷（React 不依赖内联事件）
     *   2. base-uri / form-action / object-src / frame-ancestors 全部收紧
     *   3. 除 script-src 外的指令一律不给 'unsafe-inline'
     */
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${unsafeEval} https://*.paypal.com https://*.paypalobjects.com https://*.clerk.accounts.dev https://clerk.accounts.dev https://*.clerk.com https://clerk.com https://clerk.getyourchinesename.com https://getyourchinesename.com https://cdn.jsdelivr.net https://unpkg.com https://gcore.jsdelivr.net https://fastly.jsdelivr.net https://static.cloudflareinsights.com https://challenges.cloudflare.com https://hcaptcha.com https://*.hcaptcha.com`,
      // 禁止内联事件处理器（onclick/onerror/...），React 事件走 addEventListener 不受影响
      "script-src-attr 'none'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://hcaptcha.com https://*.hcaptcha.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: https: blob: https://*.clerk.com https://clerk.com https://*.clerk.accounts.dev https://clerk.accounts.dev https://clerk.getyourchinesename.com",
      "connect-src 'self' https://*.paypal.com https://*.paypalobjects.com https://*.clerk.accounts.dev https://clerk.accounts.dev https://*.clerk.com https://clerk.com https://clerk.getyourchinesename.com https://api.clerk.com https://getyourchinesename.com https://cdn.jsdelivr.net https://unpkg.com https://gcore.jsdelivr.net https://fastly.jsdelivr.net https://cloudflareinsights.com https://*.cloudflareinsights.com https://challenges.cloudflare.com https://hcaptcha.com https://*.hcaptcha.com",
      "frame-src https://*.paypal.com https://*.paypalobjects.com https://*.clerk.accounts.dev https://clerk.accounts.dev https://*.clerk.com https://clerk.com https://clerk.getyourchinesename.com https://challenges.cloudflare.com https://hcaptcha.com https://*.hcaptcha.com",
      // TTS 通过 <audio> 播 /api/tts，波形印章等下载走 blob
      "media-src 'self' blob:",
      "worker-src 'self' blob:",
      "manifest-src 'self'",
      // 禁止 <object>/<embed>；禁止 <base> 被注入改写相对 URL
      "object-src 'none'",
      "base-uri 'self'",
      // 表单只能提交到本站（PayPal 走 SDK，不发原生表单）
      "form-action 'self'",
      // 与 X-Frame-Options 一致，现代浏览器以这条为准
      "frame-ancestors 'self'",
    ].join('; ') + ';' + upgradeInsecure;

    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(self "https://www.paypal.com")' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          // 避免 Referer 泄漏到第三方，同时保留同源路径信息
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
          { key: 'Content-Security-Policy', value: csp },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
