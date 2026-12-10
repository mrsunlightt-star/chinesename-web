import { NextResponse } from 'next/server';
import { getPayPalConfig, getPayPalAccessToken } from '@/lib/paypal';
import { checkPayPalRateLimit } from '@/lib/rate-limit';
import { PRICING, isPremiumTier } from '@/lib/pricing';
import { routing, type Locale } from '@/i18n/routing';

/**
 * 无 SDK 的「直跳式收银台」——广告拦截器兜底路径。
 *
 * 为什么需要这个端点：
 *
 * 前端主路径是经典 JS SDK（`paypal.Buttons()`），它会在页面里注入 iframe
 * 并从 `www.paypal.com` 拉脚本。装了 uBlock Origin / AdGuard / Brave Shields
 * / 企业代理的访客，只要规则命中任何一个 `paypal.com` 子路径（EasyPrivacy
 * 就拦了 `/pixel?clientid=`、`/xoplatform/logger`、`/ptrk/` 等一批），
 * SDK 就初始化失败，整个按钮区变成一段死文案 —— 访客没有任何可付款入口。
 *
 * 这个端点做的事：服务端用商家凭证建单，把 `approve` 链接返回给前端，
 * 前端 `location.href` 直接跳过去。整条链路里浏览器只发一次同源
 * `POST /api/paypal/checkout`，然后是一次顶层导航到 `paypal.com` ——
 * **没有任何脚本、没有 iframe、没有 XHR 到 paypal.com**，
 * 拦截器拦不到（拦了就等于拦掉 PayPal  checkout 本身，那类规则不会存在于
 * 通用拦截列表里，因为会把 PayPal 支付彻底打死）。
 *
 * 和 create 端点的区别：
 * - create 端点返回 `{id}` 交给 SDK 在弹窗里走审批；
 * - 本端点返回 `{approveUrl}`，由浏览器顶层跳转完成审批，
 *   审批完 PayPal 会 302 回 `return_url`，由 /api/paypal/return 收尾。
 *
 * 金额永远只从 PRICING 取，客户端只传 tier。
 */
export async function POST(request: Request) {
  try {
    const userId = request.headers.get('x-clerk-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 与 create 共用同一配额（10 分钟 20 次），避免两条路径叠加绕过限流
    const allowed = await checkPayPalRateLimit(userId, 'create');
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    let payload: { tier?: unknown; locale?: unknown };
    try {
      payload = (await request.json()) as { tier?: unknown; locale?: unknown };
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    if (!isPremiumTier(payload.tier)) {
      return NextResponse.json({ error: 'Invalid tier selection' }, { status: 400 });
    }

    // 语言随 return_url 一起带出去，PayPal 回来后才能跳回对应语种的页面。
    // 只接受已知 locale（白名单），避免被当成开放重定向的跳板。
    const locale =
      typeof payload.locale === 'string' && routing.locales.includes(payload.locale as Locale)
        ? payload.locale
        : routing.defaultLocale;

    const { amount, currency, description } = PRICING[payload.tier];
    const { clientId, clientSecret, apiUrl } = getPayPalConfig();

    if (!clientId || !clientSecret) {
      console.error('PayPal Credentials missing in environment variables or invalid after sanitization');
      return NextResponse.json({ error: 'PayPal configuration error' }, { status: 500 });
    }

    const accessToken = await getPayPalAccessToken(clientId, clientSecret, apiUrl);

    // return_url / cancel_url 必须是绝对地址：PayPal 会在用户审批完
    // 把浏览器 302 过去，相对路径它会原样塞进 Location 头导致跳转失败。
    const origin = resolveOrigin(request);
    const returnUrl = `${origin}/api/paypal/return?locale=${encodeURIComponent(locale)}`;

    const orderResponse = await fetch(`${apiUrl}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        // 幂等键：同一用户 + 同一档位 + 同一语言 + 同一分钟内的重复请求
        // 复用同一张订单。不能带 Date.now()——那会让每次请求的键都不同，
        // 等于没有幂等（注释写了「连点两次不会建两张单」，实现却正好相反）。
        // locale 必须进键：return_url 随语言变化，同键不同 body 会被 PayPal
        // 判成 DUPLICATE_REQUEST_ID。
        'PayPal-Request-Id': `checkout-${userId}-${payload.tier}-${locale}-${Math.floor(Date.now() / 60_000)}`,
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: { currency_code: currency, value: amount },
            description,
            custom_id: userId,
          },
        ],
        application_context: {
          brand_name: 'ChineseName',
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
          return_url: returnUrl,
          cancel_url: `${origin}${localePath(locale)}/pricing?paypal=cancelled`,
        },
      }),
    });

    if (!orderResponse.ok) {
      const errBody = await orderResponse.text();
      console.error('PayPal order creation (redirect flow) failed:', errBody);
      return NextResponse.json(
        { error: 'Payment processing failed. Please try again.' },
        { status: 500 }
      );
    }

    const orderData = (await orderResponse.json()) as {
      id: string;
      links?: Array<{ rel: string; href: string; method?: string }>;
    };

    // Orders v2 在 application_context 模式下会把收银台地址放在
    // links 里 rel=approve / rel=payer-action 的那一项（不同环境命名不一致），
    // 拿不到就退回官方固定格式的 checkoutnow 地址。
    const approveHref =
      orderData.links?.find((l) => l.rel === 'approve' || l.rel === 'payer-action')?.href ||
      `https://www.paypal.com/checkoutnow?token=${encodeURIComponent(orderData.id)}`;

    return NextResponse.json({ id: orderData.id, approveUrl: approveHref });
  } catch (error) {
    console.error('Error in /api/paypal/checkout:', error);
    return NextResponse.json(
      { error: 'Payment processing failed. Please try again.' },
      { status: 500 }
    );
  }
}

/**
 * 推导当前站点 origin。
 *
 * 优先用请求自带的 Origin 头（同源 POST 一定有），其次 Host + 协议，
 * 最后落到生产域名。别用 `new URL(request.url)` 就完事：OpenNext 在
 * Cloudflare 上会把 request.url 写成 workers.dev 的内部地址，
 * PayPal 会 302 到那个域名，访客就被带离主站了。
 */
function localePath(locale: string): string {
  // 与 next-intl 的 localePrefix: 'as-needed' 对齐：默认语言不带前缀
  return locale === routing.defaultLocale ? '' : `/${locale}`;
}

function resolveOrigin(request: Request): string {
  const origin = request.headers.get('origin');
  if (origin && origin.startsWith('http')) return origin;

  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (host) {
    const proto = request.headers.get('x-forwarded-proto') || 'https';
    return `${proto}://${host}`;
  }

  return 'https://getyourchinesename.com';
}
