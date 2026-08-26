/**
 * IndexNow 协议实现:主动通知搜索引擎新内容已被创建/更新。
 *
 * - 支持 Bing / Yandex(IndexNow 协议官方成员)
 * - Google 目前不完全支持 IndexNow,但提交无害,且未来若支持即自动生效
 * - 通过在 public/ 放置 <KEY>.txt 密钥文件验证站点所有权
 * - 失败静默处理,不影响主流程
 *
 * 密钥文件: public/indexnow-key.txt
 * 密钥内容: 必须与文件名一致,且为 8-128 位十六进制
 */

import { getEnv } from '@/lib/env';

/**
 * IndexNow 密钥:协议要求密钥必须通过 public/indexnow-key.txt 公开可访问
 * (用于向搜索引擎证明站点所有权),因此本值并非机密;
 * 支持通过 INDEXNOW_KEY 环境变量覆盖,便于密钥轮换而无需改代码。
 * 兜底值为当前线上 public/indexnow-key.txt 的内容,保持行为不变。
 */
const INDEXNOW_KEY = getEnv('INDEXNOW_KEY') || 'a3f2b9c8d7e61047a1b2c3d4e5f67890';
const INDEXNOW_KEY_LOCATION = 'https://getyourchinesename.com/indexnow-key.txt';

// IndexNow 官方提交端点(支持多 URL 批量提交)
const INDEXNOW_ENDPOINTS = [
  'https://api.indexnow.org/IndexNow',
  'https://www.bing.com/indexnow',
];

// 与 src/i18n/routing.ts 保持一致,避免遗漏语言
const LOCALES = ['en', 'es', 'pt-BR', 'de', 'fr', 'ru', 'ko', 'ja', 'lo', 'th', 'ms'];
const BASE_URL = 'https://getyourchinesename.com';

interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

/**
 * 构造某个 nameId 对应的全部语言 URL 列表。
 * 一次提交所有语言版本,让 Bing 同时索引 11 个语言版本。
 */
function buildNameUrls(nameId: string): string[] {
  return LOCALES.map((l) => l === 'en' ? `${BASE_URL}/result/${nameId}` : `${BASE_URL}/${l}/result/${nameId}`);
}

/**
 * 构造 blog 文章 slug 对应的全部语言 URL 列表。
 * 用于 blog 内容更新后主动通知搜索引擎重新抓取。
 */
export function buildBlogUrls(slugs: string[]): string[] {
  return slugs.flatMap((slug) =>
    LOCALES.map((l) => l === 'en' ? `${BASE_URL}/blog/${slug}` : `${BASE_URL}/${l}/blog/${slug}`)
  );
}


/**
 * 通用 IndexNow URL 提交函数。
 * 直接传入完整 URL 列表,提交到所有端点。
 *
 * @param urls 完整 URL 列表(必须包含 https://getyourchinesename.com 前缀)
 * @param skipEnvCheck 是否跳过生产环境检查(一次性脚本场景用)
 * @returns 无返回值,失败静默处理(不影响主流程)
 */
export async function notifyIndexNowUrls(
  urls: string[],
  skipEnvCheck = false
): Promise<void> {
  if (urls.length === 0) return;

  // 本地开发不提交,避免污染 IndexNow 统计(除非显式跳过)
  if (!skipEnvCheck && process.env.NODE_ENV !== 'production') {
    return;
  }

  const payload: IndexNowPayload = {
    host: 'getyourchinesename.com',
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: urls,
  };

  // 并行提交到所有端点,任何一个失败不影响其他
  await Promise.allSettled(
    INDEXNOW_ENDPOINTS.map(async (endpoint) => {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify(payload),
        });
        // 200 = 已接受, 202 = 待处理, 422 = 密钥/格式错误
        if (!res.ok && res.status !== 202) {
          console.warn(`IndexNow ${endpoint} returned ${res.status}`);
        }
      } catch (err) {
        console.warn(`IndexNow ${endpoint} failed:`, err);
      }
    })
  );
}

/**
 * 主动提交新生成名字的 URL 到 IndexNow。
 *
 * @param nameIds 新生成的 name_id 列表
 * @returns 无返回值,失败静默处理(不影响主流程)
 */
export async function notifyIndexNow(nameIds: string[]): Promise<void> {
  if (nameIds.length === 0) return;
  const urlList = nameIds.flatMap(buildNameUrls);
  await notifyIndexNowUrls(urlList);
}

/**
 * 导出 IndexNow 密钥(供 public/indexnow-key.txt 文件内容使用)。
 * 密钥文件内容必须与 payload.key 完全一致。
 */
export const INDEXNOW_KEY_VALUE = INDEXNOW_KEY;
