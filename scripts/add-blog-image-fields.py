# -*- coding: utf-8 -*-
"""
给 11 种语言的 5 篇 blog 文章添加 image 和 imageAlt 字段(暂为空)。

图片路径约定: /images/blog/{slug}.webp
明天用户补充图片后,只需把图片放到 public/images/blog/ 目录,
然后把对应 slug 的 image 字段值改为 "/images/blog/{slug}.webp"。

imageAlt 字段: 每种语言本地化图片说明文字(如"手握毛笔书写汉字"),
也暂为空字符串,明天用户确认图片后再补充。

注意: image 是图片路径(各语言相同),imageAlt 是描述文字(各语言不同)。
"""
import json
from pathlib import Path

# 5 篇文章的 slug(与 messages 中的 key 一致)
SLUGS = [
    "choose-authentic-chinese-name",
    "chinese-name-format-explained",
    "gender-in-chinese-names",
    "homophone-pitfalls",
    "chinese-nicknames-culture",
]

# 图片路径占位(暂为空字符串,明天用户补充图片后填入实际路径)
# 如需启用某篇配图,把对应值改为 "/images/blog/{slug}.webp"
IMAGE_PATHS = {
    "choose-authentic-chinese-name": "",  # 明天填: /images/blog/choose-authentic-chinese-name.webp
    "chinese-name-format-explained": "",
    "gender-in-chinese-names": "",
    "homophone-pitfalls": "",
    "chinese-nicknames-culture": "",
}

LOCALES = ["en", "es", "pt-BR", "de", "fr", "ru", "ko", "ja", "lo", "th", "ms"]


def main():
    msgs_dir = Path("messages")
    for locale in LOCALES:
        path = msgs_dir / f"{locale}.json"
        with open(path, "r", encoding="utf-8") as fp:
            messages = json.load(fp)

        posts = messages.get("blog", {}).get("posts", {})
        if not posts:
            print(f"✗ {locale}: 缺少 blog.posts 节点")
            continue

        updated = 0
        for slug in SLUGS:
            if slug not in posts:
                print(f"✗ {locale}: 缺少文章 {slug}")
                continue
            # image 路径(各语言相同),imageAlt 描述(各语言不同,暂空)
            posts[slug]["image"] = IMAGE_PATHS[slug]
            posts[slug]["imageAlt"] = ""
            updated += 1

        messages["blog"]["posts"] = posts

        with open(path, "w", encoding="utf-8") as fp:
            json.dump(messages, fp, ensure_ascii=False, indent=2)
            fp.write("\n")

        print(f"✓ {locale}: {updated} 篇文章添加 image/imageAlt 字段(暂为空)")


if __name__ == "__main__":
    main()
