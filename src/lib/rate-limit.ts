/**
 * 基于 Cloudflare D1 的服务端限流工具。
 *
 * Workers 运行时无持久内存,限流计数通过 D1 持久化:
 * - generation_limits 表: 生成接口(按日)与 PayPal 接口(10 分钟窗口)共用
 * - tts_limits 表: TTS 接口按 IP 每分钟限流
 *
 * 统一 fail-closed 策略:D1 不可用或检查异常时拒绝请求,防止无限访问。
 */
import { getD1Database } from '@/lib/cloudflare';

export interface RateLimitResult {
  allowed: boolean;
  count: number;
  limit: number;
}

/**
 * 从请求头中提取客户端 IP 标识(仅用于限流 key)。
 * Cloudflare 注入 CF-Connecting-IP,不可被客户端伪造;
 * 本地开发回退到 X-Forwarded-For / X-Real-IP。
 */
export function getClientIp(request: Request): string {
  const headers = request.headers;
  if (process.env.NODE_ENV === 'production') {
    return headers.get('CF-Connecting-IP') || 'unknown';
  }
  return (
    headers.get('CF-Connecting-IP') ||
    headers.get('X-Forwarded-For')?.split(',')[0].trim() ||
    headers.get('X-Real-IP') ||
    'unknown'
  );
}

/**
 * generation_limits 表通用计数限流。
 *
 * 先查后增:超限后不再自增,避免并发下计数漂移;
 * upsert + RETURNING 原子自增,窗口键由调用方决定(日期/时间片)。
 */
export async function checkGenerationRateLimit(
  key: string,
  windowKey: string,
  limit: number
): Promise<RateLimitResult> {
  const db = await getD1Database();
  // 数据库绑定缺失时 fail-closed:拒绝请求以防止无限访问
  if (!db) {
    console.error('Rate limit denied: D1 binding (DB) is missing');
    return { allowed: false, count: 0, limit };
  }

  try {
    const row = await db
      .prepare(`SELECT count FROM generation_limits WHERE ip = ? AND date_key = ?`)
      .bind(key, windowKey)
      .first<{ count: number }>();

    const currentCount = row?.count ?? 0;
    if (currentCount >= limit) {
      return { allowed: false, count: currentCount, limit };
    }

    const result = await db
      .prepare(
        `INSERT INTO generation_limits (ip, date_key, count)
         VALUES (?, ?, 1)
         ON CONFLICT(ip, date_key) DO UPDATE SET count = count + 1
         RETURNING count`
      )
      .bind(key, windowKey)
      .first<{ count: number }>();

    const count = result?.count ?? 1;
    return { allowed: count <= limit, count, limit };
  } catch (err) {
    console.error('Rate limit check failed:', err);
    return { allowed: false, count: 0, limit };
  }
}

/**
 * PayPal 接口限流(防止循环调用耗尽商家 API 配额)。
 * 10 分钟窗口内 create / capture 各最多 20 次,宽松限制以允许幂等重试。
 */
export async function checkPayPalRateLimit(
  userId: string,
  action: 'create' | 'capture'
): Promise<boolean> {
  const windowKey = Math.floor(Date.now() / (10 * 60 * 1000)).toString();
  const result = await checkGenerationRateLimit(
    `paypal:${action}:${userId}`,
    windowKey,
    20
  );
  return result.allowed;
}

/** TTS 限流: 每 IP 每分钟最多 20 次(防滥用与上游限流) */
export async function checkTtsRateLimit(ip: string): Promise<boolean> {
  const db = await getD1Database();
  if (!db) {
    console.error('TTS rate limit denied: D1 unavailable');
    return false;
  }

  // 分钟级时间键: YYYY-MM-DDTHH-MM (UTC),过期待 GC
  const minuteKey = new Date().toISOString().slice(0, 16);

  try {
    const result = await db
      .prepare(
        `INSERT INTO tts_limits (ip, minute_key, count)
         VALUES (?, ?, 1)
         ON CONFLICT(ip, minute_key) DO UPDATE SET count = count + 1
         RETURNING count`
      )
      .bind(ip, minuteKey)
      .first<{ count: number }>();

    return (result?.count ?? 21) <= 20;
  } catch (err) {
    console.error('TTS rate limit check failed:', err);
    return false;
  }
}
