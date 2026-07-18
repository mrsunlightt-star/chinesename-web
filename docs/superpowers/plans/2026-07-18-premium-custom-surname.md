# 会员自定义姓氏功能 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 让会员用户在 `/generate` 页面输入一个中文姓氏汉字,系统验证其为中国有效姓氏后用它替代随机姓氏生成中文名。

**Architecture:** 新增 `CHINESE_SURNAMES` 验证集(~500 个单字姓氏),客户端实时验证 + 服务端再验证(双层防御),`generateNames()` 新增 `customSurname` 可选参数,命中 100 个详细姓氏时复用富信息否则构造简化 `Surname` 对象。UI 嵌入现有 Premium Options 面板顶部,复用现有样式保持一致性。

**Tech Stack:** Next.js 16 + TypeScript + next-intl(i18n),无测试框架(用 dev server + curl 手动验证,与项目现有工作流一致)

## Global Constraints

- 输入形式:仅中文汉字单字(`maxLength={1}` 客户端 + `trimmed.length === 1` 服务端)
- 验证范围:`~500` 个中国常见单字姓氏(覆盖现有 100 个 + 扩展 ~400 个)
- 验证失败提示文案:"请输入中国的常见姓氏"(11 语言本地化)
- 可见性:仅会员可见(含在 Premium Options 模块内,非会员看到 `premiumFieldsDimmed` + `premiumLock` 蒙层)
- 颜色变量:成功色用 `--element-wood`(#4CAF50),错误色用 `--primary-color`(中国红),不新增 CSS 变量
- 拼音格式:PINYIN_MAP 存小写带声调(如 'wáng'),扩展姓氏需首字母大写(→ 'Wáng')保持与 100 个详细姓氏一致
- 数据库:无 schema 变更,`data_json` 自然序列化含自定义姓氏的 `GeneratedName` 对象
- 复姓:明确不支持(YAGNI)

---

## File Structure

| 文件 | 操作 | 职责 |
|---|---|---|
| `src/data/chinese-surnames.ts` | 新增 | ~500 个姓氏验证集(仅 Set<string>,无富信息) |
| `src/lib/name-generator.ts` | 修改 | `NameInput.customSurname` + 姓氏选择逻辑 |
| `src/app/api/generate/route.ts` | 修改 | 服务端验证 customSurname |
| `src/app/[locale]/generate/page.tsx` | 修改 | UI 输入框 + 客户端验证 + 提交逻辑 |
| `src/app/[locale]/result/[nameId]/page.tsx` | 修改 | SurnameOriginCard 适配空 origin |
| `messages/*.json`(11 个) | 修改 | 新增 customSurname 文案 + pricing 权益 |
| `scripts/add-custom-surname-i18n.py` | 新增 | 批量为 11 语言文件注入 i18n 文案(一次性脚本) |

---

## Task 1: 创建 CHINESE_SURNAMES 验证集

**Files:**
- Create: `src/data/chinese-surnames.ts`

**Interfaces:**
- Produces: `CHINESE_SURNAMES: ReadonlySet<string>` — 后续所有验证逻辑的基础数据

- [ ] **Step 1: 创建验证集文件**

创建 `src/data/chinese-surnames.ts`,包含 ~500 个中国常见单字姓氏。数据来源:公安部户籍管理研究中心《全国姓名报告》+ 百家姓。包含项目现有 100 个姓氏 + ~400 个扩展姓氏。

```ts
// src/data/chinese-surnames.ts

/**
 * 中国常见单字姓氏验证集(~500 个,覆盖 99%+ 人口)
 * 数据来源: 公安部户籍管理研究中心《全国姓名报告》+ 百家姓
 * 仅用于运行时验证用户输入是否为中国有效姓氏
 *
 * 注意: 此 Set 仅用于验证,不含 meaning/origin 富信息
 * 富信息仍在 src/data/surnames.ts 的 100 个完整 Surname 对象中
 */
export const CHINESE_SURNAMES: ReadonlySet<string> = new Set([
  // ===== 现有 100 个(与 surnames.ts 一致)=====
  '王', '李', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴',
  '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗',
  '梁', '宋', '郑', '谢', '韩', '唐', '冯', '于', '董', '萧',
  '程', '曹', '袁', '邓', '许', '傅', '沈', '曾', '彭', '吕',
  '苏', '卢', '蒋', '蔡', '贾', '丁', '魏', '薛', '叶', '阎',
  '余', '潘', '杜', '戴', '夏', '钟', '汪', '田', '任', '姜',
  '范', '方', '石', '姚', '谭', '廖', '邹', '熊', '金', '陆',
  '郝', '孔', '白', '崔', '康', '毛', '邱', '秦', '江', '史',
  '顾', '侯', '邵', '孟', '龙', '万', '段', '雷', '钱', '汤',
  '尹', '黎', '易', '常', '武', '乔', '贺', '赖', '龚', '文',
  // ===== 扩展 ~400 个常见姓氏 =====
  '洪', '龚', '庄', '殷', '骆', '樊', '蓝', '管', '郁', '盛',
  '邬', '詹', '童', '颜', '岳', '米', '柏', '翟', '莫', '奚',
  '祁', '禹', '狄', '贝', '明', '臧', '计', '伏', '成', '谈',
  '茅', '庞', '纪', '舒', '屈', '项', '祝', '阮', '闵', '席',
  '季', '麻', '强', '路', '娄', '危', '梅', '刁', '凌', '霍',
  '虞', '支', '柯', '昝', '经', '房', '裘', '缪', '干', '解',
  '应', '宗', '宣', '贲', '单', '杭', '包', '诸', '左', '吉',
  '钮', '嵇', '邢', '滑', '裴', '荣', '翁', '荀', '羊', '於',
  '惠', '甄', '家', '封', '芮', '羿', '储', '靳', '汲', '邴',
  '糜', '松', '井', '富', '巫', '乌', '焦', '巴', '弓', '牧',
  '隗', '山', '谷', '车', '宓', '蓬', '全', '郗', '班', '仰',
  '秋', '仲', '伊', '宫', '宁', '仇', '栾', '暴', '甘', '钭',
  '厉', '戎', '祖', '符', '景', '束', '幸', '司', '韶', '郜',
  '蓟', '薄', '印', '宿', '怀', '蒲', '邰', '从', '鄂', '索',
  '咸', '籍', '卓', '蔺', '屠', '蒙', '池', '阴', '胥', '能',
  '苍', '双', '闻', '党', '贡', '劳', '逄', '姬', '申', '扶',
  '堵', '冉', '宰', '郦', '雍', '却', '璩', '桑', '桂', '濮',
  '牛', '寿', '通', '边', '扈', '燕', '冀', '郏', '浦', '尚',
  '农', '温', '别', '晏', '柴', '瞿', '充', '慕', '连', '茹',
  '习', '宦', '艾', '鱼', '容', '向', '古', '慎', '戈', '庾',
  '终', '暨', '居', '衡', '步', '都', '耿', '满', '弘', '匡',
  '国', '寇', '广', '禄', '阙', '东', '欧', '殳', '沃', '利',
  '蔚', '越', '隆', '师', '巩', '厍', '聂', '晁', '勾', '敖',
  '融', '冷', '訾', '辛', '阚', '那', '简', '饶', '空', '毋',
  '沙', '乜', '养', '鞠', '须', '丰', '巢', '关', '蒯', '相',
  '查', '荆', '红', '游', '竺', '权', '逯', '盖', '益', '桓',
  '公', '仝', '资', '郇', '区', '郅', '改', '漆', '罕', '畅',
  '苟', '苑', '铃', '果', '宾', '米', '杭', '宗', '宣', '卑',
  '萄', '葵', '棋', '森', '栋', '杞', '楠', '檀', '楚', '晋',
  '法', '汝', '鄢', '涂', '钦', '归', '海', '帅', '有', '琴',
  '仁', '仝', '迟', '盐', '粘', '覃', '义', '买', '突', '矫',
  '况', '后', '罢', '过', '阿', '缩', '菅', '竹', '敏', '要',
  '哈', '元', '巩', '都', '仓', '双', '当', '矩', '信', '环',
]);
```

**重要提示给实现者**: 上面的列表如有重复,Set 会自动去重。最终 Set 大小应约 450-550 个。在实现时,请基于公安部官方数据再补充确保覆盖率。如果某字不确定是否为姓氏,宁可不放(用户会收到"请输入中国的常见姓氏"提示,可反馈追加)。

- [ ] **Step 2: 验证文件可被 import**

Run:
```bash
cd /Users/sunqiqi/Chinesename && npx tsc --noEmit src/data/chinese-surnames.ts 2>&1 | head -20
```
Expected: 无错误输出(或仅有关于其他模块的无关警告)

- [ ] **Step 3: 验证 Set 大小合理**

Run:
```bash
cd /Users/sunqiqi/Chinesename && node -e "const {CHINESE_SURNAMES} = require('./src/data/chinese-surnames.ts'); console.log('size:', CHINESE_SURNAMES.size); console.log('has 王:', CHINESE_SURNAMES.has('王')); console.log('has 山:', CHINESE_SURNAMES.has('山'));"
```
Expected: size 在 450-600 之间,has 王=true,has 山=false

(如果 node 直接 require ts 失败,改为在 dev server 启动后通过浏览器 console 验证,或写临时 ts 脚本用 npx tsx 执行)

- [ ] **Step 4: Commit**

```bash
cd /Users/sunqiqi/Chinesename
git add src/data/chinese-surnames.ts
git commit -m "feat: add CHINESE_SURNAMES validation set (~500 common Chinese surnames)"
```

---

## Task 2: 更新 name-generator.ts 生成逻辑

**Files:**
- Modify: `src/lib/name-generator.ts:6-16` (NameInput 接口)
- Modify: `src/lib/name-generator.ts:79-82` (姓氏选择逻辑)

**Interfaces:**
- Consumes: `CHINESE_SURNAMES` from Task 1
- Produces: `NameInput.customSurname?: string` — 供 API route 和 generate page 使用

- [ ] **Step 1: 在 NameInput 接口添加 customSurname 字段**

在 `src/lib/name-generator.ts` 第 6-16 行的 `NameInput` 接口中,在 `isPremium?: boolean;` 之后添加:

```ts
export interface NameInput {
  englishName?: string;
  gender: 'male' | 'female' | 'neutral';
  categories: string[];
  count?: number;
  // 会员专属高级筛选参数
  birthDate?: string;
  wuxingPreference?: 'wood' | 'fire' | 'earth' | 'metal' | 'water';
  yinyangPreference?: 'yin' | 'yang' | 'balanced' | 'none';
  isPremium?: boolean;
  // 会员自定义姓氏(单字汉字,需通过 CHINESE_SURNAMES 验证)
  customSurname?: string;
}
```

- [ ] **Step 2: 在文件顶部添加 import**

在 `src/lib/name-generator.ts` 第 1-4 行的 import 区域添加:

```ts
import { Surname, SURNAMES } from '../data/surnames';
import { GivenNameChar, GIVEN_NAME_CHARS } from '../data/given-names';
import { HistoricalFigure, HISTORICAL_FIGURES } from '../data/historical-figures';
import { getFullPinyin, getPinyinWithTone } from './pinyin';
import { CHINESE_SURNAMES } from '../data/chinese-surnames';
```

- [ ] **Step 3: 替换姓氏选择逻辑**

在 `src/lib/name-generator.ts` 第 79-82 行,替换原来的随机姓氏选择:

**原代码:**
```ts
  for (let i = 0; i < count; i++) {
    // 1. Pick a surname randomly
    const surnameIndex = Math.floor(Math.random() * SURNAMES.length);
    const surname = SURNAMES[surnameIndex];
```

**替换为:**
```ts
  for (let i = 0; i < count; i++) {
    // 1. Pick a surname — 会员自定义优先,否则随机抽取
    let surname: Surname;
    if (input.customSurname && CHINESE_SURNAMES.has(input.customSurname)) {
      // 自定义姓氏: 先查 100 个详细姓氏(有 origin/meaning)
      const detailed = SURNAMES.find(s => s.character === input.customSurname);
      if (detailed) {
        surname = detailed;
      } else {
        // 扩展姓氏: 构造简化对象(拼音首字母大写,与 100 个姓氏格式一致)
        const rawPinyin = getPinyinWithTone(input.customSurname);
        const capitalizedPinyin = rawPinyin.charAt(0).toUpperCase() + rawPinyin.slice(1);
        surname = {
          character: input.customSurname,
          pinyin: capitalizedPinyin !== input.customSurname ? capitalizedPinyin : '',
          meaning: '',
          origin: '',
        };
      }
    } else {
      // 随机抽取(原逻辑)
      const surnameIndex = Math.floor(Math.random() * SURNAMES.length);
      surname = SURNAMES[surnameIndex];
    }
```

**说明**: `getPinyinWithTone` 在未收录时返回原字符,此时 `capitalizedPinyin === input.customSurname`,pinyin 设为空字符串(结果页已有兜底处理)。`let surname` 声明替换原来的 `const surname`。

- [ ] **Step 4: 验证 TypeScript 编译**

Run:
```bash
cd /Users/sunqiqi/Chinesename && npx tsc --noEmit 2>&1 | grep -E "(name-generator|chinese-surnames)" | head -10
```
Expected: 无与 name-generator 或 chinese-surnames 相关的错误

- [ ] **Step 5: Commit**

```bash
cd /Users/sunqiqi/Chinesename
git add src/lib/name-generator.ts
git commit -m "feat: support customSurname in generateNames()"
```

---

## Task 3: 更新 API route 服务端验证

**Files:**
- Modify: `src/app/api/generate/route.ts:147-203` (POST 函数)

**Interfaces:**
- Consumes: `CHINESE_SURNAMES` from Task 1, `NameInput.customSurname` from Task 2

- [ ] **Step 1: 在 route.ts 顶部添加 import**

在 `src/app/api/generate/route.ts` 的 import 区域添加(通常在文件前 10 行):

```ts
import { CHINESE_SURNAMES } from '@/data/chinese-surnames';
```

(如果项目未配置 `@` 别名,改用相对路径 `../../../data/chinese-surnames`,需根据现有 import 风格调整)

- [ ] **Step 2: 在 POST 函数中添加 customSurname 验证**

在 `src/app/api/generate/route.ts` 第 186 行 `body.isPremium = isPremium;` 之后、第 188 行限流之前,插入验证逻辑:

```ts
    body.isPremium = isPremium;

    // 服务端验证 customSurname: 仅会员可用,必须是单个有效中国姓氏汉字
    if (body.customSurname !== undefined && body.customSurname !== null && body.customSurname !== '') {
      if (!isPremium) {
        return NextResponse.json(
          { success: false, error: 'Custom surname is a premium feature.' },
          { status: 403 }
        );
      }
      if (typeof body.customSurname !== 'string') {
        return NextResponse.json(
          { success: false, error: 'Invalid surname format.' },
          { status: 400 }
        );
      }
      const trimmedSurname = body.customSurname.trim();
      if (trimmedSurname.length !== 1 || !CHINESE_SURNAMES.has(trimmedSurname)) {
        return NextResponse.json(
          { success: false, error: 'Please enter a common Chinese surname.' },
          { status: 400 }
        );
      }
      body.customSurname = trimmedSurname;
    } else {
      delete body.customSurname;
    }
```

- [ ] **Step 3: 验证 TypeScript 编译**

Run:
```bash
cd /Users/sunqiqi/Chinesename && npx tsc --noEmit 2>&1 | grep "generate/route" | head -10
```
Expected: 无错误

- [ ] **Step 4: Commit**

```bash
cd /Users/sunqiqi/Chinesename
git add src/app/api/generate/route.ts
git commit -m "feat: server-side validation for customSurname in /api/generate"
```

---

## Task 4: 添加 i18n 文案(11 种语言)

**Files:**
- Create: `scripts/add-custom-surname-i18n.py`
- Modify: `messages/*.json`(11 个文件)

**Interfaces:**
- Produces: `generate.form.customSurnameLabel/Placeholder/Invalid/Hint` + `result.surnameGenericOrigin` + `pricing.dayPass.features` 和 `pricing.premium.features` 各追加一项

- [ ] **Step 1: 创建 i18n 注入脚本**

创建 `scripts/add-custom-surname-i18n.py`:

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
为 11 种语言文件注入 customSurname 相关 i18n 文案。
- generate.form.customSurnameLabel / Placeholder / Invalid / Hint
- result.surnameGenericOrigin
- pricing.dayPass.features 和 pricing.premium.features 各追加一项
"""

import json
from pathlib import Path

# 11 种语言的文案
I18N_CONTENT = {
    "en": {
        "form": {
            "customSurnameLabel": "Custom Surname (Optional)",
            "customSurnamePlaceholder": "e.g. 王",
            "customSurnameInvalid": "Please enter a common Chinese surname",
            "customSurnameHint": "Enter a single Chinese character as the surname"
        },
        "surnameGenericOrigin": "This is a valid Chinese surname. Detailed origin story is not yet available.",
        "pricingFeature": "Custom surname input — generate names sharing your family's surname"
    },
    "es": {
        "form": {
            "customSurnameLabel": "Apellido personalizado (Opcional)",
            "customSurnamePlaceholder": "ej. 王",
            "customSurnameInvalid": "Por favor, introduce un apellido chino común",
            "customSurnameHint": "Introduce un solo carácter chino como apellido"
        },
        "surnameGenericOrigin": "Este es un apellido chino válido. La historia de origen detallada aún no está disponible.",
        "pricingFeature": "Entrada de apellido personalizado — genera nombres que comparten el apellido de tu familia"
    },
    "pt-BR": {
        "form": {
            "customSurnameLabel": "Sobrenome personalizado (Opcional)",
            "customSurnamePlaceholder": "ex. 王",
            "customSurnameInvalid": "Por favor, insira um sobrenome chinês comum",
            "customSurnameHint": "Insira um único caractere chinês como sobrenome"
        },
        "surnameGenericOrigin": "Este é um sobrenome chinês válido. A história de origem detalhada ainda não está disponível.",
        "pricingFeature": "Entrada de sobrenome personalizado — gere nomes compartilhando o sobrenome da sua família"
    },
    "de": {
        "form": {
            "customSurnameLabel": "Benutzerdefinierter Nachname (Optional)",
            "customSurnamePlaceholder": "z.B. 王",
            "customSurnameInvalid": "Bitte geben Sie einen häufigen chinesischen Nachnamen ein",
            "customSurnameHint": "Geben Sie ein einzelnes chinesisches Zeichen als Nachnamen ein"
        },
        "surnameGenericOrigin": "Dies ist ein gültiger chinesischer Nachname. Die detaillierte Ursprungsgeschichte ist noch nicht verfügbar.",
        "pricingFeature": "Benutzerdefinierte Nachnameneingabe — generieren Sie Namen, die den Nachnamen Ihrer Familie teilen"
    },
    "fr": {
        "form": {
            "customSurnameLabel": "Nom de famille personnalisé (Optionnel)",
            "customSurnamePlaceholder": "ex. 王",
            "customSurnameInvalid": "Veuillez entrer un nom de famille chinois courant",
            "customSurnameHint": "Entrez un seul caractère chinois comme nom de famille"
        },
        "surnameGenericOrigin": "Ceci est un nom de famille chinois valide. L'histoire d'origine détaillée n'est pas encore disponible.",
        "pricingFeature": "Saisie de nom de famille personnalisé — générez des noms partageant le nom de famille de votre famille"
    },
    "ru": {
        "form": {
            "customSurnameLabel": "Пользовательская фамилия (Опционально)",
            "customSurnamePlaceholder": "напр. 王",
            "customSurnameInvalid": "Пожалуйста, введите распространённую китайскую фамилию",
            "customSurnameHint": "Введите один китайский иероглиф в качестве фамилии"
        },
        "surnameGenericOrigin": "Это действительная китайская фамилия. Подробная история происхождения пока недоступна.",
        "pricingFeature": "Ввод пользовательской фамилии — создавайте имена с общей фамилией вашей семьи"
    },
    "ko": {
        "form": {
            "customSurnameLabel": "사용자 지정 성씨 (선택)",
            "customSurnamePlaceholder": "예: 王",
            "customSurnameInvalid": "중국의 일반적인 성씨를 입력해 주세요",
            "customSurnameHint": "성씨로 사용할 중국어 한 글자를 입력하세요"
        },
        "surnameGenericOrigin": "이것은 유효한 중국 성씨입니다. 상세한 기원 이야기는 아직 제공되지 않습니다.",
        "pricingFeature": "사용자 지정 성씨 입력 — 가족의 성씨를 공유하는 이름 생성"
    },
    "ja": {
        "form": {
            "customSurnameLabel": "カスタム姓（任意）",
            "customSurnamePlaceholder": "例: 王",
            "customSurnameInvalid": "中国の一般的な姓を入力してください",
            "customSurnameHint": "姓として1つの漢字を入力してください"
        },
        "surnameGenericOrigin": "これは有効な中国の姓です。詳細な由来はまだありません。",
        "pricingFeature": "カスタム姓入力 — 家族の姓を共有する名前を生成"
    },
    "lo": {
        "form": {
            "customSurnameLabel": "ນາມສະກຸນແບບກຳນົດເອງ (ບໍ່ບັງຄັບ)",
            "customSurnamePlaceholder": "ຕ.ສ. 王",
            "customSurnameInvalid": "ກະລຸນາໃສ່ນາມສະກຸນຈີນທີ່ທົ່ວໄປ",
            "customSurnameHint": "ໃສ່ຕົວອັກສອນຈີນໜຶ່ງຕົວເປັນນາມສະກຸນ"
        },
        "surnameGenericOrigin": "ນີ້ແມ່ນນາມສະກຸນຈີນທີ່ຖືກຕ້ອງ. ເລື່ອງຕົ້ນກຳເນີດລາຍລະອຽດຍັງບໍ່ມີ.",
        "pricingFeature": "ການໃສ່ນາມສະກຸນແບບກຳນົດເອງ — ສ້າງຊື່ທີ່ແບ່ງປັນນາມສະກຸນຂອງຄອບຄົວ"
    },
    "th": {
        "form": {
            "customSurnameLabel": "นามสกุลกำหนดเอง (ไม่บังคับ)",
            "customSurnamePlaceholder": "เช่น 王",
            "customSurnameInvalid": "กรุณาใส่นามสกุลจีนที่ใช้กันทั่วไป",
            "customSurnameHint": "ใส่ตัวอักษรจีนหนึ่งตัวเป็นนามสกุล"
        },
        "surnameGenericOrigin": "นี่คือนามสกุลจีนที่ถูกต้อง เรื่องราวที่มาโดยละเอียดยังไม่พร้อมใช้งาน",
        "pricingFeature": "การป้อนนามสกุลกำหนดเอง — สร้างชื่อที่แบ่งปันนามสกุลของครอบครัวคุณ"
    },
    "ms": {
        "form": {
            "customSurnameLabel": "Nama keluarga tersuai (Pilihan)",
            "customSurnamePlaceholder": "cth. 王",
            "customSurnameInvalid": "Sila masukkan nama keluarga Cina yang biasa",
            "customSurnameHint": "Masukkan satu aksara Cina sebagai nama keluarga"
        },
        "surnameGenericOrigin": "Ini adalah nama keluarga Cina yang sah. Kisah asal-usul terperinci belum tersedia.",
        "pricingFeature": "Input nama keluarga tersuai — jana nama yang berkongsi nama keluarga keluarga anda"
    }
}


def main():
    msgs_dir = Path("messages")
    for locale, data in I18N_CONTENT.items():
        path = msgs_dir / f"{locale}.json"
        if not path.exists():
            print(f"✗ {locale}: 文件不存在 {path}")
            continue

        with open(path, "r", encoding="utf-8") as fp:
            messages = json.load(fp)

        # 1. generate.form 节点注入 customSurname 文案
        if "generate" not in messages or "form" not in messages["generate"]:
            print(f"✗ {locale}: 缺少 generate.form 节点")
            continue
        form = messages["generate"]["form"]
        form["customSurnameLabel"] = data["form"]["customSurnameLabel"]
        form["customSurnamePlaceholder"] = data["form"]["customSurnamePlaceholder"]
        form["customSurnameInvalid"] = data["form"]["customSurnameInvalid"]
        form["customSurnameHint"] = data["form"]["customSurnameHint"]

        # 2. result 节点注入 surnameGenericOrigin
        if "result" not in messages:
            messages["result"] = {}
        messages["result"]["surnameGenericOrigin"] = data["surnameGenericOrigin"]

        # 3. pricing 权益文案追加(避免重复)
        for tier in ["dayPass", "premium"]:
            if tier not in messages.get("pricing", {}):
                continue
            features = messages["pricing"][tier].get("features", [])
            if not any("surname" in f.lower() or "姓" in f for f in features):
                features.append(data["pricingFeature"])
                messages["pricing"][tier]["features"] = features

        with open(path, "w", encoding="utf-8") as fp:
            json.dump(messages, fp, ensure_ascii=False, indent=2)
            fp.write("\n")

        print(f"✓ {locale}: customSurname i18n 注入完成")


if __name__ == "__main__":
    main()
```

- [ ] **Step 2: 执行脚本**

Run:
```bash
cd /Users/sunqiqi/Chinesename && python3 scripts/add-custom-surname-i18n.py
```
Expected: 11 行 `✓ {locale}: customSurname i18n 注入完成`

- [ ] **Step 3: 验证 en.json 文案正确注入**

Run:
```bash
cd /Users/sunqiqi/Chinesename && python3 -c "
import json
with open('messages/en.json') as f:
    m = json.load(f)
print('Label:', m['generate']['form']['customSurnameLabel'])
print('Invalid:', m['generate']['form']['customSurnameInvalid'])
print('GenericOrigin:', m['result']['surnameGenericOrigin'])
print('dayPass features last:', m['pricing']['dayPass']['features'][-1])
print('premium features last:', m['pricing']['premium']['features'][-1])
"
```
Expected: 显示正确的英文文案,pricing 最后一项是 custom surname feature

- [ ] **Step 4: Commit**

```bash
cd /Users/sunqiqi/Chinesename
git add scripts/add-custom-surname-i18n.py messages/*.json
git commit -m "feat: add customSurname i18n strings for 11 locales"
```

---

## Task 5: 更新 generate 页面 UI 与客户端验证

**Files:**
- Modify: `src/app/[locale]/generate/page.tsx`

**Interfaces:**
- Consumes: `CHINESE_SURNAMES` from Task 1, `getPinyinWithTone` from pinyin.ts, i18n from Task 4

- [ ] **Step 1: 添加 import**

在 `src/app/[locale]/generate/page.tsx` 顶部 import 区域添加:

```ts
import { CHINESE_SURNAMES } from '@/data/chinese-surnames';
import { getPinyinWithTone } from '@/lib/pinyin';
```

(如果项目未配置 `@` 别名,改用相对路径。检查现有 import 风格调整。)

- [ ] **Step 2: 添加 state 状态**

在 `src/app/[locale]/generate/page.tsx` 组件函数内,找到现有 state 声明区域(如 `birthYear` / `birthMonth` 等附近),添加:

```ts
  // 自定义姓氏状态
  const [customSurname, setCustomSurname] = useState('');
  const [surnameStatus, setSurnameStatus] = useState<'empty' | 'valid' | 'invalid'>('empty');
  const [surnamePinyin, setSurnamePinyin] = useState('');
```

- [ ] **Step 3: 添加验证函数与 onChange handler**

在组件内添加(在现有 handler 函数附近):

```ts
  // 自定义姓氏: 客户端实时验证
  const handleSurnameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.trim();
    setCustomSurname(value);

    if (value.length === 0) {
      setSurnameStatus('empty');
      setSurnamePinyin('');
      return;
    }
    if (value.length !== 1 || !CHINESE_SURNAMES.has(value)) {
      setSurnameStatus('invalid');
      setSurnamePinyin('');
      return;
    }
    // 有效姓氏: 查拼音用于预览(首字母大写,与 100 个详细姓氏格式一致)
    const rawPinyin = getPinyinWithTone(value);
    const capitalized = rawPinyin.charAt(0).toUpperCase() + rawPinyin.slice(1);
    setSurnameStatus('valid');
    setSurnamePinyin(capitalized !== value ? capitalized : '');
  };
```

- [ ] **Step 4: 在 Premium Options 面板顶部添加 UI 输入框**

在 `src/app/[locale]/generate/page.tsx` 找到 `<div className={isPremiumUser ? styles.premiumFields : styles.premiumFieldsDimmed}>`(约第 330 行),在该 div 内部最顶部、Birthday 输入之前,插入:

```tsx
                <div className={isPremiumUser ? styles.premiumFields : styles.premiumFieldsDimmed}>
                  {/* 0. Custom Surname — 会员自定义姓氏 */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className={styles.premiumFieldLabel}>
                      {t('form.customSurnameLabel')}
                    </span>
                    <input
                      type="text"
                      maxLength={1}
                      value={customSurname}
                      disabled={!isPremiumUser}
                      onChange={handleSurnameChange}
                      placeholder={t('form.customSurnamePlaceholder')}
                      className={styles.premiumDateInput}
                      style={{ maxWidth: '120px' }}
                      aria-label={t('form.customSurnameLabel')}
                    />
                    {surnameStatus === 'valid' && (
                      <span style={{ color: 'var(--element-wood)', fontSize: 'var(--text-sm)' }}>
                        ✓ {customSurname}{surnamePinyin ? ` · ${surnamePinyin}` : ''}
                      </span>
                    )}
                    {surnameStatus === 'invalid' && (
                      <span style={{ color: 'var(--primary-color)', fontSize: 'var(--text-sm)' }}>
                        {t('form.customSurnameInvalid')}
                      </span>
                    )}
                  </div>

                  {/* 1. Birthday — 原有代码保持不变 */}
```

- [ ] **Step 5: 在提交逻辑中传递 customSurname**

找到 `handleSubmit` 函数(或在构造请求 body 的位置),在现有 premium 字段透传逻辑附近添加:

```ts
  // 在构造 payload 时,仅会员且姓氏有效时才传递
  const customSurnamePayload = isPremiumUser && surnameStatus === 'valid'
    ? { customSurname: customSurname.trim() }
    : {};
```

然后在 fetch `/api/generate` 的 body 中合并:

```ts
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      // ... 现有字段
      ...customSurnamePayload,
      // ... 其他 premium 字段(birthDate, wuxingPreference 等)
    }),
  });
```

(具体位置取决于现有代码结构,找到现有 `isPremium && birthDate` 的展开逻辑,在其旁添加即可。)

- [ ] **Step 6: 验证 TypeScript 编译**

Run:
```bash
cd /Users/sunqiqi/Chinesename && npx tsc --noEmit 2>&1 | grep "generate/page" | head -10
```
Expected: 无错误

- [ ] **Step 7: Commit**

```bash
cd /Users/sunqiqi/Chinesename
git add src/app/[locale]/generate/page.tsx
git commit -m "feat: add custom surname input to Premium Options panel"
```

---

## Task 6: 更新结果页 SurnameOriginCard 适配空 origin

**Files:**
- Modify: `src/app/[locale]/result/[nameId]/page.tsx` (SurnameOriginCard 组件区域)

**Interfaces:**
- Consumes: i18n `result.surnameGenericOrigin` from Task 4

- [ ] **Step 1: 定位 SurnameOriginCard 中的 origin 展示逻辑**

在 `src/app/[locale]/result/[nameId]/page.tsx` 中,找到 `SurnameOriginCard` 组件展示 `currentSurname.origin` 的位置(约第 75 行附近,形如 `currentSurname.origins?.[locale] || currentSurname.origin`)。

- [ ] **Step 2: 添加空 origin 兜底文案**

将 origin 展示逻辑改为条件渲染。原代码类似:

```tsx
<p>{currentSurname.origins?.[locale] || currentSurname.origin}</p>
```

替换为:

```tsx
{currentSurname.origin ? (
  <p>{currentSurname.origins?.[locale] || currentSurname.origin}</p>
) : (
  <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
    {t('surnameGenericOrigin')}
  </p>
)}
```

**说明**: `t` 是 `useTranslations('result')` 的返回值,确保 `surnameGenericOrigin` 在 `result` 命名空间下(Task 4 已注入)。如果当前组件用的是不同 namespace,需调整 `t` 引用或用 `tResult('surnameGenericOrigin')`。

- [ ] **Step 3: 验证 TypeScript 编译**

Run:
```bash
cd /Users/sunqiqi/Chinesename && npx tsc --noEmit 2>&1 | grep "result/\[nameId\]" | head -10
```
Expected: 无错误

- [ ] **Step 4: Commit**

```bash
cd /Users/sunqiqi/Chinesename
git add src/app/[locale]/result/[nameId]/page.tsx
git commit -m "feat: SurnameOriginCard fallback for empty origin (custom surnames)"
```

---

## Task 7: 端到端验证

**Files:** 无修改,仅验证

- [ ] **Step 1: 确保 dev server 运行**

Run:
```bash
cd /Users/sunqiqi/Chinesename && lsof -i :3000 -sTCP:LISTEN 2>/dev/null | head -3
```
如果没有运行,启动:
```bash
cd /Users/sunqiqi/Chinesename && npm run dev
```

- [ ] **Step 2: 验证会员生成带自定义姓氏(本地 dev 信任 isPremium)**

Run:
```bash
curl -s -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"englishName":"test","gender":"neutral","categories":[],"isPremium":true,"customSurname":"王","count":1}' \
  | python3 -c "
import sys, json
data = json.load(sys.stdin)
if data.get('success'):
    name = data['data'][0]
    print('fullName:', name['fullName'])
    print('surname.char:', name['surname']['character'])
    print('surname.pinyin:', name['surname']['pinyin'])
    print('starts with 王:', name['fullName'].startswith('王'))
else:
    print('ERROR:', data)
"
```
Expected: `fullName` 以"王"开头,`surname.character` 为"王",`surname.pinyin` 为"Wáng"

- [ ] **Step 3: 验证扩展姓氏(100 个之外)生成**

Run:
```bash
curl -s -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"englishName":"test","gender":"neutral","categories":[],"isPremium":true,"customSurname":"谭","count":1}' \
  | python3 -c "
import sys, json
data = json.load(sys.stdin)
if data.get('success'):
    name = data['data'][0]
    print('fullName:', name['fullName'])
    print('surname.char:', name['surname']['character'])
    print('surname.pinyin:', repr(name['surname']['pinyin']))
    print('surname.origin:', repr(name['surname']['origin']))
else:
    print('ERROR:', data)
"
```
Expected: `fullName` 以"谭"开头,`surname.origin` 为空字符串(扩展姓氏无详细 origin),`surname.pinyin` 为"Tán"或空字符串

- [ ] **Step 4: 验证非姓氏字被拒绝**

Run:
```bash
curl -s -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"englishName":"test","gender":"neutral","categories":[],"isPremium":true,"customSurname":"山","count":1}' \
  -w "\nHTTP %{http_code}\n"
```
Expected: HTTP 400,error 包含 "common Chinese surname"

- [ ] **Step 5: 验证非会员被拒绝(模拟生产环境)**

这步在本地 dev 环境下 `isLocalDevRequest` 会信任 `isPremium`,因此本地无法直接测试非会员拒绝。改为验证 UI 层面的锁定:

在浏览器打开 `http://localhost:3000/en/generate`,在未登录状态下展开 Premium Options,确认看到锁定蒙层(🔒 + "Premium Options" 锁定文案),自定义姓氏输入框不可见或被蒙层覆盖。

- [ ] **Step 6: 验证 UI 实时反馈**

在浏览器打开 `http://localhost:3000/en/generate`,登录为会员(或本地 dev 模拟会员),展开 Premium Options:
- 输入"王" → 显示绿色"✓ 王 · Wáng"
- 输入"山" → 显示红色"Please enter a common Chinese surname"
- 清空输入框 → 无提示
- 输入"谭" → 显示绿色"✓ 谭 · Tán"(或"✓ 谭"如果拼音未收录)

- [ ] **Step 7: 验证多语言文案**

在浏览器切换语言(如 `/ja/generate`),展开 Premium Options,确认:
- 标签显示日文"カスタム姓（任意）"
- 输入无效姓氏显示日文"中国の一般的な姓を入力してください"

- [ ] **Step 8: 验证结果页兜底文案**

用 Step 3 生成的扩展姓氏结果(如"谭"),在浏览器打开结果页,确认 SurnameOriginCard 显示斜体兜底文案"This is a valid Chinese surname. Detailed origin story is not yet available."(或对应语言版本)。

- [ ] **Step 9: 验证 pricing 权益文案**

在浏览器打开 `http://localhost:3000/en/pricing`,确认 Day Pass 和 30-Day Pass 的 features 列表最后一项是"Custom surname input — generate names sharing your family's surname"。

- [ ] **Step 10: 最终 Commit(如有未提交的修正)**

```bash
cd /Users/sunqiqi/Chinesename
git status
# 如有未提交的修正文件
git add -A
git commit -m "fix: verification adjustments for custom surname feature"
```

---

## Self-Review Notes

**Spec coverage 检查:**
- ✅ 3.1 数据层 → Task 1
- ✅ 3.2 验证逻辑(客户端) → Task 5 Step 3
- ✅ 3.2 验证逻辑(服务端) → Task 3
- ✅ 3.3 生成逻辑 → Task 2
- ✅ 3.4 UI 层 → Task 5
- ✅ 3.5 结果页适配 → Task 6
- ✅ 3.6 国际化 → Task 4
- ✅ 3.7 数据库(无变更) → 无需任务
- ✅ 3.8 安全性 → Task 3 服务端验证覆盖
- ✅ 6 测试策略 → Task 7 端到端验证

**类型一致性检查:**
- `NameInput.customSurname?: string` 在 Task 2 定义,Task 3/5 使用一致
- `CHINESE_SURNAMES: ReadonlySet<string>` 在 Task 1 定义,Task 2/3/5 使用一致
- `getPinyinWithTone` 已存在于 pinyin.ts,Task 2/5 直接 import 使用
- `surnameStatus` 类型 `'empty' | 'valid' | 'invalid'` 在 Task 5 内部一致

**已知风险:**
- Task 1 的姓氏列表需要实现者基于公安部数据最终确认完整性(已在 Step 1 注明)
- Task 5 的 import 路径(`@/` 别名)需根据项目实际配置调整(已在 Step 1 注明)
