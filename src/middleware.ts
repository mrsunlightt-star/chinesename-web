import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextResponse } from 'next/server';

const intlMiddleware = createMiddleware(routing);

// 公开路由：所有前端页面均对外开放，无需登录即可浏览
const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/:locale",
  "/:locale/sign-in(.*)",
  "/:locale/sign-up(.*)",
  "/:locale/generate(.*)",
  "/:locale/about(.*)",
  "/:locale/pricing(.*)",
  "/:locale/privacy(.*)",
  "/:locale/terms(.*)",
  "/:locale/result(.*)",
  "/api/generate(.*)",
  "/api/og(.*)",
  "/api/wallpaper(.*)",
  "/robots.txt",
  "/sitemap.xml",
]);

// 需要认证的路由：仅 PayPal 支付等敏感接口
const isProtectedRoute = createRouteMatcher([
  "/api/paypal(.*)",
]);

export default clerkMiddleware(async (auth, request) => {
  const { pathname } = request.nextUrl;

  // 仅对需要认证的路由执行保护
  if (isProtectedRoute(request)) {
    const session = await auth();
    if (!session.userId) {
      // 针对 API 路由，未授权时直接返回 401 JSON，防止 307 重定向到 HTML 登录页
      if (pathname.startsWith('/api/')) {
        return new NextResponse(
          JSON.stringify({ error: 'Unauthorized' }),
          { status: 401, headers: { 'Content-Type': 'application/json' } }
        );
      }
      // 非 API 页面路由允许重定向到登录页
      await auth.protect();
    }

    // 鉴权通过后，将 userId 注入到请求 headers 中传递给 API 路由
    // 这样 API 路由不需要调用 auth()（该函数在 Cloudflare Edge Runtime 中会崩溃）
    if (pathname.startsWith('/api/') && session.userId) {
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-clerk-user-id', session.userId);
      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    }
  }
  
  // 豁免 API 路由，不让 next-intl 强加语言前缀而导致 404
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  return intlMiddleware(request);
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/:path*",
  ],
};
