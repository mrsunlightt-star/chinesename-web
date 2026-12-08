/**
 * Cloudflare 绑定资源的统一访问入口。
 *
 * 在 OpenNext for Cloudflare 下，D1 / KV 等绑定不能通过 `process.env` 直接访问，
 * 必须使用 `getCloudflareContext().env`。该函数在本地 `next dev`（经
 * initOpenNextCloudflareForDev）和部署后的 Worker 运行时均可用。
 *
 * 同时保留对 `process.env` / `globalThis` 的兜底，便于在尚无 Cloudflare 上下文
 * 的边缘场景（如部分中间件路径）下优雅降级。
 */

import { getCloudflareContext } from '@opennextjs/cloudflare';

/**
 * D1 写操作的返回值。
 *
 * `meta.changes` 是「这条语句实际改了几行」，唯一能区分
 * `INSERT ... ON CONFLICT DO NOTHING` 是插入成功还是被主键挡下的信号。
 */
export interface D1RunResult {
  meta?: {
    changes?: number;
    last_row_id?: number;
    duration?: number;
  };
}

/** D1 prepared statement 的最小结构类型(链式调用返回自身) */
interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<D1RunResult>;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[] }>;
}

/** D1 数据库的最小结构类型（避免引入 @cloudflare/workers-types） */
interface D1Like {
  prepare(query: string): D1PreparedStatement;
  // batch 支持将多条 prepared statement 打包成一次网络调用
  batch(statements: D1PreparedStatement[]): Promise<unknown[]>;
}

/**
 * 获取 D1 数据库绑定（wrangler.toml 中 binding = "DB"）。
 * @returns D1 实例，若上下文不可用则返回 null。
 */
export async function getD1Database(): Promise<D1Like | null> {
  try {
    const ctx = getCloudflareContext();
    const db = (ctx.env as Record<string, unknown>).DB as D1Like | undefined;
    if (db && typeof db.prepare === 'function') return db;
  } catch {
    // 上下文不可用
  }
  // 兜底：某些路径下绑定可能挂在 process.env / globalThis
  const fallback =
    (process.env as Record<string, unknown>).DB ||
    (globalThis as Record<string, unknown>).DB;
  if (fallback && typeof (fallback as D1Like).prepare === 'function') {
    return fallback as D1Like;
  }
  return null;
}
