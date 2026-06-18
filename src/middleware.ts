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
  // 仅对需要认证的路由执行保护
  if (isProtectedRoute(request)) {
    await auth.protect();
  }
  
  // 豁免 API 路由，不让 next-intl 强加语言前缀而导致 404
  const { pathname } = request.nextUrl;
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
