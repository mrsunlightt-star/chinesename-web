#!/usr/bin/env python3
"""
把浏览器用的书法字体（zhi-mang-xing.subset.woff2）按「字符来源」拆成两份 WOFF2。

## 为什么

原始子集是 623KB / 2038 字形，含大量姓氏异体字与青铜器铭文用字。
而 `layout.tsx` 在**每个页面**的 `<head>` 里 `preload` 了它 ——
首页其实只渲染「名字」两个字，却要下载 623KB，和 23 个 JS chunk、
9 个 CSS 抢同一条带宽，实测首次绘制被推到 3.1s。

两件事一起做：

1. **收窄到「页面真的会渲染的字」**：100 姓氏 + 400 名用字 + 539 可验证姓氏
   + 界面固定字（名字续清钱印熙），共 882 个，623KB → 274KB。
2. **按用途拆成两份，用 `unicode-range` 让浏览器只取需要的**：
   - `*.ui.woff2`    —— 界面固定文案那几个字（约 10 个，几 KB）
   - `*.names.woff2`  —— 名字可能出现的所有字（882 个）

   同名 `@font-face` 声明的两个 `unicode-range` 互不重叠，浏览器按页面上
   真正出现的字符决定下载哪一份。首页只有「名字」→ 只下几 KB 的 ui 分片；
   结果页渲染真名时才去取 names 分片。

## 输出（都在 public/fonts/）

| 文件 | 覆盖 | 用途 |
|---|---|---|
| zhi-mang-xing.ui.woff2 | 界面固定字 | 全部页面的首屏角标 |
| zhi-mang-xing.names.woff2 | 名字用字 | 结果页书法大字 |

用法：python3 scripts/build-browser-font.py
依赖：python3 -m pip install fonttools brotli
"""
from __future__ import annotations

import pathlib
import re
import sys

try:
    from fontTools import subset
    from fontTools.ttLib import TTFont
except ImportError:
    sys.exit("需要 fonttools：python3 -m pip install fonttools brotli")

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data"
FONTS = ROOT / "public" / "fonts"

# 母本放在 assets/ 而不是 public/：它是构建输入，不该被部署出去供人下载
SOURCE = ROOT / "assets" / "fonts-source" / "zhi-mang-xing.subset.woff2"

# 界面里写死的书法字：首页 hero「名字」、定价页徽记「清钱印熙」、结果页尾章「续」
UI_CHARS = "名字续清钱印熙"


def name_chars() -> set[str]:
    """名字可能出现的汉字。"""
    chars: set[str] = set()
    for src in ("surnames.ts", "given-names.ts"):
        text = (DATA / src).read_text(encoding="utf-8")
        chars |= set(re.findall(r'"character":\s*"([\u4e00-\u9fff])"', text))
    # 会员自定义姓氏白名单（539 个字）
    chars |= set(re.findall(r"[\u4e00-\u9fff]", (DATA / "chinese-surnames.ts").read_text(encoding="utf-8")))
    return chars


def build(out: pathlib.Path, unicodes: list[int], flavor: str | None = "woff2") -> None:
    opts = subset.Options()
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.recalc_bounds = True
    opts.drop_tables += ["DSIG"]
    opts.flavor = flavor

    # 先用一次性 TTF 解开 WOFF2 包装（fontTools 的 load_font 支持 woff2 直读，
    # 但 save_font 的 flavor 需要显式设置）
    loaded = subset.load_font(str(SOURCE), opts)
    sub = subset.Subsetter(options=opts)
    sub.populate(unicodes=[u for u in unicodes if u in loaded.getBestCmap()])
    sub.subset(loaded)
    subset.save_font(loaded, str(out), opts)

    print(f"{out.name:32s} {out.stat().st_size / 1024:7.1f} KB  {len(loaded.getBestCmap())} 个字符")


def main() -> None:
    if not SOURCE.exists():
        sys.exit(f"缺少源字体：{SOURCE}")

    source_cmap = set(TTFont(SOURCE).getBestCmap())

    ui = [ord(c) for c in UI_CHARS if ord(c) in source_cmap]
    names = sorted(
        ord(c) for c in (name_chars() | set(UI_CHARS)) if ord(c) in source_cmap
    )

    build(FONTS / "zhi-mang-xing.ui.woff2", ui)
    build(FONTS / "zhi-mang-xing.names.woff2", names)

    missing = sorted(c for c in name_chars() if ord(c) not in source_cmap)
    print(f"\n书法字体缺字（走系统楷体兜底）：{''.join(missing) or '无'}")
    print(
        f"\n注意：{SOURCE.name}（{SOURCE.stat().st_size // 1024}KB）不再被浏览器加载，\n"
        "但 scripts/build-og-fonts.py 仍以它为母本切 OG 图片字体，不要删。"
    )


if __name__ == "__main__":
    main()
