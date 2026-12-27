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


  // ── 语言只由 URL 决定，再加一道硬保险 ──────────────────────────────
  // routing.ts 里已经关掉 localeDetection/localeCookie，理论上 `/` 恒为英语。
  // 但仍有两条残留路径可能把访客带到外语版本：
  //
  // 1. 访客浏览器里**在 localeCookie:false 之前**被写入的 NEXT_LOCALE=de。
  //    虽然现在没人读它，但只要将来有人（或某个依赖库）重新读回 cookie，
  //    旧 cookie 就会立刻复活。这里直接把该 cookie 从请求里删掉。
  // 2. 中间件产出的重定向（`/en` → `/`、`/en/about` → `/about`、`/DE` → `/de`）
  //    本身不带 Cache-Control，一旦被中间层（CDN / 企业代理 / 浏览器）按
  //    「可缓存重定向」处理，就会在别的语种请求上复用 —— 表现就是
  //    「打开首页却是德语」。重定向是纯函数，允许缓存是对的，但必须声明
  //    Vary: Accept-Language 才能安全共享；否则一律禁止缓存。
  // 旧 cookie 直接删掉：NextRequest.cookies 是 RequestCookies，delete 会
  // 同步改写底层 cookie 头，比手工切字符串更可靠（也保留其余 cookie）。
  if (request.cookies.has('NEXT_LOCALE')) {
    request.cookies.delete('NEXT_LOCALE');
  }

  const response = intlMiddleware(request);

  if (response.status >= 300 && response.status < 400) {
    response.headers.set('Cache-Control', 'no-store');
    response.headers.append('Vary', 'Accept-Language');
  }

  return response;
}

export const config = {
  matcher: [
    // 注意：静态资源豁免必须包含视频/音频等媒体扩展名。
    // 生成页白描命名礼的背景视频（/ritual/baimiao/*.mp4|webm）若落进 next-intl
    // 中间件，会被当成页面路由重写并 404；视频和图片一样必须直接走静态资源。
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|avif|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|mp4|webm|ogg|ogv|mov|mp3|wav|m4a|pdf)).*)",
    "/(api|trpc)(.*)",
  ],
};
