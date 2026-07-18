# 会员自定义姓氏功能 设计文档

**日期**: 2026-07-18
**状态**: 待审阅
**作者**: brainstorming 协作产出

## 1. 背景与目标

### 1.1 用户故事
作为会员用户,我希望能在生成中文名时指定姓氏,这样可以为家人生成共享同姓氏的中文名字,增强家人间的情感链接。

### 1.2 为什么是会员功能
- 非会员每天只能生成 1 次,几乎没有"为家人批量生成"的需求场景
- 自定义姓氏是高级定制能力,与现有的"生日/五行/阴阳"Premium Options 同层级
- 增强付费会员的差异化价值

### 1.3 核心约束
- **避免出错**: 用户可能输入非中国姓氏的汉字(如"山""水""大"),必须验证
- **UI 一致性**: 必须与现有 Premium Options 模块的视觉风格无缝融合
- **不让用户选列表**: 用户明确要求"自己输入",不提供下拉列表

## 2. 决策摘要(已与用户确认)

| 决策点 | 选择 | 原因 |
|---|---|---|
| 输入形式 | **中文汉字** | 最直接,无歧义,验证最简单可靠 |
| 验证范围 | **扩展到 ~500 个常见姓氏** | 覆盖 99%+ 中国人口,平衡可用性与验证严格性 |
| 验证失败提示 | **"请输入中国的常见姓氏"** | 方向性更强,告诉用户该怎么改 |
| 可见性 | **仅会员可见** | 含在 Premium Options 模块内,非会员展开后看到锁定蒙层 |
| 数据来源 | **基于公安部户籍姓氏统计数据** | 由开发者整理 ~500 个常见姓氏 |

## 3. 架构设计

### 3.1 数据层

#### 新增: `src/data/chinese-surnames.ts`

仅用于**验证**,不含 meaning/origin 等富信息。

```ts
// 中国常见单字姓氏验证集(~500 个,覆盖 99%+ 人口)
// 数据来源: 公安部户籍管理研究中心《全国姓名报告》
// 仅用于运行时验证用户输入是否为中国有效姓氏
export const CHINESE_SURNAMES: ReadonlySet<string> = new Set([
  '王', '李', '张', '刘', '陈', // ... 100 个已有 + ~400 个扩展
]);
```

#### 现有不变: `src/data/surnames.ts`

100 个完整 `Surname` 对象(`character / pinyin / meaning / origin`)保持原样,继续用于:
- 随机生成(非自定义场景)
- 自定义姓氏命中这 100 个时,复用其富信息

#### 拼音查询: 复用 `src/lib/pinyin.ts` 的 `PINYIN_MAP`

扩展姓氏在 100 个之外时,从 `PINYIN_MAP` 查拼音,构造简化 `Surname` 对象。

### 3.2 验证逻辑(双层防御)

#### 客户端实时验证(`/generate` 页面)

```ts
function validateSurname(input: string): { valid: boolean; pinyin?: string } {
  const trimmed = input.trim();
  if (trimmed.length !== 1) return { valid: false };
  if (!CHINESE_SURNAMES.has(trimmed)) return { valid: false };
  const pinyin = PINYIN_MAP[trimmed];  // 查拼音用于预览(小写带声调,如 'wáng');未收录时为 undefined
  return { valid: true, pinyin };
}
```

- `onChange` 实时验证
- 输入框下方显示状态:
  - 有效且有拼音 → 绿色 ✓ + 拼音预览(如"✓ 王 · Wáng",拼音首字母大写)
  - 有效但无拼音(PINYIN_MAP 未收录) → 绿色 ✓ + 仅汉字(如"✓ 王")
  - 无效 → 红色提示"请输入中国的常见姓氏"
  - 空 → 无提示

**拼音格式一致性**: PINYIN_MAP 存小写带声调(如 'wáng'),与 `surnames.ts` 的 100 个姓氏存的 'Wáng' 格式兼容。扩展姓氏构造 `Surname.pinyin` 时需首字母大写(如 'wáng' → 'Wáng'),保持与现有数据一致。

#### 服务端再验证(`/api/generate`)

防绕过,必须执行:

```ts
if (body.customSurname) {
  if (!isPremium || typeof body.customSurname !== 'string') {
    return NextResponse.json({ error: '...' }, { status: 400 });
  }
  const trimmed = body.customSurname.trim();
  if (trimmed.length !== 1 || !CHINESE_SURNAMES.has(trimmed)) {
    return NextResponse.json({ error: 'invalid surname' }, { status: 400 });
  }
  customSurname = trimmed;
}
```

### 3.3 生成逻辑修改

#### `src/lib/name-generator.ts`

`NameInput` 接口新增可选字段:

```ts
export interface NameInput {
  englishName: string;
  gender: 'male' | 'female' | 'neutral';
  count?: number;
  isPremium: boolean;
  birthDate?: { year: number; month: number; day: number };
  wuxingPreference?: 'none' | 'metal' | 'wood' | 'water' | 'fire' | 'earth';
  yinyangPreference?: 'none' | 'balanced' | 'yang' | 'yin';
  customSurname?: string;  // ← 新增
}
```

`generateNames()` 中的姓氏选择逻辑:

```ts
// 1. Pick a surname
let surname: Surname;
if (input.customSurname && CHINESE_SURNAMES.has(input.customSurname)) {
  // 自定义姓氏: 先查 100 个详细姓氏
  const detailed = SURNAMES.find(s => s.character === input.customSurname);
  if (detailed) {
    surname = detailed;  // 复用完整 origin/meaning
  } else {
    // 扩展姓氏: 构造简化对象
    surname = {
      character: input.customSurname,
      pinyin: capitalize(PINYIN_MAP[input.customSurname] || ''),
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

### 3.4 UI 层(`/generate` 页面)

#### 位置: Premium Options 面板顶部

在现有 `premiumFields` div 内,生日输入**之前**,新增"自定义姓氏"区块:

```tsx
<div className={isPremiumUser ? styles.premiumFields : styles.premiumFieldsDimmed}>
  {/* 0. Custom Surname — 新增,放在最顶部 */}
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
      className={styles.premiumDateInput}  // 复用现有样式保持一致
      style={{ maxWidth: '120px' }}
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

  {/* 1. Birthday — 原有 */}
  ...
}
```

#### 样式复用(保持一致性)

- 输入框: 复用 `.premiumDateInput`(下划线式,聚焦高亮 `--primary-color`)
- 标签: 复用 `.premiumFieldLabel`
- 间距: 复用 `.premiumFields` 的 `gap: var(--space-6)`
- 成功色: `--element-wood`(#4CAF50,五行木色,语义"生长"贴合"有效")
- 错误色: `--primary-color`(中国红,与站点主色一致,配合文案"请输入中国的常见姓氏"用户能理解是错误提示)

不新增任何 CSS class,完全复用现有 Premium Options 视觉语言。

#### 非会员可见性

**重要**: 非会员**看不到**这个输入框,因为它在 `premiumFieldsDimmed`(opacity: 0.4)区域内,且上方有 `premiumLock` 蒙层覆盖整个 Premium Options 面板。这与用户决策"非会员看不到这个选项"一致 —— 非会员展开 Premium Options 时,只看到模糊的表单 + 锁定蒙层,无法识别具体字段。

#### 提交逻辑

```ts
const handleSubmit = async () => {
  // ... 原有验证

  // 自定义姓氏: 仅会员有效时才提交
  const payload = {
    ...basePayload,
    ...(isPremiumUser && customSurnameValid && {
      customSurname: customSurname.trim(),
    }),
    ...(isPremiumUser && birthDate && { birthDate }),
    // ... 其他 premium 字段
  };

  // 调用 /api/generate
};
```

### 3.5 结果页适配

#### `SurnameOriginCard` 组件(`result/[nameId]/page.tsx`)

处理 `origin`/`meaning` 为空的情况:

```tsx
{currentSurname.origin ? (
  <p>{currentSurname.origins?.[locale] || currentSurname.origin}</p>
) : (
  <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
    {t('surnameGenericOrigin')}  {/* "这是一个有效的中国姓氏,详细起源故事暂未收录" */}
  </p>
)}
```

- 书法图片缺失: 已有 `onError` 容错,无需改
- 拼音分列展示: `data.surname.pinyin` 已正确(从 PINYIN_MAP 查得),无需改
- 大字姓名: `data.fullName` 已含姓氏,无需改

### 3.6 国际化

#### `messages/*.json`(11 个语言)

在 `generate.form` 节点下新增:

```json
{
  "generate": {
    "form": {
      "customSurnameLabel": "Custom Surname (Optional)",
      "customSurnamePlaceholder": "e.g. 王",
      "customSurnameInvalid": "Please enter a common Chinese surname",
      "customSurnameHint": "Enter a single Chinese character as the surname for your generated name"
    }
  },
  "result": {
    "surnameGenericOrigin": "This is a valid Chinese surname. Detailed origin story is not yet available."
  }
}
```

11 种语言全部本地化(en/es/pt-BR/de/fr/ru/ko/ja/lo/th/ms)。

#### Pricing 页权益文案

在 `pricing.dayPass.features` 和 `pricing.premium.features` 中追加一项:

```json
"Custom surname input — generate names sharing your family's surname"
```

(11 种语言本地化)

### 3.7 数据库

**无需 schema 变更**。

`names` 表的 `data_json` 列已存完整 `GeneratedName` 对象(含 `surname` 子对象),自定义姓氏自然序列化存入,分享链接/SEO 行为完全一致。

### 3.8 安全性

- **服务端验证不可绕过**: 即使客户端伪造 `isPremium=true` + `customSurname='山'`,服务端 `verifyUserIsPremium` + `CHINESE_SURNAMES.has()` 双重校验
- **输入长度限制**: `maxLength={1}`(客户端) + `trimmed.length === 1`(服务端)
- **类型校验**: 服务端 `typeof body.customSurname !== 'string'` 拒绝
- **会员绑定**: `customSurname` 仅在 `isPremium` 通过验证后才被处理

## 4. YAGNI 剔除

以下功能**明确不做**:

- ❌ 复姓支持(欧阳、司马等)—— 单字姓占 99%+,外国人场景极少用
- ❌ 拼音输入 —— 已确认用汉字输入
- ❌ 姓氏下拉列表 —— 用户明确要输入
- ❌ 姓氏收藏/历史记录
- ❌ 姓氏推荐/智能匹配
- ❌ 为扩展姓氏(100 个之外)补充完整 origin/meaning —— 工作量过大,且简化展示已够用

## 5. 文件变更清单

### 新增
- `src/data/chinese-surnames.ts` — ~500 个姓氏验证集
- `docs/superpowers/specs/2026-07-18-premium-custom-surname-design.md` — 本文档

### 修改
- `src/lib/name-generator.ts` — `NameInput.customSurname` + 生成逻辑
- `src/app/api/generate/route.ts` — 服务端验证 + 透传
- `src/app/[locale]/generate/page.tsx` — UI 输入框 + 客户端验证
- `src/app/[locale]/result/[nameId]/page.tsx` — `SurnameOriginCard` 适配空 origin
- `messages/*.json`(11 个) — 新增本地化文案
- `messages/*.json`(11 个) — pricing 权益文案追加一项

### 不变
- `src/data/surnames.ts`(100 个完整姓氏)
- `src/lib/pinyin.ts`(PINYIN_MAP)
- `src/db/schema.sql`(无 schema 变更)
- `src/components/PremiumFeatures.tsx`
- `src/components/CalligraphyDisplay.tsx`

## 6. 测试策略

### 6.1 单元测试
- `validateSurname()`: 测试 100 个已有姓氏、~400 个扩展姓氏、非姓氏字、空字符串、多字输入
- `generateNames()`: 测试 `customSurname` 命中 100 个 / 命中扩展 / 未传入三种情况

### 6.2 集成测试
- 会员用户输入"王" → 生成 fullName 以"王"开头
- 会员用户输入"谭"(扩展姓氏) → 生成成功,结果页显示简化 origin
- 会员用户输入"山"(非姓氏) → 提交被拒,显示"请输入中国的常见姓氏"
- 非会员尝试 POST `customSurname` → 服务端 400
- 客户端伪造 `isPremium=true` + `customSurname='山'` → 服务端 400

### 6.3 UI 验证
- Premium Options 展开后,自定义姓氏输入框在最顶部
- 输入框样式与生日输入框一致(下划线式)
- 非会员展开 Premium Options → 看到锁定蒙层,看不到具体字段
- 11 种语言文案正确显示

## 7. 风险与缓解

| 风险 | 概率 | 缓解 |
|---|---|---|
| 扩展姓氏 ~500 个数据整理有遗漏 | 中 | 基于公安部官方数据,覆盖 99%+ 人口,极少数罕见姓氏用户可反馈追加 |
| `PINYIN_MAP` 未覆盖某个扩展姓氏 | 低 | 已知 PINYIN_MAP 覆盖全部 100 个姓氏 + 大量常用字,扩展姓氏基本都在覆盖内;未覆盖时 pinyin 为空字符串,结果页不显示拼音(可接受) |
| 用户输入繁体姓氏字(如"張" vs "张") | 中 | 初版仅支持简体,繁体字不在验证集中会被拒;后续可考虑加繁简映射 |
| 100 个之外的姓氏无 origin 故事 | 低 | 已有兜底文案,UX 可接受 |

## 8. 未来扩展(本次不做)

- 复姓支持(欧阳、司马、上官)
- 繁体姓氏输入
- 为高频扩展姓氏补充 origin 故事
- 姓氏收藏夹
