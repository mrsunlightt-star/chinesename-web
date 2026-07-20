import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

/**
 * 从请求的 Cookie 或 Authorization Header 中提取 Clerk session token
 */
function extractSessionToken(request: NextRequest): string | null {
  const authHeader = request.headers.get('Authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return request.cookies.get('__session')?.value || null;
}

/**
 * 验证 Clerk session token 的签名与有效期，返回可信的 userId (sub)。
 *
 * 使用 @clerk/backend 的 verifyToken 做真实签名验证（基于 jose），
 * 解决了原先仅解码 payload 而不校验签名、导致身份可被伪造的严重安全漏洞。
 *
 * 注意：在 Cloudflare Workers / OpenNext 环境下，@clerk/nextjs 的 auth()
 * 会因依赖 fs 模块而崩溃，因此这里直接在 middleware 中用 verifyToken
 * 验签后再把 userId 注入下游请求头（x-clerk-user-id）。
 */
async function getVerifiedClerkUserId(request: NextRequest): Promise<string | null> {
  const token = extractSessionToken(request);
  if (!token) return null;

  try {
    // 动态导入，避免在不需要鉴权的请求路径上加载验证逻辑
    const { verifyToken } = await import('@clerk/backend');

    const secretKey =
      process.env.CLERK_SECRET_KEY ||
      (globalThis as any).CLERK_SECRET_KEY;

    const payload = await verifyToken(token, {
      secretKey,
      // 同时校验 token 来自预期的前端来源，防止 cookie 子域泄露攻击
      authorizedParties: [
        'http://localhost:3000',
        'https://getyourchinesename.com',
        'https://www.getyourchinesename.com',
        'https://clerk.getyourchinesename.com',
      ].filter(Boolean),
    });

    return payload.sub || null;
  } catch (err) {
    console.error('Clerk token verification failed:', err);
    return null;
  }
}

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // SEO 关键路径豁免: sitemap.xml / robots.txt 必须直接返回 200,
  // 不能被 next-intl 重定向到 /[locale]/sitemap.xml 而导致 404。
  // 这两个文件由 Next.js 的 MetadataRoute 文件路由(src/app/sitemap.ts / robots.ts)
  // 在根级别生成,本身就无 locale 前缀。
  if (pathname === '/sitemap.xml' || pathname === '/robots.txt') {
    return NextResponse.next();
  }

  // 需要认证的 PayPal API 路由拦截
  if (pathname.startsWith('/api/paypal')) {
    const userId = await getVerifiedClerkUserId(request);
    if (!userId) {
      // 未登录或 token 验签失败时直接返回 401 错误，不进行重定向
      return new NextResponse(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 鉴权通过，把 userId 注入下游 API 路由请求头
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-clerk-user-id', userId);
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  // 豁免 API 路由，不让 next-intl 强加语言前缀而导致 404
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }


  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
