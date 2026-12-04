import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { verifySessionUserId } from './lib/clerk';

const intlMiddleware = createMiddleware(routing);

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
    // Webhook 由 PayPal 服务器调用,没有 Clerk session;其安全性由
    // 端点内的 PayPal 官方签名校验(verify-webhook-signature)保障,
    // 不走 Clerk 鉴权(否则 PayPal 回调会被 401 拒绝)。
    if (pathname.startsWith('/api/paypal/webhook')) {
      return NextResponse.next();
    }

    // 直跳式收银台的返回端点由 PayPal 以**顶层导航**回跳至此。
    // 若在这里按默认逻辑返 401 JSON，访客会看到一屏 `{"error":"Unauthorized"}`，
    // 既看不懂也回不到站外。该端点自己用 verifySessionUserId 验签，
    // 失败时 302 回定价页并带可读的 `?paypal=signin` 提示。
    if (pathname.startsWith('/api/paypal/return')) {
      return NextResponse.next();
    }

    // 在 middleware 中用 @clerk/backend 的 verifyToken 真实验签(基于 jose),
    // 再把可信 userId 注入下游请求头(x-clerk-user-id)。
    // (@clerk/nextjs 的 auth() 在 Cloudflare Workers 下会因 fs 依赖崩溃)
    const userId = await verifySessionUserId(request);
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
  // 同时**清除**客户端可能伪造的 x-clerk-user-id：
  // 该头只允许由本中间件在 PayPal 分支写入，绝不能让外部请求带进下游路由。
  if (pathname.startsWith('/api/')) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.delete('x-clerk-user-id');
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }


  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
