/**
 * 书法字体（Zhi Mang Xing）覆盖检测
 *
 * 网页只加载 `zhi-mang-xing.ui.woff2` + `zhi-mang-xing.names.woff2`
 * 两个按当前数据裁出来的子集；一旦名字里出现子集外的字，浏览器会只
 * 为这一个字回退到系统楷体，造成同一名字里混用两套字体。
 *
 * 覆盖表由 scripts/build-browser-font.py 从实际输出的字体 cmap 生成，
 * 不只手写维护——数据或字体重建后这里会自动保持准确。
 * 检测到任一字不在覆盖表内时，调用方应让「整名」统一走宋体兜底。
 */
import { CALLIGRAPHY_COVERAGE } from './calligraphy-coverage';

const COVERED_CHARS: ReadonlySet<string> = new Set(Array.from(CALLIGRAPHY_COVERAGE));

/** 名字中是否含有书法字体无法覆盖的字（false = 应整名降级宋体） */
export function supportsCalligraphy(name: string): boolean {
  return [...name].every((ch) => COVERED_CHARS.has(ch));
}
