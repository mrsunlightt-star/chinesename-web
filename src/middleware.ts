import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

// 从请求的 Cookie 或 Authorization Header 中安全解码 Clerk userId (sub)
function getClerkUserId(request: NextRequest): string | null {
  try {
    const authHeader = request.headers.get('Authorization');
    let token = '';
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else {
      token = request.cookies.get('__session')?.value || '';
    }

    if (!token) return null;

    const parts = token.split('.');
    if (parts.length !== 3) return null;

    // 解码 JWT Payload (第二部分)
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    const payload = JSON.parse(jsonPayload);
    
    // 校验 Token 是否过期
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      console.warn('Clerk session token is expired');
      return null;
    }

    return payload.sub || null;
  } catch (err) {
    console.error('Failed to parse Clerk token in middleware:', err);
    return null;
  }
}

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 需要认证的 PayPal API 路由拦截
  if (pathname.startsWith('/api/paypal')) {
    const userId = getClerkUserId(request);
    if (!userId) {
      // 未登录时直接返回 401 错误，不进行重定向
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
