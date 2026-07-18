#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Task A: Translate 5 Chinese blog articles to English and replace the
`blog` node in `messages/en.json`.

Source: 1 HTML + 4 PDFs in `blog/` directory
        ("中文姓名实用指南 · 五篇系列" / "Chinese Name Practical Guide · 5-Part Series")

Slugs:
  1. choose-authentic-chinese-name  ← 外国人如何取一个地道的中文名
  2. chinese-name-format-explained  ← 中文姓名格式全解读
  3. gender-in-chinese-names        ← 从名字能看出性别吗
  4. homophone-pitfalls             ← 谐音避雷：那些让人尴尬的名字
  5. chinese-nicknames-culture      ← 中文小名与乳名文化

Content formatting (parsed by frontend detail page):
  - `## ` prefix → rendered as <h3>
  - `**text**`   → rendered as <strong>
  - `> ` prefix  → rendered as <blockquote>
  - blank line   → paragraph separator
"""

import json
from pathlib import Path

# ---------------------------------------------------------------------------
# Blog-level metadata (English)
# ---------------------------------------------------------------------------

BLOG_META = {
    "title": "Chinese Name Practical Guide",
    "subtitle": "A five-part series on choosing, understanding, and appreciating Chinese names",
    "metaTag": "GUIDE · 5 PARTS",
    "readMore": "Read more",
    "backToList": "Back to all articles",
    "cta": {
        "title": "Ready to find your Chinese name?",
        "description": "Apply what you've learned — generate a meaningful Chinese name in seconds.",
        "button": "Generate My Name",
    },
}

# ---------------------------------------------------------------------------
# Article 1 — choose-authentic-chinese-name
# Source: blog/外国人如何取一个地道的中文名 · 中文姓名实用指南.html
# ---------------------------------------------------------------------------

POST_1 = {
    "title": "How Foreigners Can Choose an Authentic Chinese Name",
    "excerpt": "A practical guide to choosing a Chinese name that feels natural — not just a phonetic translation.",
    "date": "2026-07-18",
    "readTime": "6 min read",
    "category": "Guide",
    "content": (
        "More and more foreigners who study Chinese, work in China, or interact regularly with Chinese "
        "people want a Chinese name of their own. A good Chinese name is more than a passport for "
        "cross-cultural exchange — it narrows the distance between you and the people you meet. Yet "
        "choosing an authentic Chinese name is far more involved than simply transliterating an English "
        "name into Chinese characters. This guide will walk you past the most common pitfalls, step by "
        "step.\n\n"
        "> ▲ Each brushstroke writes a Chinese name that is truly your own.\n\n"
        "## 1. First, Understand Chinese Name Structure\n\n"
        "A Chinese name is built from **a surname (姓, xìng) plus a given name (名, míng)**, with the "
        "surname placed first and the given name last — the opposite of English order. In the name "
        "李白 (Lǐ Bái), for instance, 李 (Lǐ) is the surname and 白 (Bái) is the given name. The "
        "overwhelming majority of Chinese names are **two or three characters long**: a single-character "
        "surname paired with either a one- or two-character given name.\n\n"
        "## 2. Three Ways to Choose a Surname\n\n"
        "Choosing a surname comes first. There are three common approaches:\n\n"
        "**Option one: adopt a common Chinese surname.** Many foreign friends simply borrow a major "
        "surname such as 李 (Lǐ), 王 (Wáng), or 张 (Zhāng) — they are easy to remember and free of "
        "ambiguity. The famous Canadian xiangsheng performer \"Dashan\" (大山, Dàshān) borrows a "
        "common surname in this way.\n\n"
        "**Option two: transliterate your own surname.** If your English surname sounds similar to a "
        "Chinese character, you can use that as your surname. \"Lee\" naturally maps to 李 (Lǐ); "
        "\"White\" can be translated by meaning to 白 (Bái).\n\n"
        "**Option three: use an established transliteration.** Some foreign surnames already have "
        "agreed-upon Chinese forms — \"Smith\" becomes 史密斯 (Shǐmìsī). Be aware, though, that such "
        "long surnames suit formal occasions better than everyday use.\n\n"
        "## 3. Four Principles for Choosing a Given Name\n\n"
        "The given name is the soul of a Chinese name. These four principles are worth following:\n\n"
        "**Principle one: avoid direct transliteration.** Rendering \"Michael\" as 迈克 (Màikè) is "
        "readable, but it lacks the cadence of a real Chinese name — anyone can tell at a glance that "
        "it belongs to a foreigner. An authentic Chinese name should pursue **meaning** rather than "
        "phonetic similarity.\n\n"
        "**Principle two: choose characters with auspicious meanings.** Chinese naming places great "
        "weight on \"意头\" (yìtóu, a sense of good omen). Common choices include 明 (míng, "
        "brightness), 安 (ān, peace), 宇 (yǔ, universe), and 慧 (huì, wisdom). Pick a character that "
        "resonates with your own character or aspiration, and your name gains warmth.\n\n"
        "**Principle three: match the gender register.** Chinese names carry a clear gender tint. "
        "Male names lean on yang characters such as 刚 (gāng, firm), 伟 (wěi, great), 强 (qiáng, "
        "strong), and 杰 (jié, outstanding); female names lean on yin characters such as 丽 (lì, "
        "beautiful), 芳 (fāng, fragrant), 婷 (tíng, graceful), and 敏 (mǐn, quick). Choosing a "
        "character of the wrong gender is an easy way to invite laughter.\n\n"
        "**Principle four: check for homophones.** This is the most easily overlooked yet most "
        "crucial step. Once a name is chosen, always have a native speaker check it for awkward "
        "homophones — otherwise a beautiful name can become a punchline.\n\n"
        "> **A model example**: Jon Huntsman, a former U.S. Ambassador to China, took the Chinese "
        "name 洪博培 (Hóng Bópéi). 博 (bó) carries the sense of \"learned,\" 培 (péi) implies "
        "\"cultivating virtue,\" and the surname 洪 (Hóng) preserves the sound of \"Huntsman.\" The "
        "result is a name that honors both sound and meaning — a small masterclass.\n\n"
        "## 4. Final Suggestions After Naming\n\n"
        "Once you have a Chinese name, ask Chinese friends to read it aloud, write it down, and "
        "tell you their first impression. A good Chinese name should feel **unremarkable to Chinese "
        "ears and a quiet delight to your own**. It need not be perfect, but it should be sincere — "
        "because your name is the first mark you leave upon a new culture."
    ),
}

# ---------------------------------------------------------------------------
# Article 2 — chinese-name-format-explained
# Source: blog/中文姓名格式全解读 · 中文姓名实用指南.pdf
# ---------------------------------------------------------------------------

POST_2 = {
    "title": "The Complete Guide to Chinese Name Format",
    "excerpt": "Why the surname comes first, how long names usually are, and the three mistakes overseas readers make most often.",
    "date": "2026-07-18",
    "readTime": "5 min read",
    "category": "Guide",
    "content": (
        "For many overseas readers, the most confusing thing about a Chinese name is simply: which "
        "part is the surname and which is the given name? In fact, the answer reveals a naming "
        "convention that is self-contained and tightly bound to Chinese cultural tradition. "
        "Understanding it is the first step to reading Chinese names.\n\n"
        "> ▲ A household register booklet carries the family story behind every name.\n\n"
        "## 1. The Core Rule: Surname First, Given Name Last\n\n"
        "The standard Chinese name format is **\"surname + given name\"** — the surname (姓, xìng) "
        "comes first, followed by the given name (名, míng). This is the exact opposite of the "
        "English \"given name first, surname last\" order. Take 张伟 (Zhāng Wěi): 张 (Zhāng) is the "
        "surname and 伟 (Wěi) is the given name. Longer examples follow the same rule — 李小龙 "
        "(Lǐ Xiǎolóng) has surname 李 (Lǐ) and given name 小龙 (Xiǎolóng), while a compound-surname "
        "name such as 诸葛亮 (Zhūgě Liàng) splits into the two-character surname 诸葛 (Zhūgě) and "
        "the given name 亮 (Liàng).\n\n"
        "## 2. Why Does the Surname Come First?\n\n"
        "Putting the surname first is no accident. In traditional Chinese culture, the family "
        "comes before the individual, and the surname stands for bloodline and clan — the visible "
        "mark of one's \"roots.\" Placing it ahead of the given name reflects an ethic of \"family "
        "first, individual second.\" This stands in deliberate contrast to Western cultures, which "
        "tend to foreground individual independence.\n\n"
        "## 3. Length: Usually Two to Three Characters\n\n"
        "Chinese names most often run to two or three characters. A two-character name is a "
        "single-character surname plus a single-character given name (王芳, Wáng Fāng); a "
        "three-character name is a single-character surname plus a two-character given name "
        "(刘德华, Liú Déhuá). Compound surnames such as 欧阳 (Ōuyáng), 司马 (Sīmǎ), and "
        "诸葛 (Zhūgě) add one or two given-name characters to form names of three or four "
        "characters. Names longer than four characters are extremely rare in Chinese.\n\n"
        "> **Background note**: In official documents such as passports and visas, the pinyin "
        "form of a Chinese name follows international convention — the surname is written in "
        "all caps, and the given name is capitalized and written as one word — so 李小龙 becomes "
        "\"LI Xiaolong.\" This helps foreign systems tell where the surname ends and the given "
        "name begins.\n\n"
        "## 4. Three Common Mistakes Overseas Readers Make\n\n"
        "**Mistake one: treating the surname as the given name.** Unfamiliar with Chinese order, "
        "overseas readers often mistake the 王 in 王伟 (Wáng Wěi) for the given name. Remember: "
        "in a Chinese name, the first character is almost always the surname.\n\n"
        "**Mistake two: arbitrarily splitting two-character given names.** A two-character given "
        "name is one whole and should not be broken apart. 小明 should be written as \"Xiaoming,\" "
        "not \"Xiao Ming\" — no space in the middle — and in formal documents it must be written "
        "as a single word.\n\n"
        "**Mistake three: confusing compound surnames with double surnames.** A compound surname "
        "such as 欧阳 (Ōuyáng) is an inherited whole that cannot be split, while a \"double "
        "surname\" is a modern combination of both parents' surnames. The two are different in "
        "nature.\n\n"
        "> **Tip**: When you are unsure which part of a Chinese name is the surname, the safest "
        "move is simply to ask — Chinese people are very used to explaining this and are happy "
        "to help."
    ),
}

# ---------------------------------------------------------------------------
# Article 3 — gender-in-chinese-names
# Source: blog/从名字能看出性别吗 · 中文姓名实用指南.pdf
# ---------------------------------------------------------------------------

POST_3 = {
    "title": "Can You Tell Gender from a Chinese Name?",
    "excerpt": "In Chinese, names often carry a clear gender tint. Here's how to read it — and where the rules break down.",
    "date": "2026-07-18",
    "readTime": "5 min read",
    "category": "Guide",
    "content": (
        "In many languages the link between a name and a gender is faint. In Chinese, however, a "
        "name often wears its gender on its sleeve. From a single Chinese name, you can usually "
        "make a fair guess whether the bearer is male or female. How did this \"gender code\" "
        "take shape, and what exceptions should you watch for?\n\n"
        "> ▲ A name often carries traces of gender.\n\n"
        "## 1. Male Names: Strength and Aspiration\n\n"
        "Chinese male names favor characters that convey strength, ambition, and bearing. "
        "Characters of **strength** include 刚 (gāng, firm), 强 (qiáng, powerful), 伟 (wěi, "
        "great), 勇 (yǒng, brave), and 猛 (měng, fierce). Characters of **aspiration** include "
        "杰 (jié, outstanding), 志 (zhì, will), 鹏 (péng, the great roc), 远 (yuǎn, far), and "
        "宏 (hóng, grand). Characters of **light** include 明 (míng, bright), 辉 (huī, radiance), "
        "亮 (liàng, shining), 旭 (xù, dawn), and 晨 (chén, morning). Characters of **mountain "
        "and water** include 山 (shān, mountain), 海 (hǎi, sea), 涛 (tāo, wave), 峰 (fēng, peak), "
        "and 川 (chuān, river) — all suggesting steadiness and weight. See a name like 志刚 "
        "(Zhìgāng), 伟鹏 (Wěipéng), or 海涛 (Hǎitāo) and the bearer is, nine times out of ten, "
        "male.\n\n"
        "## 2. Female Names: Grace and Elegance\n\n"
        "Female names lean toward characters of beauty, virtue, and natural imagery. Characters "
        "of **appearance** include 丽 (lì, beautiful), 芳 (fāng, fragrant), 娟 (juān, graceful), "
        "婷 (tíng, slender), and 艳 (yàn, vivid). Characters of **virtue** include 淑 (shū, "
        "gentle), 贤 (xián, worthy), 静 (jìng, quiet), 婉 (wǎn, tender), and 雅 (yǎ, refined). "
        "Characters of **intelligence** include 慧 (huì, wise), 敏 (mǐn, quick), 巧 (qiǎo, "
        "clever), 颖 (yǐng, bright), and 睿 (ruì, insightful). Characters of **flower and bird** "
        "include 梅 (méi, plum), 兰 (lán, orchid), 菊 (jú, chrysanthemum), 燕 (yàn, swallow), "
        "and 玲 (líng, tinkling jade). A name such as 淑芳 (Shūfāng), 丽娟 (Lìjuān), or "
        "雅婷 (Yǎtíng) is almost certainly female.\n\n"
        "## 3. Gender-Neutral Names: A Growing Trend\n\n"
        "It is worth noting that gender-neutral names have grown more common in recent years. "
        "Many parents no longer insist on a strong gender tint and instead choose neutral "
        "characters such as 子 (zǐ, child), 涵 (hán, encompassing), 宇 (yǔ, universe), 辰 "
        "(chén, celestial), 一 (yī, one), or 诺 (nuò, promise). 子涵 (Zǐhán), for instance, "
        "could be either a boy or a girl. This trend is especially visible in the names of "
        "children born after 2000 and 2010.\n\n"
        "> **Cultural background**: In the Chinese tradition, male characters tilt toward "
        "\"yang\" and female characters toward \"yin,\" in keeping with the Yin-Yang (阴阳) "
        "philosophy at the heart of Chinese thought. The rise of neutral names reflects a "
        "broader shift in modern attitudes toward gender.\n\n"
        "## 4. When You Can't Tell\n\n"
        "For all the clear patterns, there are plenty of times you will guess wrong. The "
        "character 斌 (bīn), for example, is built from 文 (wén, letters) and 武 (wǔ, martial) "
        "and looks unmistakably masculine, yet it is used for both men and women. 兰 (lán, "
        "orchid) looks feminine, but men named 兰 are not unheard of. Reading gender from a "
        "name is therefore a matter of **probability, not law** — most of the time it works, "
        "but there will always be exceptions. The only truly reliable method, in the end, is "
        "to ask the person directly."
    ),
}

# ---------------------------------------------------------------------------
# Article 4 — homophone-pitfalls
# Source: blog/谐音避雷：那些让人尴尬的名字 · 中文姓名实用指南.pdf
# ---------------------------------------------------------------------------

POST_4 = {
    "title": "Homophone Pitfalls: Names That Cause Embarrassment",
    "excerpt": "Chinese has an unusually high number of homophones. A name that looks elegant on paper can sound mortifying when spoken aloud.",
    "date": "2026-07-18",
    "readTime": "5 min read",
    "category": "Guide",
    "content": (
        "Chinese is a language unusually rich in homophones — a single syllable may correspond "
        "to dozens, even hundreds, of distinct characters. When naming in Chinese, then, you "
        "cannot look only at the literal meaning; you must also stay alert to homophones. Slip "
        "up, and a name that reads elegantly on the page can leave everyone within earshot "
        "trying not to laugh. For overseas readers, understanding \"homophone avoidance\" is "
        "one of the most practical — and most entertaining — lessons in Chinese naming culture.\n\n"
        "> ▲ One unexpected homophone is enough to make handing over a business card awkward.\n\n"
        "## 1. Why Are Homophones So Important?\n\n"
        "When Chinese speakers hear a name, the first thing that registers is the sound, not "
        "the written form. If the name's pronunciation matches, or comes close to, an "
        "indelicate word, then no matter how elegant the characters look on paper, the name "
        "will be teased. This trap — \"beautiful on the page, mortifying on the tongue\" — "
        "catches even native Chinese parents from time to time.\n\n"
        "## 2. Classic Homophone Disasters\n\n"
        "Below are a few real-world homophone disasters (with identifying details removed):\n\n"
        "**杜子腾 (Dù Zǐténg)** was meant to wish a child a vigorous, thriving growth. Read "
        "aloud, though, it sounds exactly like 肚子疼 (dǔzi téng) — \"stomach ache.\"\n\n"
        "**史珍香 (Shǐ Zhēnxiāng)** was meant to suggest something precious and fragrant. "
        "Read aloud, it sounds like 屎真香 (shǐ zhēn xiāng) — \"excrement smells good.\"\n\n"
        "**魏生津 (Wèi Shēngjīn)** was meant to convey abundant vitality. Read aloud, it "
        "sounds like 卫生巾 (wèishēngjīn) — \"sanitary napkin.\"\n\n"
        "**傅岩杰 (Fù Yánjié)** was meant to say \"outstanding as a rock.\" Read aloud, it "
        "sounds like 妇炎洁 (fùyánjié), a well-known feminine hygiene product.\n\n"
        "**杨伟 (Yáng Wěi)** was meant to convey masculine greatness. Read aloud, it sounds "
        "like 阳痿 (yángwěi) — \"impotence.\"\n\n"
        "Each of these names looks perfectly proper on paper. The moment it is spoken aloud, "
        "though, the laughter becomes hard to suppress. The flaw is not in the characters — it "
        "is in the sound.\n\n"
        "## 3. A Homophone Self-Check Checklist\n\n"
        "To avoid embarrassment, run a name through the following steps after choosing it:\n\n"
        "**Step one: read it aloud three times.** Say the surname and given name together at a "
        "normal pace, three times, and listen for any echo of an indelicate word.\n\n"
        "**Step two: try it in a dialect.** Chinese has many regional dialects, and some "
        "homophones appear only in a particular dialect. If the name will be used nationwide, "
        "read it once in Standard Mandarin and once in each major dialect.\n\n"
        "**Step three: ask native speakers.** Non-native name-choosers in particular should "
        "have at least two or three native Chinese speakers \"pick holes\" in the name. They "
        "will often spot homophone problems you would never notice on your own.\n\n"
        "**Step four: check internet memes.** New memes appear online at dizzying speed, and "
        "certain character combinations may already be bound to a popular joke. A quick "
        "search before you commit can spare you a freshly minted pitfall.\n\n"
        "> In a word: half of a Chinese name's quality lies in its characters, and half in "
        "its sound. The characters are for the eyes; the sound is for the ears. Only when both "
        "pass can a name truly stand the test of being used."
    ),
}

# ---------------------------------------------------------------------------
# Article 5 — chinese-nicknames-culture
# Source: blog/中文小名与乳名文化 · 中文姓名实用指南.pdf
# ---------------------------------------------------------------------------

POST_5 = {
    "title": "Chinese Nicknames and Childhood Names",
    "excerpt": "Almost every Chinese person has a small name (小名) used only by family. Understanding this tradition opens a window onto Chinese daily life.",
    "date": "2026-07-18",
    "readTime": "5 min read",
    "category": "Guide",
    "content": (
        "In China, almost everyone has at some point been called by a 小名 (xiǎomíng, \"small "
        "name\") — also known as a 乳名 (rǔmíng, childhood name) or nickname. It does not appear "
        "on an ID card and is never used in formal settings, yet it is the name most often "
        "spoken throughout childhood. For overseas readers, understanding the culture of the "
        "small name opens a window onto the warmth of everyday Chinese life.\n\n"
        "> ▲ A childhood name carries the deepest affection of one's elders.\n\n"
        "## 1. Two Name Systems: Big Name and Small Name\n\n"
        "A Chinese person's \"big name\" (大名, dàmíng) is the formal name used in official, "
        "academic, and professional settings. The \"small name\" (小名, xiǎomíng) is the "
        "affectionate form used among family and close friends, usually only within a small "
        "circle. A person may be known as 张伟 (Zhāng Wěi) everywhere outside the home, while "
        "his parents still call him 伟伟 (Wěiwei) or 小伟 (Xiǎowěi). This dual track — big "
        "name and small name — is a telling snapshot of Chinese family culture.\n\n"
        "## 2. Common Patterns for Forming Small Names\n\n"
        "Small names may look随意 (casual) but actually follow clear patterns:\n\n"
        "**Pattern one: reduplication.** Take one character from the big name and repeat it: "
        "明 (míng) → 明明 (Míngming), 红 (hóng) → 红红 (Hónghóng), 芳 (fāng) → 芳芳 "
        "(Fāngfāng). Reduplication carries a tone of natural fondness and is the most "
        "common form of small name.\n\n"
        "**Pattern two: prefix 小 (xiǎo, \"little\").** Place 小 before a character of the "
        "big name: 明 (míng) → 小明 (Xiǎomíng), 红 (hóng) → 小红 (Xiǎohóng), 伟 (wěi) → "
        "小伟 (Xiǎowěi). The 小 conveys both intimacy and tenderness.\n\n"
        "**Pattern three: prefix 阿 (ā).** In the south, especially in Guangdong and Fujian, "
        "it is customary to prefix 阿: 明 (míng) → 阿明 (Āmíng), 宝 (bǎo) → 阿宝 (Ābǎo), "
        "强 (qiáng) → 阿强 (Āqiáng). The character 阿 carries a plain, homespun warmth.\n\n"
        "**Pattern four: an unrelated nickname.** Some small names have nothing to do with "
        "the big name and are based on a child's appearance, temperament, or some amusing "
        "incident — 胖墩 (Pàngdūn, \"chubby\"), 豆豆 (Dòudou, \"bean\"), 虎子 (Hǔzi, "
        "\"little tiger\"). These are often the small names most rich in everyday flavor.\n\n"
        "## 3. The Cultural Meaning of Childhood Names\n\n"
        "In traditional China, the childhood name also carries a special cultural layer. It "
        "was once believed that giving a child a \"low\" or \"humble\" name made them easier "
        "to raise, so rough-sounding names such as 狗剩 (Gǒushèng, \"dog's leftover\"), 铁蛋 "
        "(Tiědàn, \"iron egg\"), and 石头 (Shítou, \"stone\") were once popular. The folk "
        "belief behind this is plain — the more unremarkable the name, the better it could "
        "ward off evil spirits and let the child grow up safely. The belief has faded today, "
        "but the saying \"a humble name is easy to raise\" still lingers among the older "
        "generation.\n\n"
        "> **Cross-cultural note**: Unlike the Western habit of shortening a name — "
        "Michael to Mike, Jennifer to Jenny — a Chinese small name is often a wholly "
        "different form of address, and the emotion it carries is much denser. It is not an "
        "abbreviation of the name; it is a marker of relationship. The people who can call "
        "you by your small name are, almost without exception, your closest kin.\n\n"
        "## 4. Modern Changes in Small Names\n\n"
        "As times change, small names have quietly shifted too. Young parents today give "
        "their children small names that feel increasingly \"洋气\" (yángqì, stylish and "
        "cosmopolitan): 果果 (Guǒguo, \"fruit\"), 朵朵 (Duǒduo, \"bouquet\"), 可乐 (Kělè, "
        "\"cola\"), 汤圆 (Tāngyuán, \"glutinous rice ball\") — full of everyday playfulness "
        "and imagination. Some families even give their children English small names and "
        "mix Chinese and English in daily life. Yet for all the change in form, the warmth a "
        "small name carries — the feeling of being cherished by one's family — has not "
        "changed at all.\n\n"
        "So, when a Chinese person is willing to tell you their small name, it often means "
        "one thing: they have begun to treat you as someone they can be close to."
    ),
}

# ---------------------------------------------------------------------------
# Assemble the new blog node
# ---------------------------------------------------------------------------

NEW_BLOG_NODE = {
    **BLOG_META,
    "posts": {
        "choose-authentic-chinese-name": POST_1,
        "chinese-name-format-explained": POST_2,
        "gender-in-chinese-names": POST_3,
        "homophone-pitfalls": POST_4,
        "chinese-nicknames-culture": POST_5,
    },
}

ALL_POSTS = [
    ("choose-authentic-chinese-name", POST_1),
    ("chinese-name-format-explained", POST_2),
    ("gender-in-chinese-names", POST_3),
    ("homophone-pitfalls", POST_4),
    ("chinese-nicknames-culture", POST_5),
]


def main():
    en_path = Path("messages/en.json")
    with open(en_path, "r", encoding="utf-8") as fp:
        messages = json.load(fp)

    old_posts = messages.get("blog", {}).get("posts", {})
    old_slug = next(iter(old_posts), None)
    old_count = len(old_posts)

    # Replace the entire blog node, preserving all other top-level keys.
    messages["blog"] = NEW_BLOG_NODE

    with open(en_path, "w", encoding="utf-8") as fp:
        json.dump(messages, fp, ensure_ascii=False, indent=2)
        fp.write("\n")

    print("=" * 60)
    print("Task A: write-blog-en.py")
    print("=" * 60)
    print(f"Replaced blog node in: {en_path}")
    print(f"  Old posts: {old_count} (slug: {old_slug!r})")
    print(f"  New posts: {len(NEW_BLOG_NODE['posts'])}")
    print()
    print("Per-post summary:")
    for slug, post in ALL_POSTS:
        word_count = len(post["content"].split())
        char_count = len(post["content"])
        print(f"  - {slug}")
        print(f"      title  : {post['title']}")
        print(f"      words  : {word_count}")
        print(f"      chars  : {char_count}")
        print(f"      first  : {post['content'][:80]!r}")
    print()
    print("Done.")


if __name__ == "__main__":
    main()
