import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

/**
 * OpenNext 适配器配置。
 *
 * ── 为什么必须显式指定 incrementalCache ──────────────────────────────
 * 默认值是一个「什么也不做」的 dummy 缓存：构建期 Next 把 192 个预渲染页面
 * 写进 .open-next/cache/（240MB），但运行时 Worker 从 dummy 读不到任何东西，
 * 于是每个请求都退化成完整 SSR —— 首页要吐 220KB HTML、渲染 11 个语种的
 * Clerk 本地化包，CPU 直接撞穿 Workers 的 10ms 上限，边缘返回 `error code: 1102`。
 * 线上实测：3 天内 8273 次 success 的 CPU p50 已达 13.3ms（p99 942ms），
 * 另有 107 次 exceededResources。用户看到的就是「转 20 秒才打开」。
 *
 * 这里换成 R2 增量缓存：
 *   - 读取：请求命中 R2 里的预渲染产物，跳过 SSR 渲染 → CPU 降到个位数毫秒
 *   - 与 static-assets 方案的区别：那个是只读的（set/delete 直接报错），
 *     后续一旦要用 revalidate 就会瘸；R2 读写都通，且 240MB 不必挤进
 *     Worker 脚本的 gzip 上传额度（付费版 10MB / 免费版 3MB）。
 *
 * 配套要求（缺一不可）：
 *   1. wrangler.toml 里的 [[r2_buckets]] binding = "NEXT_INC_CACHE_R2_BUCKET"
 *   2. 部署时必须执行 `opennextjs-cloudflare deploy`（它会先 populateCache 把
 *      构建产物灌进 R2）。直接跑裸 `wrangler deploy` 会跳过这一步，线上读到的
 *      是一个空 bucket —— 那样改这个配置等于没改。
 *
 * tagCache / queue / cachePurge 保持默认：全站没有任何 revalidatePath /
 * revalidateTag / `export const revalidate`，没有 on-demand 失效需求。
 */
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
});
