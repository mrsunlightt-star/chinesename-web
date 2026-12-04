import { NextResponse } from 'next/server';
import { verifySessionUserId } from '@/lib/clerk';
import { isValidPayPalOrderId } from '@/lib/paypal';
import { captureOrderAndGrant } from '@/lib/paypal-capture';
import { routing, type Locale } from '@/i18n/routing';

/**
 * 直跳式收银台的返回端点（PayPal → 浏览器顶层 302 回到这里）。
 *
 * 链路：
 *   前端 POST /api/paypal/checkout  → 拿到 approveUrl
 *   → location.href = approveUrl    → 用户在 paypal.com 审批付款
 *   → PayPal 302 到 /api/paypal/return?token=<orderId>&PayerID=...
 *   → 本端点 capture + 授权 → 302 到 /[locale]/pricing?paypal=success
 *
 * 为什么本端点不走 middleware 的 `x-clerk-user-id` 注入：
 * 这是一次**顶层导航**，用户看不到 JSON。鉴权失败时如果按 middleware
 * 的默认行为返回 `401 {"error":"Unauthorized"}`，访客会卡在一屏 JSON 上，
 * 完全不知道发生了什么，也回不到站内。所以 middleware 豁免了这个路径
 * （见 src/middleware.ts），由本端点自己验签，失败就 302 回定价页并带
 * 上可读的错误码。
 *
 * 会话为什么还在：这是同站导航（301/302 链），浏览器会带上 Clerk 的
 * `__session` cookie。若用户是在无痕窗口付款、或中间清过 cookie，
 * 这里会验签失败 —— 此时订单其实已经付了，权益由 webhook
 * (PAYMENT.CAPTURE.COMPLETED) 补偿发放，用户下次登录即生效。
 */

function safeLocale(raw: string | null): Locale {
  if (raw && routing.locales.includes(raw as Locale)) return raw as Locale;
  return routing.defaultLocale as Locale;
}

function pricingUrl(origin: string, locale: string, query: string): string {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
  return `${origin}${prefix}/pricing?${query}`;
}

function resolveOrigin(request: Request): string {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (host) {
    const proto = request.headers.get('x-forwarded-proto') || 'https';
    return `${proto}://${host}`;
  }
  return 'https://getyourchinesename.com';
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = resolveOrigin(request);
  const locale = safeLocale(url.searchParams.get('locale'));

  // PayPal 在 application_context 模式下回传 token；某些环境用 orderId 命名
  const orderId = url.searchParams.get('token') || url.searchParams.get('orderId') || '';

  if (!isValidPayPalOrderId(orderId)) {
    return NextResponse.redirect(pricingUrl(origin, locale, 'paypal=error&reason=invalid_order'), 303);
  }

  // 用户在 PayPal 页点了「取消」时 PayPal 会带 token 但 status 为空，
  // 这种情况下不该捕获（也捕获不了，订单状态仍是 CREATED）。
  const cancelled = url.searchParams.get('paypal') === 'cancelled';
  if (cancelled) {
    return NextResponse.redirect(pricingUrl(origin, locale, 'paypal=cancelled'), 303);
  }

  const userId = await verifySessionUserId(request);
  if (!userId) {
    return NextResponse.redirect(pricingUrl(origin, locale, 'paypal=signin'), 303);
  }

  try {
    const outcome = await captureOrderAndGrant(orderId, userId);

    if (!outcome.ok) {
      // 403 = 订单不属于当前会话用户。可能是付款时登录了 A 账号、回来时
      // 已经换成 B 账号（同一台机器很常见）。钱已经付了，权益由 webhook
      // 发给订单的 custom_id 持有者 —— 所以这里提示重新登录原账号。
      const reason =
        outcome.status === 403 ? 'wrong_account' : outcome.status === 400 ? 'not_approved' : 'failed';
      return NextResponse.redirect(pricingUrl(origin, locale, `paypal=error&reason=${reason}`), 303);
    }

    return NextResponse.redirect(pricingUrl(origin, locale, 'paypal=success'), 303);
  } catch (error) {
    console.error('Error in /api/paypal/return:', error);
    return NextResponse.redirect(pricingUrl(origin, locale, 'paypal=error&reason=failed'), 303);
  }
}
