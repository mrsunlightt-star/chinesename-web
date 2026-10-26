/**
 * 书法字体（Zhi Mang Xing）覆盖检测
 *
 * Zhi Mang Xing 只收录 GB2312（1980 年国标，6763 字）。历史上曾有 14 个常用
 * 名用字不在其中：妘姈姞婳婻嫚洺玙玥珮珺璟竑翀。
 *
 * 2026-10-24：其中 13 个字已通过「部件拼合」补入字体子集（左旁/右部取自
 * 字库原生行书部件，如 玥=王+月、妘=女+云），整名降级逻辑保留作兜底。
 * 仅「洺」无法拼合——行书三点水与独体"水"形态差异过大，且该字极生僻，
 * 维持整名宋体降级。
 */
export const CALLIGRAPHY_MISSING_CHARS: ReadonlySet<string> = new Set(['洺']);

/** 名字中是否含有书法字体无法覆盖的字（false = 应整名降级宋体） */
export function supportsCalligraphy(name: string): boolean {
  return ![...name].some((ch) => CALLIGRAPHY_MISSING_CHARS.has(ch));
}
