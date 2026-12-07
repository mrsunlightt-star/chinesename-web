/**
 * 基于 Cloudflare D1 的服务端限流工具。
 *
 * Workers 运行时无持久内存,限流计数通过 D1 持久化:
 * - generation_limits 表: 生成接口(按日)与支付/收藏接口(窗口桶)共用
 * - tts_limits 表: TTS 接口按 IP 按小时限流(带概率清理)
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
 *
 * 生产环境取不到 CF-Connecting-IP 时返回**空串**,而不是 `'unknown'`:
 * 那会把所有异常请求塞进同一个计数桶,一个客户端打满后其他所有人都被拒;
 * 反过来看也很糟——桶本身被当成「同一个 IP」,限流形同虚设。
 * 调用方必须把空串当拒绝处理(见 `isValidIpKey`),与本文件的 fail-closed 一致。
 */
export function getClientIp(request: Request): string {
  const headers = request.headers;
  if (process.env.NODE_ENV === 'production') {
    const ip = headers.get('CF-Connecting-IP');
    if (!ip) {
      console.error('Missing CF-Connecting-IP header in production; denying request');
      return '';
    }
    return ip;
  }
  // 开发环境没有 Cloudflare 头，全部退化成同一个 key 也无所谓（只有自己一个人用），
  // 但不能返回空串，否则本地 next dev 一点「生成」就被限流拦下。
  return (
    headers.get('CF-Connecting-IP') ||
    headers.get('X-Forwarded-For')?.split(',')[0].trim() ||
    headers.get('X-Real-IP') ||
    'local-dev'
  );
}

/** IP 标识是否可用作限流 key（空串 = 取不到真实来源，拒绝） */
export function isValidIpKey(ip: string): boolean {
  return ip.length > 0;
}

/** 清理概率与保留天数（与 TTS 表同一套策略：Workers 无定时任务，只能概率清理） */
const GENERATION_CLEANUP_PROBABILITY = 0.01;
const GENERATION_RETENTION_DAYS = 2;

/**
 * generation_limits 表通用计数限流。
 *
 * 单条 `INSERT ... ON CONFLICT DO UPDATE ... RETURNING` 完成「判断 + 自增」，
 * 不再先 SELECT 再写：并发请求同时读到 count=0 会双双放行（旧实现的竞态）。
 *
 * 代价是超限后计数仍会继续增长（同一行、整数），换取判定原子性，值得。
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
      .prepare(
        `INSERT INTO generation_limits (ip, date_key, count)
         VALUES (?, ?, 1)
         ON CONFLICT(ip, date_key) DO UPDATE SET count = count + 1
         RETURNING count`
      )
      .bind(key, windowKey)
      .first<{ count: number }>();

    // 低概率清理过期窗口行。
    //
    // 这张表同时承载两种**格式不同**的 date_key：
    //   - 日期维度的 `YYYY-MM-DD`（生成 / 收藏）
    //   - 10 分钟桶的十进制时间戳串（PayPal，checkPayPalRateLimit）
    //
    // 所以不能只写 `date_key < ?` 比较字符串：'29698210' 与 '2026-12-05'
    // 首字符都是 '2'，第二位 '9' > '0'——数字串按字典序**永远大于**日期串，
    // 一条都删不掉（旧注释把方向写反了，结果就是 `paypal:*` 每分钟为用户
    // 新增一行、永不回收）。必须按格式分开判：
    //   GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' → 按日期比较
    //   纯数字（NOT GLOB '*[^0-9]*'）                      → 按整数比较
    if (Math.random() < GENERATION_CLEANUP_PROBABILITY) {
      const dateCutoff = new Date(
        Date.now() - GENERATION_RETENTION_DAYS * 24 * 60 * 60 * 1000
      )
        .toISOString()
        .slice(0, 10);
      const windowCutoff = Math.floor(
        (Date.now() - GENERATION_RETENTION_DAYS * 24 * 60 * 60 * 1000) / (10 * 60 * 1000)
      );
      try {
        await db
          .prepare(
            `DELETE FROM generation_limits
              WHERE (date_key GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
                     AND date_key < ?)
                 OR (date_key NOT GLOB '*[^0-9]*'
                     AND CAST(date_key AS INTEGER) < ?)`
          )
          .bind(dateCutoff, windowCutoff)
          .run();
      } catch (cleanupErr) {
        console.warn('generation_limits cleanup failed (non-fatal):', cleanupErr);
      }
    }

    // RETURNING 缺失时按「已超限」处理，保持 fail-closed
    const count = row?.count ?? limit + 1;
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

/** TTS 限流窗口：每 IP 每小时 120 次（约 2 次/分钟，覆盖正常朗读需求） */
const TTS_HOURLY_LIMIT = 120;
/** 清理概率：约每 50 次请求触发一次，避免每次都做 DELETE */
const TTS_CLEANUP_PROBABILITY = 0.02;
/** 历史数据保留天数 */
const TTS_RETENTION_DAYS = 2;

/** 把时间戳格式化为小时桶键 YYYY-MM-DDTHH (UTC)，可直接按字符串比较排序 */
function toHourKey(date: Date): string {
  return date.toISOString().slice(0, 13);
}

/**
 * TTS 限流: 每 IP 每小时最多 120 次。
 *
 * 窗口粒度从「分钟」改为「小时」: 旧的分钟桶会让单 IP 每天产生 1440 行，
 * 一个爬虫即可把 tts_limits 撑到千万行。小时桶把行数压缩 60 倍，
 * 并附带概率性清理（Workers 无定时任务的轻量替代）。
 */
export async function checkTtsRateLimit(ip: string): Promise<boolean> {
  const db = await getD1Database();
  if (!db) {
    console.error('TTS rate limit denied: D1 unavailable');
    return false;
  }

  const windowKey = toHourKey(new Date());

  try {
    const result = await db
      .prepare(
        `INSERT INTO tts_limits (ip, minute_key, count)
         VALUES (?, ?, 1)
         ON CONFLICT(ip, minute_key) DO UPDATE SET count = count + 1
         RETURNING count`
      )
      .bind(ip, windowKey)
      .first<{ count: number }>();

    // 低概率清理过期窗口（不 await 会丢；这里 await 但只在 2% 请求上发生）
    if (Math.random() < TTS_CLEANUP_PROBABILITY) {
      const cutoff = toHourKey(
        new Date(Date.now() - TTS_RETENTION_DAYS * 24 * 60 * 60 * 1000)
      );
      try {
        await db
          .prepare(`DELETE FROM tts_limits WHERE minute_key < ?`)
          .bind(cutoff)
          .run();
      } catch (cleanupErr) {
        console.warn('TTS limit cleanup failed (non-fatal):', cleanupErr);
      }
    }

    return (result?.count ?? TTS_HOURLY_LIMIT + 1) <= TTS_HOURLY_LIMIT;
  } catch (err) {
    console.error('TTS rate limit check failed:', err);
    return false;
  }
}
