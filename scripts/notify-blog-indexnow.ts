/**
 * 一次性脚本:推送所有 blog 文章 URL 到 IndexNow。
 *
 * 用法:
 *   npx tsx scripts/notify-blog-indexnow.ts
 *
 * 何时运行:
 *   - 首次部署 blog 后运行一次
 *   - 每次更新 blog 内容(加配图、改文案)后运行一次
 *   - 不要频繁运行(IndexNow 有速率限制,每周 1-2 次足够)
 *
 * 推送的 URL:
 *   5 篇文章 × 11 种语言 = 55 个 URL
 *   Bing/Yandex 收到后会安排抓取并索引
 */

import { buildBlogUrls, notifyIndexNowUrls } from '../src/lib/indexnow';

const BLOG_SLUGS = [
  'choose-authentic-chinese-name',
  'chinese-name-format-explained',
  'gender-in-chinese-names',
  'homophone-pitfalls',
  'chinese-nicknames-culture',
];

async function main() {
  const urls = buildBlogUrls(BLOG_SLUGS);
  console.log(`准备推送 ${urls.length} 个 blog URL 到 IndexNow...`);
  console.log('示例 URL:');
  urls.slice(0, 3).forEach((u) => console.log(`  ${u}`));
  console.log(`  ... 共 ${urls.length} 个`);

  // skipEnvCheck=true: 让本地也能手动运行推送
  await notifyIndexNowUrls(urls, true);

  console.log('\n推送完成。');
  console.log('Bing/Yandex 会在几小时到几天内抓取这些 URL。');
  console.log('可在 Bing Webmaster Tools 查看索引状态:');
  console.log('  https://www.bing.com/webmasters');
}

main().catch((err) => {
  console.error('推送失败:', err);
  process.exit(1);
});
