/**
 * hanzi-writer 笔顺数据加载器：按国内可达性排序的四源 CDN 容错。
 * 结果按字缓存，避免仪式逐字书写时重复请求。
 */
import type { CharacterJson } from 'hanzi-writer';

const CDN_BASES = [
  'https://gcore.jsdelivr.net/npm/hanzi-writer-data@2.0/',
  'https://fastly.jsdelivr.net/npm/hanzi-writer-data@2.0/',
  'https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/',
  'https://unpkg.com/hanzi-writer-data@2.0/',
];

const cache = new Map<string, Promise<CharacterJson>>();

export function loadCharData(char: string): Promise<CharacterJson> {
  const cached = cache.get(char);
  if (cached) return cached;

  const pending = (async () => {
    // AbortSignal.timeout 在 Safari < 16.4 不支持，做特性检测
    const signal =
      typeof AbortSignal.timeout === 'function'
        ? AbortSignal.timeout(8000)
        : undefined;
    for (const base of CDN_BASES) {
      try {
        const res = await fetch(`${base}${char}.json`, signal ? { signal } : {});
        if (res.ok) return (await res.json()) as CharacterJson;
      } catch {
        // 当前 CDN 失败，尝试下一个
      }
    }
    throw new Error(`No CDN available for char ${char}`);
  })();

  cache.set(char, pending);
  // 失败后清掉缓存，允许后续重试
  pending.catch(() => cache.delete(char));
  return pending;
}

/** 仪式开场并行预取名字的笔顺数据，避免运笔时逐字等 CDN */
export function prefetchCharData(name: string): void {
  for (const char of Array.from(name)) {
    loadCharData(char).catch(() => {});
  }
}
