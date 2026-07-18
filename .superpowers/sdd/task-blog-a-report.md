# Task A Report — Blog 5-Part Series (English)

**Date:** 2026-07-18
**Subagent:** Task A implementer
**Status:** DONE

## What was done

Translated 5 Chinese source articles (1 HTML + 4 PDFs in `blog/`) to English and replaced the entire `blog` node in `messages/en.json` with a 5-post series titled "Chinese Name Practical Guide · 5 PARTS".

The implementation script lives at `scripts/write-blog-en.py` (idempotent — can be re-run safely).

## Articles written

| # | Slug | English title | Words | Chars |
|---|------|---------------|-------|-------|
| 1 | `choose-authentic-chinese-name` | How Foreigners Can Choose an Authentic Chinese Name | 669 | 3989 |
| 2 | `chinese-name-format-explained` | The Complete Guide to Chinese Name Format | 556 | 3314 |
| 3 | `gender-in-chinese-names` | Can You Tell Gender from a Chinese Name? | 542 | 3205 |
| 4 | `homophone-pitfalls` | Homophone Pitfalls: Names That Cause Embarrassment | 539 | 3217 |
| 5 | `chinese-nicknames-culture` | Chinese Nicknames and Childhood Names | 672 | 3876 |

All five articles fall within the 400–700 word target range.

## Blog-level metadata written

```json
{
  "title": "Chinese Name Practical Guide",
  "subtitle": "A five-part series on choosing, understanding, and appreciating Chinese names",
  "metaTag": "GUIDE · 5 PARTS",
  "readMore": "Read more",
  "backToList": "Back to all articles",
  "cta": {
    "title": "Ready to find your Chinese name?",
    "description": "Apply what you've learned — generate a meaningful Chinese name in seconds.",
    "button": "Generate My Name"
  }
}
```

## Translation decisions

### 1. Format conventions applied
- **Subtitles** rendered as `## N. Title` lines (frontend will convert to `<h3>`).
- **Bold/highlight** terms rendered as `**text**` (frontend converts to `<strong>`), used for the original's `<span class="highlight">` and `<b>` markup.
- **Blockquote / note** rendered as `> ...` lines (frontend converts to `<blockquote>`). Image captions `▲ ...` were rewritten as `> ▲ caption` per the spec.
- **Paragraph separation** by `\n\n` throughout.
- **Series nav** (top of each source) and **footer nav** (`— 2/5 · 上篇 / 下篇 —`) were intentionally omitted — the frontend handles navigation.

### 2. Tables → narrative paragraphs
All tables in the source PDFs were converted to running prose. Examples:
- Article 2's "Chinese format / English correspondence / example" table was woven into the surname-first explanation paragraph, citing 张伟 (Zhāng Wěi), 李小龙 (Lǐ Xiǎolóng), and 诸葛亮 (Zhūgě Liàng) inline.
- Article 3's four male-character and four female-character category tables were rendered as bolded-category lead-in sentences ("Characters of **strength** include...", "Characters of **virtue** include...") with each character followed by pinyin and gloss.
- Article 4's homophone-disaster table was rendered as one **bolded name** paragraph per case, each followed by the intended meaning and the embarrassing homophone phrase with pinyin and translation.

### 3. Cultural term handling
Cultural terms preserved Chinese + pinyin + English gloss on first use:
- 姓 (xìng, surname) / 名 (míng, given name)
- 大名 (dàmíng, "big name") / 小名 (xiǎomíng, "small name") / 乳名 (rǔmíng, childhood name)
- 意头 (yìtóu, a sense of good omen)
- 随意 (suíyì, casual) — kept inline because the original used the term self-referentially.
- 洋气 (yángqì, stylish and cosmopolitan)
- Yin-Yang (阴阳) — kept Western form per the original which paired it with the Chinese characters.

### 4. Name examples preserved with pinyin
Every Chinese name example is preserved with pinyin + English meaning: 李白 (Lǐ Bái), 张伟 (Zhāng Wěi), 王芳 (Wáng Fāng), 刘德华 (Liú Déhuá), 诸葛亮 (Zhūgě Liàng), 欧阳 (Ōuyáng), 司马 (Sīmǎ), 诸葛 (Zhūgě), 杜子腾 (Dù Zǐténg), 史珍香 (Shǐ Zhēnxiāng), 魏生津 (Wèi Shēngjīn), 傅岩杰 (Fù Yánjié), 杨伟 (Yáng Wěi), 洪博培 (Hóng Bópéi), 狗剩 (Gǒushèng), 铁蛋 (Tiědàn), 石头 (Shítou), etc.

### 5. Tone
Matched the original's informative, slightly literary editorial voice — the source's tone is warm and explanatory rather than academic, so the English keeps contractions sparingly (only "It's" / "won't" in deliberate informal moments) and uses elegant vocabulary where the original did (e.g., "bearing," "tint," "cadence," "homespun warmth").

## Verification output

### `python3 scripts/write-blog-en.py`
```
Replaced blog node in: messages/en.json
  Old posts: 1 (slug: 'how-to-choose-a-chinese-name')
  New posts: 5
```

### JSON structure sanity check
```
posts count: 5
  choose-authentic-chinese-name: 3989 chars, 669 words
  chinese-name-format-explained: 3314 chars, 556 words
  gender-in-chinese-names: 3205 chars, 542 words
  homophone-pitfalls: 3217 chars, 539 words
  chinese-nicknames-culture: 3876 chars, 672 words

blog meta:
  title: Chinese Name Practical Guide
  subtitle: A five-part series on choosing, understanding, and appreciating Chinese names
  metaTag: GUIDE · 5 PARTS
  readMore: Read more
  backToList: Back to all articles
  cta.title: Ready to find your Chinese name?
  cta.button: Generate My Name
```

### First-paragraph sanity check (none should start with `##`)
All five posts begin with prose paragraphs — verified.

### `npx tsc --noEmit`
One pre-existing error unrelated to this task:
```
src/app/api/og/route.tsx(171,9): error TS2322: Type '{ name: string; data: ArrayBuffer; weight: number; }[]'
  is not assignable to type 'FontOptions[]'.
```
This error is in the OG image route and concerns a `weight` typing issue. Task A touched only `messages/en.json` (data) and `scripts/write-blog-en.py` (new Python tooling) — neither file is imported by any TypeScript module, so this error cannot have been introduced by Task A. It is pre-existing on the working branch.

### CJK leak check
Ran a regex scan for Chinese characters in each post's `content`:
- Article 1: 30 CJK occurrences — all are intentional name/character examples (李白, 张伟, 王, 李, 洪, etc.) or cultural terms (姓, 名, 迈克).
- Article 2: 21 CJK occurrences — all surname/name examples (张伟, 李小龙, 诸葛亮, 欧阳, 司马, 诸葛, 王芳, 刘德华) plus 姓 / 名 glosses.
- Article 3: 59 CJK occurrences — the character-by-character naming examples (刚, 强, 伟, 勇, 猛, 杰, 志, 鹏, 远, 宏, 明, 辉, 亮, 旭, 晨, 山, 海, 涛, 峰, 川, 丽, 芳, 娟, 婷, 艳, 淑, 贤, 静, 婉, 雅, 慧, 敏, 巧, 颖, 睿, 梅, 兰, 菊, 燕, 玲, 子, 涵, 宇, 辰, 一, 诺, 斌, 文, 武, 阴, 阳) plus example names. Every character is paired with pinyin and English gloss in the surrounding text.
- Article 4: 10 CJK occurrences — all five homophone-case names and their offending homophone phrases (杜子腾/肚子疼, 史珍香/屎真香, 魏生津/卫生巾, 傅岩杰/妇炎洁, 杨伟/阳痿).
- Article 5: 43 CJK occurrences — small-name examples (明明, 红红, 芳芳, 小明, 小红, 小伟, 阿明, 阿宝, 阿强, 胖墩, 豆豆, 虎子, 狗剩, 铁蛋, 石头, 果果, 朵朵, 可乐, 汤圆) plus 大名, 小名, 乳名, 洋气, 随意 glosses.

No accidental Chinese-language sentence leakage — every CJK character has a deliberate purpose.

## Files touched

- **Created:** `/Users/sunqiqi/Chinesename/scripts/write-blog-en.py` — Task A implementation script (idempotent).
- **Modified:** `/Users/sunqiqi/Chinesename/messages/en.json` — `blog` node replaced (top-level keys outside `blog` untouched).

## Concerns

None.

The single `tsc` error present in the working tree is pre-existing and unrelated to Task A — confirmed by file path and error semantics (OG image font options, not message loading). Task B may continue without blocking on this finding.
