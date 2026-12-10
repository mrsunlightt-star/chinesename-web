/**
 * 套餐与定价的单一事实来源。
 *
 * 此前 $1.99 / $4.99 同时硬编码在
 *   - src/app/api/paypal/create/route.ts（下单金额）
 *   - src/lib/premium-grant.ts（校验捕获金额）
 *   - messages/*.json × 11 个语言（页面展示）
 * 改价必然漏改，最坏情况是"页面写 $1.99、PayPal 收 $4.99"。
 *
 * 现在所有金额/币种/时长只在这里定义一次：
 *   - 服务端下单与校验读 PRICING
 *   - 前端展示只需格式化 amount 字段（或从接口获取）
 *
 * 金额同时以「整数分」保存：浮点累加会出现分差，账务一律用 cents。
 */

export type PremiumTier = 'day_pass' | 'monthly_premium';

export interface TierPricing {
  /** 整数分金额，账务与校验的唯一依据 */
  amountCents: number;
  /** 小数金额字符串（PayPal API 要求的 "1.99" 形态） */
  amount: string;
  currency: 'USD';
  /** 有效期（秒） */
  durationSeconds: number;
  /** PayPal 订单描述 */
  description: string;
}

export const PRICING: Record<PremiumTier, TierPricing> = {
  day_pass: {
    amountCents: 199,
    amount: '1.99',
    currency: 'USD',
    durationSeconds: 24 * 60 * 60,
    description: 'ChineseName 24-Hour Day Pass',
  },
  monthly_premium: {
    amountCents: 499,
    amount: '4.99',
    currency: 'USD',
    durationSeconds: 30 * 24 * 60 * 60,
    description: 'ChineseName Monthly Premium Membership',
  },
};

export const PREMIUM_TIERS: PremiumTier[] = ['day_pass', 'monthly_premium'];

/**
 * 按 locale 格式化金额（$1.99 / 1,99 $ / US$1.99 …）。
 * 让本地化交给 Intl，而不是在 11 个语言文件里手写货币符号位置。
 */
export function formatUsd(cents: number, locale: string): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(cents / 100);
  } catch {
    return `$${(cents / 100).toFixed(2)}`;
  }
}

/** 判断任意输入是否为合法套餐标识 */
export function isPremiumTier(value: unknown): value is PremiumTier {
  return value === 'day_pass' || value === 'monthly_premium';
}

/**
 * 把 PayPal 返回的金额字符串转成整数分。
 *
 * 不能直接做字符串相等：PayPal 对同一个 USD 金额可能返回 "1.99" / "1.990"
 * 等不同写法，字符串比较会让「钱已扣、金额校验失败」变成永久 400。
 * 统一转成整数分后，与 PRICING[tier].amountCents 比较，才是账务语义。
 */
export function amountToCents(value: unknown): number | null {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const n = Number(String(value).trim());
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n * 100);
}

/**
 * 校验金额与币种，返回对应套餐；非法返回 null。
 * 只比对 PRICING 中的常量，不接受任何来自客户端的金额。
 */
export function tierForPayment(amountValue: string, currency: string): PremiumTier | null {
  if (currency !== 'USD') return null;
  const cents = amountToCents(amountValue);
  if (cents === null) return null;
  for (const tier of PREMIUM_TIERS) {
    if (PRICING[tier].amountCents === cents) return tier;
  }
  return null;
}

/**
 * 计算套餐对应的会员到期时间戳（秒）。
 * 续费叠加：若用户当前仍有剩余有效期（currentUntil 在未来），
 * 新到期时间 = 剩余到期时间 + 套餐时长，未到期续费不损失剩余天数。
 */
export function premiumUntilForTier(
  tier: PremiumTier,
  nowSec = Math.floor(Date.now() / 1000),
  currentUntil?: number
): number {
  const base =
    typeof currentUntil === 'number' && currentUntil > nowSec ? currentUntil : nowSec;
  return base + PRICING[tier].durationSeconds;
}
