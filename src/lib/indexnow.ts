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

const INDEXNOW_KEY = 'a3f2b9c8d7e61047a1b2c3d4e5f67890';
const INDEXNOW_KEY_LOCATION = 'https://getyourchinesename.com/indexnow-key.txt';

// IndexNow 官方提交端点(支持多 URL 批量提交)
const INDEXNOW_ENDPOINTS = [
  'https://api.indexnow.org/IndexNow',
  'https://www.bing.com/indexnow',
];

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
  const baseUrl = 'https://getyourchinesename.com';
  // 与 routing.ts 保持一致,避免遗漏语言
  const locales = ['en', 'es', 'pt-BR', 'de', 'fr', 'ru', 'ko', 'ja', 'lo', 'th', 'ms'];
  return locales.map((l) => `${baseUrl}/${l}/result/${nameId}`);
}

/**
 * 主动提交 URL 到 IndexNow。
 *
 * @param nameIds 新生成的 name_id 列表
 * @returns 无返回值,失败静默处理(不影响主流程)
 */
export async function notifyIndexNow(nameIds: string[]): Promise<void> {
  if (nameIds.length === 0) return;

  // 本地开发不提交,避免污染 IndexNow 统计
  if (process.env.NODE_ENV !== 'production') {
    return;
  }

  // 收集所有 URL(每个 nameId × 11 语言)
  const urlList = nameIds.flatMap(buildNameUrls);

  const payload: IndexNowPayload = {
    host: 'getyourchinesename.com',
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList,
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
 * 导出 IndexNow 密钥(供 public/indexnow-key.txt 文件内容使用)。
 * 密钥文件内容必须与 payload.key 完全一致。
 */
export const INDEXNOW_KEY_VALUE = INDEXNOW_KEY;
