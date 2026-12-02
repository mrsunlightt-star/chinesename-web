#!/usr/bin/env python3
"""
生成 OG 图专用字体（TTF）。

为什么需要这一步：
  satori（next/og 的渲染内核）只解析 TrueType / OpenType / WOFF 三种签名，
  遇到 WOFF2 会直接抛 `Unsupported OpenType signature wOF2`。项目里浏览器用的
  字体全是 WOFF2（体积小，正确），直接喂给 satori 会让 /api/og 整个 500 ——
  且异常发生在 ImageResponse 的异步渲染阶段，路由里的 try/catch 抓不到。

所以浏览器继续用 WOFF2，OG 单独准备一份 TTF 子集。子集只保留名字可能用到的
汉字（100 姓氏 + 400 名用字 + 544 可验证姓氏 + 固定文案字），因此体积远小于全量。

用法：
  python3 scripts/build-og-fonts.py
需要：pip install fonttools brotli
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
OUT = ROOT / "public" / "fonts"

# 来源：浏览器侧同名 WOFF2（只做格式转换 + 收窄子集，字形本身不变）
SOURCES = {
    "zhi-mang-xing.subset.woff2": "og-calligraphy.ttf",
    "noto-serif-sc-og.woff2": "og-serif.ttf",
    "inter-og.woff2": "og-latin.ttf",
    # 品牌角标「名」单独做一份微子集（几 KB）：名字走宋体兜底时，
    # 不能让品牌字跟着变宋体，也不该为这一个字再拉 531KB 的书法全子集
    "zhi-mang-xing.subset.woff2#brand": "og-brand.ttf",
}

# OG 图里写死的中文文案（品牌字「名」等）
FIXED_CHARS = set("名字中国姓名")


def collect_chars() -> set[str]:
    """收集 OG 需要覆盖的汉字。"""
    chars: set[str] = set()
    for name in ("surnames.ts", "given-names.ts", "chinese-surnames.ts"):
        text = (DATA / name).read_text(encoding="utf-8")
        chars |= set(re.findall(r"[\u3400-\u4dbf\u4e00-\u9fff]", text))
    return chars | FIXED_CHARS


def build(src: pathlib.Path, out: pathlib.Path, unicodes: list[int]) -> None:
    font = TTFont(src)
    font.flavor = None  # 去掉 WOFF2 包装 → TTF

    # 可变字体必须先固化成静态字重：
    # satori 的 fvar 解析器在解析可变字体时会崩（TypeError: reading '265'），
    # 表现为 /api/og 直接 302 兜底 —— 比 WOFF2 那次更隐蔽，因为不报格式错。
    # Noto Serif SC 的 OG 子集就是可变字体（wght 200–900，默认 200）。
    if "fvar" in font:
        from fontTools.varLib import instancer

        font = instancer.instantiateVariableFont(font, {"wght": 400}, inplace=False)

    tmp = out.with_suffix(".tmp.ttf")
    font.save(tmp)

    opts = subset.Options()
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.recalc_bounds = True
    opts.drop_tables += ["DSIG"]

    loaded = subset.load_font(str(tmp), opts)
    sub = subset.Subsetter(options=opts)
    sub.populate(unicodes=unicodes)
    sub.subset(loaded)
    subset.save_font(loaded, str(out), opts)
    tmp.unlink(missing_ok=True)


def main() -> None:
    chars = collect_chars()
    # 拉丁字体不需要汉字，只需要 ASCII + 拉丁扩展（拼音声调符号在 U+01CD–U+01FF）
    latin = list(range(0x20, 0x7F)) + list(range(0xA0, 0x250)) + list(range(0x2000, 0x2070))
    han = [ord(c) for c in sorted(chars)]

    for src_name, out_name in SOURCES.items():
        src = OUT / src_name.split("#")[0]
        if not src.exists():
            sys.exit(f"缺少源字体：{src}")
        if out_name == "og-brand.ttf":
            unicodes = [ord(c) for c in "名字"]
        elif out_name == "og-latin.ttf":
            unicodes = latin
        else:
            unicodes = han
        out = OUT / out_name
        # 只保留源字体真正拥有的字形，避免 fontTools 因缺字形报错
        available = set(TTFont(src).getBestCmap())
        unicodes = [u for u in unicodes if u in available]
        build(src, out, unicodes)
        print(f"{out_name:24s} {out.stat().st_size / 1024:8.1f} KB  ({len(unicodes)} 个字符)")

    print(f"OG 字体已生成到 {OUT}")


if __name__ == "__main__":
    main()
