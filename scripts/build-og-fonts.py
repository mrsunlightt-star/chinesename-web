#!/usr/bin/env python3
"""
生成 OG 图专用字体（TTF）。

## 为什么需要这一步

satori（next/og 的渲染内核）只解析 TrueType / OpenType / WOFF 三种签名，
遇到 WOFF2 会直接抛 `Unsupported OpenType signature wOF2`；而项目里浏览器用的
字体全是 WOFF2（体积小，正确）。直接喂给 satori 会让 /api/og 整个 500，
且异常发生在 ImageResponse 的延迟渲染阶段，路由里的 try/catch 抓不到。

另有两个只在 satori 上才出现的坑，一并在这里解决：

1. **可变字体必须先固化字重**。Noto Serif SC 的 OG 子集带 fvar/gvar，
   satori 解析 fvar 时崩（TypeError: reading '265'），表现为静默走 302 兜底。
2. **体积直接决定请求成败**。Cloudflare Workers 的 CPU/内存是硬限额，
   文字光栅化 + 字体解析都算在里面。浏览器用的书法子集有 2038 个字形
   （含大量姓氏异体字、青铜器铭文用字），整包喂给 satori 会偶发
   503 `error code: 1102`（资源超限）—— 本地 wrangler dev 没有这层限额，
   所以只在线上复现。这里只保留「名字真正可能出现的字」：
   100 姓氏 + 400 名用字 + 品牌字，共 497 个。

## 输出

| 文件 | 用途 | 覆盖 |
|---|---|---|
| og-cal-N.ttf | 名字（书法体），按字符分片 | 每片 64 个汉字 |
| og-fallback.ttf | 书法缺字时的逐字兜底（宋体） | 1 个汉字（洺） |
| og-latin.ttf | 品牌名 / 拼音 / 英文名 | ASCII + 拉丁扩展（含声调符号） |
| og-manifest.json | 码位 → 分片索引 | 493 条 |

**为什么要分片**：satori 会把每份字体解析成完整字形表，内存/CPU 开销与
字形数量成正比，而与文件体积关系不大。一次只加载「这个名字真正用到的字」
所在的分片（通常 1–2 片，各约 35KB），比整包 493 字形省一个数量级。
线上 503（error code 1102 资源超限）就是这么消掉的。

用法：
  python3 scripts/build-og-fonts.py
依赖：
  python3 -m pip install fonttools brotli
"""
from __future__ import annotations

import json
import pathlib
import re
import sys

try:
    from fontTools import subset
    from fontTools.ttLib import TTFont
    from fontTools.varLib import instancer
except ImportError:
    sys.exit("需要 fonttools：python3 -m pip install fonttools brotli")

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data"
FONTS = ROOT / "public" / "fonts"
# 书法体母本（623KB / 2038 字形）只用于切 OG 图片字体，浏览器不再加载它，
# 所以放在 assets/ 而不是 public/ —— 放 public 会被部署出去供人白下。
SOURCE_CAL = ROOT / "assets" / "fonts-source" / "zhi-mang-xing.subset.woff2"
SOURCE_FALLBACK = ROOT / "assets" / "fonts-source" / "noto-serif-sc-og.woff2"
SOURCE_LATIN = ROOT / "assets" / "fonts-source" / "inter-og.woff2"

# 品牌字：OG 图里写死的中文只有这一个
BRAND_CHARS = "名"

# 拉丁：ASCII + Latin-1 Supplement + 拼音声调区（ǎǐǒǔ 在 U+01CD–U+01FF）+ 常用标点
LATIN_RANGES = [
    (0x20, 0x7F),
    (0xA0, 0x180),
    (0x1CD, 0x200),
    (0x2000, 0x2070),
]


def name_chars() -> set[str]:
    """名字真正可能出现的汉字：姓氏 + 名用字 + 品牌字。"""
    chars: set[str] = set(BRAND_CHARS)
    for name in ("surnames.ts", "given-names.ts"):
        text = (DATA / name).read_text(encoding="utf-8")
        chars |= set(re.findall(r'"character":\s*"([\u4e00-\u9fff])"', text))
    return chars


def to_static_ttf(src: pathlib.Path, tmp: pathlib.Path) -> TTFont:
    """去 WOFF2 包装并固化可变字重，返回可继续子集化的 TTFont。"""
    font = TTFont(src)
    font.flavor = None
    if "fvar" in font:
        # 轴默认值可能是 200（Noto Serif SC），统一取 400 更接近正文观感
        axes = {a.axisTag: 400 for a in font["fvar"].axes}
        font = instancer.instantiateVariableFont(font, axes, inplace=False)
    font.save(tmp)
    return TTFont(tmp)


def build(src: pathlib.Path, out: pathlib.Path, unicodes: list[int]) -> None:
    if not src.exists():
        sys.exit(f"缺少源字体：{src}")

    tmp = out.with_suffix(".tmp.ttf")
    to_static_ttf(src, tmp)

    opts = subset.Options()
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.recalc_bounds = True
    opts.drop_tables += ["DSIG"]

    loaded = subset.load_font(str(tmp), opts)
    sub = subset.Subsetter(options=opts)
    # 只保留源字体真正拥有的字形，避免 fontTools 因缺字形报错
    sub.populate(unicodes=[u for u in unicodes if u in loaded.getBestCmap()])
    sub.subset(loaded)
    subset.save_font(loaded, str(out), opts)
    tmp.unlink(missing_ok=True)

    print(f"{out.name:22s} {out.stat().st_size / 1024:7.1f} KB  {len(loaded.getBestCmap())} 个字符")


CHUNK_SIZE = 64


def main() -> None:
    wanted = name_chars()
    cal_cmap = set(TTFont(SOURCE_CAL).getBestCmap())

    # 书法体覆盖的字 vs 需要宋体兜底的字（当前只有「洺」）
    calligraphy = sorted(ord(c) for c in wanted if ord(c) in cal_cmap)
    fallback = sorted(ord(c) for c in wanted if ord(c) not in cal_cmap)

    latin_cmap = set(TTFont(SOURCE_LATIN).getBestCmap())
    latin = [u for a, b in LATIN_RANGES for u in range(a, b) if u in latin_cmap]

    # 书法体按码位排序后切片，每片 CHUNK_SIZE 个字。
    # 名字里的字通常落在同一片或相邻片，正常情况只需加载 1–2 片。
    chunks = [calligraphy[i:i + CHUNK_SIZE] for i in range(0, len(calligraphy), CHUNK_SIZE)]
    manifest = []
    for index, chunk in enumerate(chunks):
        file_name = f"og-cal-{index}.ttf"
        build(SOURCE_CAL, FONTS / file_name, chunk)
        manifest.append({"file": file_name, "codepoints": chunk})

    (FONTS / "og-manifest.json").write_text(
        json.dumps({"chunkSize": CHUNK_SIZE, "chunks": manifest}, ensure_ascii=False),
        encoding="utf-8",
    )
    print(f"{'og-manifest.json':22s} {(FONTS / 'og-manifest.json').stat().st_size / 1024:7.1f} KB  {len(chunks)} 片")

    build(SOURCE_FALLBACK, FONTS / "og-fallback.ttf", fallback)
    build(SOURCE_LATIN, FONTS / "og-latin.ttf", latin)

    print(f"\n书法缺字（走宋体兜底）：{''.join(chr(u) for u in fallback) or '无'}")
    print(f"输出目录：{FONTS}")


if __name__ == "__main__":
    main()
