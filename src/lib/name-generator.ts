import { Surname, SURNAMES } from '../data/surnames';
import { GivenNameChar, GIVEN_NAME_CHARS } from '../data/given-names';
import { HistoricalFigure, HISTORICAL_FIGURES } from '../data/historical-figures';
import { getFullPinyin, getPinyinWithTone } from './pinyin';
import { CHINESE_SURNAMES } from '../data/chinese-surnames';
import { SURNAME_PINYIN } from '../data/surname-pinyin';
import {
  ENGLISH_GIVEN_CATEGORIES,
  ENGLISH_SURNAMES,
  type EnglishNameBasis,
} from '../data/english-names';
import { HOMOPHONE_BLACKLIST } from '../data/name-homophones';

export interface NameInput {
  englishName?: string;
  gender: 'male' | 'female' | 'neutral';
  categories: string[];
  count?: number;
  // 会员专属高级筛选参数
  birthDate?: string;
  wuxingPreference?: 'wood' | 'fire' | 'earth' | 'metal' | 'water' | 'none';
  yinyangPreference?: 'yin' | 'yang' | 'balanced' | 'none';
  /** 名字风格筛选(多选,任一匹配即可),对应 GivenNameChar.nameStyles */
  nameStyles?: string[];
  isPremium?: boolean;
  // 会员自定义姓氏(单字汉字,需通过 CHINESE_SURNAMES 验证)
  customSurname?: string;
}

/** 被放宽掉的筛选条件（用户明确要求过、但候选池为空） */
export type RelaxedFilter = 'categories' | 'style' | 'wuxing';

/** 英文名呼应的依据，结果页会原样展示出来（可解释，不夸大） */
export interface EnglishEcho {
  surname?: {
    english: string;
    chinese: string;
    basis: EnglishNameBasis | 'initial';
  };
  /** 英文名首字母 → 结果里实际命中的用字（拼音同首字母） */
  givenInitials?: Array<{ letter: string; chars: string[] }>;
  /** 英文名含义对应的寓意类别（只在结果里确实用了其中某个类别时才有） */
  meaningCategories?: string[];
}

export interface GeneratedName {
  id: string;
  surname: Surname;
  givenName: GivenNameChar[];
  fullName: string;
  pinyin: string;
  meaning: string;
  culturalNote: string;
  historicalFigures?: HistoricalFigure[];
  birthDate?: string;
  /** 阴阳偏好是否被精确满足；false 表示给出的是最接近的一组 */
  yinyangSatisfied?: boolean;
  /** 哪些筛选被静默放弃了 —— 结果页必须提示 */
  relaxedFilters?: RelaxedFilter[];
  /** 英文名呼应用了哪些依据 */
  englishEcho?: EnglishEcho;
}

/** 单次请求最多生成的名字数（服务端与客户端共用的硬上限） */
export const MAX_GENERATION_COUNT = 5;
/** 未显式指定时的默认生成数 */
export const DEFAULT_GENERATION_COUNT = 3;

/**
 * 把外部传入的 count 收敛到合法整数。
 *
 * 必须在这里兜底：`count` 来自 HTTP body，运行时可能是字符串、浮点、
 * NaN 或超大数。历史实现只在 `typeof === 'number'` 时钳制，导致
 * `{"count":"5000"}` 绕过上限（`i < "5000"` 会隐式转数字），
 * 单请求可产出任意数量名字并打爆 D1 / IndexNow 提交量。
 */
export function normalizeCount(value: unknown): number {
  if (value === undefined || value === null || value === '') return DEFAULT_GENERATION_COUNT;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return DEFAULT_GENERATION_COUNT;
  return Math.min(Math.max(Math.trunc(parsed), 1), MAX_GENERATION_COUNT);
}

/**
 * 生成不可枚举的记录 ID。
 *
 * 历史实现用的是 `base64(姓名 + '_f'/'_p')` —— 确定性派生，任何人算出
 * base64 就能遍历全站记录。改为 64 位随机十六进制：不可预测、不会撞主键。
 * 老记录仍可读（路由只做格式校验）。
 */
function createNameId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

// ───────────────────────── 拼音/声调小工具 ─────────────────────────

const TONE_MARK_TO_NUMBER: Record<string, number> = {
  ā: 1, á: 2, ǎ: 3, à: 4,
  ē: 1, é: 2, ě: 3, è: 4,
  ī: 1, í: 2, ǐ: 3, ì: 4,
  ō: 1, ó: 2, ǒ: 3, ò: 4,
  ū: 1, ú: 2, ǔ: 3, ù: 4,
  ǖ: 1, ǘ: 2, ǚ: 3, ǜ: 4,
};

const TONE_MARK_TO_BASE: Record<string, string> = {
  ā: 'a', á: 'a', ǎ: 'a', à: 'a',
  ē: 'e', é: 'e', ě: 'e', è: 'e',
  ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
  ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
  ǖ: 'ü', ǘ: 'ü', ǚ: 'ü', ǜ: 'ü',
};

/** 声调 1-4；查不到返回 0（轻声/未知） */
export function getToneNumber(pinyin: string): number {
  for (const ch of pinyin) {
    const tone = TONE_MARK_TO_NUMBER[ch];
    if (tone) return tone;
  }
  return 0;
}

/** 去声调、转小写，用来比较「是不是同一个音节」 */
export function stripTone(pinyin: string): string {
  let out = '';
  for (const ch of pinyin.toLowerCase()) {
    out += TONE_MARK_TO_BASE[ch] ?? ch;
  }
  return out;
}

/** 拼音首字母（去声调后取第一个字符，如 ān → a） */
export function pinyinInitial(pinyin: string): string {
  return stripTone(pinyin)[0] ?? '';
}

// ───────────────────────── 英文名解析/呼应 ─────────────────────────

/** 拆英文名：支持 "Mary Jane Watson" 与 "Watson, Mary Jane"；单个词按名处理 */
export function parseEnglishName(raw?: string): { given: string[]; surname?: string } {
  if (!raw) return { given: [] };
  const trimmed = raw.trim();
  if (!trimmed) return { given: [] };

  let tokens: string[];
  if (trimmed.includes(',')) {
    const parts = trimmed.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length < 2) {
      tokens = parts;
    } else {
      const [last, ...rest] = parts;
      tokens = [...rest, last];
    }
  } else {
    tokens = trimmed.split(/\s+/).filter(Boolean);
  }

  const normalized = tokens
    .flatMap((t) => t.split(/\s+/))
    .filter(Boolean)
    .map((t) => t.toLowerCase().replace(/[^a-z]/g, ''))
    .filter(Boolean);
  if (normalized.length === 0) return { given: [] };
  if (normalized.length === 1) return { given: [normalized[0]] };
  return { given: normalized.slice(0, -1), surname: normalized[normalized.length - 1] };
}

function resolveEnglishSurname(
  surname?: string
): { english: string; chinese: string; basis: EnglishNameBasis | 'initial' } | undefined {
  if (!surname) return undefined;
  const direct = ENGLISH_SURNAMES[surname];
  if (direct) return { english: surname, ...direct };

  // 词典里没有：按罗马化首字母找同首字母的中文姓（明确标成 initial，不冒充音译）
  const initial = surname[0]?.toUpperCase();
  if (!initial) return undefined;
  const match = SURNAMES.find((s) => stripTone(s.pinyin)[0]?.toUpperCase() === initial);
  if (!match) return undefined;
  return { english: surname, chinese: match.character, basis: 'initial' };
}

// ───────────────────────── 阴阳（真实笔画） ─────────────────────────

/**
 * 阴阳口径：只统计「名」的用字（数据里只有用字有真实笔画数），
 * 奇数笔画为阳、偶数笔画为阴。返回阳的百分比。
 * 不再使用 charCode 取模——那个算法与笔画无关，却被当作「energy ratio」售卖。
 */
export function calculateYangPercentage(givenName: GivenNameChar[]): number {
  if (givenName.length === 0) return 50;
  const yang = givenName.filter((c) => c.strokeCount % 2 === 1).length;
  return Math.round((yang / givenName.length) * 100);
}

/** 名字最接近的目标阳数比：偏阳=全阳(100)、平衡=50、偏阴=全阴(0) */
function yinyangTarget(preference: NameInput['yinyangPreference']): number | null {
  if (!preference || preference === 'none') return null;
  if (preference === 'balanced') return 50;
  return preference === 'yang' ? 100 : 0;
}

// ───────────────────────── 选字 ─────────────────────────

interface EchoContext {
  initials: string[];
  categories: Set<string>;
}

function filterChars(
  input: NameInput,
  dropped: ReadonlySet<RelaxedFilter>
): GivenNameChar[] {
  return GIVEN_NAME_CHARS.filter((char) => {
    if (char.gender !== 'neutral' && char.gender !== input.gender) return false;

    if (!dropped.has('categories') && input.categories.length > 0) {
      if (!input.categories.some((cat) => char.categories.includes(cat))) return false;
    }

    if (
      !dropped.has('wuxing') &&
      input.wuxingPreference &&
      input.wuxingPreference !== 'none'
    ) {
      if (char.element !== input.wuxingPreference) return false;
    }

    if (
      !dropped.has('style') &&
      input.nameStyles &&
      input.nameStyles.length > 0
    ) {
      if (!input.nameStyles.some((st) => char.nameStyles.includes(st))) return false;
    }

    return true;
  });
}

function isAcceptableGivenName(given: GivenNameChar[], surname: Surname): boolean {
  // 同字（含与姓同字）
  const seen = new Set<string>();
  for (const c of given) {
    if (c.character === surname.character || seen.has(c.character)) return false;
    seen.add(c.character);
  }
  // 同音节（丽/莉 这种连读成 li li）
  const syllables = given.map((c) => stripTone(c.pinyin));
  if (new Set(syllables).size !== syllables.length) return false;
  // 谐音黑名单（全名连读）
  const full = stripTone(surname.pinyin) + syllables.join('');
  if (HOMOPHONE_BLACKLIST.has(full)) return false;
  return true;
}

function scoreGivenName(
  given: GivenNameChar[],
  surname: Surname,
  echo: EchoContext
): number {
  let score = 0;

  // 声调格局：避免全同调，尤其避开两个字都是四声
  const tones = [getToneNumber(surname.pinyin), ...given.map((c) => getToneNumber(c.pinyin))]
    .filter((t) => t > 0);
  if (tones.length >= 2) {
    if (new Set(tones).size >= 2) score += 1;
    if (tones.every((t) => t === tones[0])) score -= 3;
  }
  if (given.length === 2) {
    const t1 = getToneNumber(given[0].pinyin);
    const t2 = getToneNumber(given[1].pinyin);
    if (t1 > 0 && t2 > 0 && t1 === t2) score -= 2;
  }

  // 与姓同音节读起来单调，但不至于出错，只略减
  if (stripTone(given[0].pinyin) === stripTone(surname.pinyin)) score -= 1;

  // 英文名呼应（优先池已做选择，这里给命中再加权，便于在 40 组候选里排前）
  for (const c of given) {
    if (echo.initials.includes(pinyinInitial(c.pinyin))) score += 2;
    if (c.categories.some((cat) => echo.categories.has(cat))) score += 1;
  }

  return score;
}

function pickGivenName(
  pool: GivenNameChar[],
  surname: Surname,
  preference: NameInput['yinyangPreference'],
  echo: EchoContext
): { givenName: GivenNameChar[]; fullName: string; yangPercentage: number; satisfied: boolean } {
  const target = yinyangTarget(preference);
  const SAMPLES = 60;

  // 英文名首字母 → 同拼音首字母的候选；英文名含义 → 对应类别候选。
  // 优先池为空就退回全池，绝不因为英文名把候选饿死。
  const initialPool = echo.initials.length
    ? pool.filter((c) => echo.initials.includes(pinyinInitial(c.pinyin)))
    : [];
  const categoryPool = echo.categories.size
    ? pool.filter((c) => c.categories.some((cat) => echo.categories.has(cat)))
    : [];
  const firstPool = initialPool.length > 0 ? initialPool : categoryPool.length > 0 ? categoryPool : pool;

  const secondInitials = echo.initials.slice(1);
  const secondInitialPool = secondInitials.length > 0
    ? pool.filter((c) => secondInitials.includes(pinyinInitial(c.pinyin)))
    : [];
  const secondPool = secondInitialPool.length > 0
    ? secondInitialPool
    : categoryPool.length > 0
      ? categoryPool
      : pool;

  let best: { givenName: GivenNameChar[]; yangPercentage: number } | null = null;
  let bestDiff = Infinity;
  let bestScore = -Infinity;

  const makeCandidate = (): GivenNameChar[] | null => {
    const length = pool.length < 2 ? 1 : Math.random() > 0.15 ? 2 : 1;
    const given: GivenNameChar[] = [firstPool[Math.floor(Math.random() * firstPool.length)]];
    if (length === 2) {
      given.push(secondPool[Math.floor(Math.random() * secondPool.length)]);
    }
    if (!given.every(Boolean)) return null;
    if (!isAcceptableGivenName(given, surname)) return null;
    return given;
  };

  for (let attempt = 0; attempt < SAMPLES; attempt++) {
    const givenName = makeCandidate();
    if (!givenName) continue;

    const yangPercentage = calculateYangPercentage(givenName);
    const diff = target === null ? 0 : Math.abs(yangPercentage - target);
    const score = scoreGivenName(givenName, surname, echo);

    if (
      diff < bestDiff ||
      (diff === bestDiff && score >= bestScore) ||
      best === null
    ) {
      best = { givenName, yangPercentage };
      bestDiff = diff;
      bestScore = score;
    }
  }

  // 兜底：候选池只有 1 个可用字，或所有 2 字组合都撞了规则 → 用单字
  if (!best) {
    const single = pool[Math.floor(Math.random() * pool.length)];
    best = {
      givenName: [single],
      yangPercentage: calculateYangPercentage([single]),
    };
    bestDiff = target === null ? 0 : Math.abs(best.yangPercentage - target);
  }

  const fullName = surname.character + best.givenName.map((c) => c.character).join('');
  return {
    givenName: best.givenName,
    fullName,
    yangPercentage: best.yangPercentage,
    satisfied: target === null || bestDiff === 0,
  };
}

// ───────────────────────── 生成入口 ─────────────────────────

export function generateNames(input: NameInput): GeneratedName[] {
  const count = normalizeCount(input.count);
  const results: GeneratedName[] = [];

  // 英文名解析一次，整批共用同一套呼应配置
  const parsedEnglish = parseEnglishName(input.englishName);
  const echoSurname = resolveEnglishSurname(parsedEnglish.surname);
  const givenInitials = Array.from(
    new Set(parsedEnglish.given.map((g) => g[0]).filter((c): c is string => Boolean(c)))
  );
  const meaningCategories = Array.from(
    new Set(parsedEnglish.given.flatMap((g) => ENGLISH_GIVEN_CATEGORIES[g] ?? []))
  );
  const echo: EchoContext = { initials: givenInitials, categories: new Set(meaningCategories) };

  // 用户输入了合法自定义姓氏时，英文姓氏不再改姓（自定义优先）
  const hasCustomSurname = Boolean(input.customSurname && CHINESE_SURNAMES.has(input.customSurname));
  const echoSurnameChoice =
    echoSurname && !hasCustomSurname
      ? SURNAMES.find((s) => s.character === echoSurname.chinese)
      : undefined;

  // 1. 候选池：逐级放宽并记录
  const requested = {
    categories: input.categories.length > 0,
    style: Boolean(input.nameStyles && input.nameStyles.length > 0),
    wuxing: Boolean(input.wuxingPreference && input.wuxingPreference !== 'none'),
  };
  const dropped = new Set<RelaxedFilter>();
  let possibleChars = filterChars(input, dropped);

  for (const key of ['categories', 'style', 'wuxing'] as const) {
    if (possibleChars.length > 0) break;
    if (!requested[key]) continue;
    dropped.add(key);
    possibleChars = filterChars(input, dropped);
  }

  // 最后兜底只看性别（与旧行为一致）
  if (possibleChars.length === 0) {
    possibleChars = GIVEN_NAME_CHARS.filter(
      (char) => char.gender === 'neutral' || char.gender === input.gender
    );
  }

  const relaxedFilters = [...dropped];

  for (let i = 0; i < count; i++) {
    // 2. 姓氏 —— 自定义 > 英文名呼应 > 随机
    let surname: Surname;
    if (hasCustomSurname && input.customSurname) {
      const detailed = SURNAMES.find((s) => s.character === input.customSurname);
      if (detailed) {
        surname = detailed;
      } else {
        // 扩展姓氏: 构造简化对象。
        //
        // 拼音优先取姓氏专用表 SURNAME_PINYIN，其次才是通用 PINYIN_MAP——
        // 后者存的是常用读音，与姓氏读音冲突的字不少（单 dān/Shàn、
        // 解 jiě/Xiè、仇 chóu/Qiú、查 chá/Zhā、区 qū/Ōu…）。
        // 两边都查不到时留空串，由 getFullPinyin 决定降级方式，**绝不写入汉字**
        // （旧实现会把「方」当拼音拼进结果：「方 Mínghuá」）。
        const toned =
          SURNAME_PINYIN[input.customSurname] ??
          (getPinyinWithTone(input.customSurname) !== input.customSurname
            ? getPinyinWithTone(input.customSurname)
            : '');
        surname = {
          character: input.customSurname,
          pinyin: toned,
          meaning: '',
          origin: '',
        };
      }
    } else if (echoSurnameChoice) {
      surname = echoSurnameChoice;
    } else {
      const surnameIndex = Math.floor(Math.random() * SURNAMES.length);
      surname = SURNAMES[surnameIndex];
    }

    // 3. 名 —— 阴阳偏好用「最接近」而不是「撞到为止」
    const picked = pickGivenName(possibleChars, surname, input.yinyangPreference, echo);
    const { givenName, fullName, satisfied: yinyangSatisfied } = picked;

    const pinyin = getFullPinyin(fullName, surname.pinyin);

    // 4. 寓意（保持旧字段兼容；本地化渲染由结果页用结构化字段完成）
    const meaning = getFormattedMeaning(surname, givenName);

    // 5. 历史人物
    const relatedFigures: HistoricalFigure[] = [];

    // 同姓人物不止一位时在池内随机取，而不是永远取列表第一位
    // （旧实现让「同姓」确定性过强，复姓/同字不同姓也会误配）。
    const surnameMatches = HISTORICAL_FIGURES.filter((fig) => fig.name.startsWith(surname.character));
    const surnameMatch =
      surnameMatches.length > 0
        ? surnameMatches[Math.floor(Math.random() * surnameMatches.length)]
        : undefined;
    if (surnameMatch) {
      relatedFigures.push(surnameMatch);
    }

    const givenNameMatches = HISTORICAL_FIGURES.filter(
      (fig) =>
        (!surnameMatch || fig.name !== surnameMatch.name) &&
        givenName.some((char) => fig.relatedChars.includes(char.character))
    );
    const givenNameMatch =
      givenNameMatches.length > 0
        ? givenNameMatches[Math.floor(Math.random() * givenNameMatches.length)]
        : undefined;
    if (givenNameMatch) {
      relatedFigures.push(givenNameMatch);
    }

    // 6. 文化注记（英文整句，保持 API 兼容）
    const categoriesMention = Array.from(new Set(givenName.flatMap((c) => c.categories))).join(', ');
    const culturalNote = `This name reflects values of ${categoriesMention}. The elements represented are ${givenName.map((c) => c.element).join(' and ')}.`;

    // 7. 不可枚举 ID
    const id = createNameId();

    // 8. 英文名呼应实际用到了什么（没用到就不写，避免暗示）
    const echoResult: EnglishEcho = {};
    if (echoSurname && echoSurnameChoice && !hasCustomSurname) {
      echoResult.surname = {
        english: echoSurname.english,
        chinese: echoSurnameChoice.character,
        basis: echoSurname.basis,
      };
    }
    const initialsHit: Array<{ letter: string; chars: string[] }> = [];
    for (const letter of givenInitials) {
      const chars = Array.from(
        new Set(
          givenName
            .filter((c) => pinyinInitial(c.pinyin) === letter)
            .map((c) => c.character)
        )
      );
      if (chars.length > 0) initialsHit.push({ letter, chars });
    }
    if (initialsHit.length > 0) echoResult.givenInitials = initialsHit;

    const usedCategories = Array.from(
      new Set(
        givenName.flatMap((c) => c.categories.filter((cat) => echo.categories.has(cat)))
      )
    );
    if (usedCategories.length > 0) echoResult.meaningCategories = usedCategories;

    const hasEcho =
      echoResult.surname ||
      echoResult.givenInitials ||
      echoResult.meaningCategories;

    results.push({
      id,
      surname,
      givenName,
      fullName,
      pinyin,
      meaning,
      culturalNote,
      historicalFigures: relatedFigures.length > 0 ? relatedFigures : undefined,
      birthDate: input.birthDate,
      ...(input.yinyangPreference && input.yinyangPreference !== 'none' && !yinyangSatisfied
        ? { yinyangSatisfied: false }
        : {}),
      ...(relaxedFilters.length > 0 ? { relaxedFilters } : {}),
      ...(hasEcho ? { englishEcho: echoResult } : {}),
    });
  }

  return results;
}

export function getPoeticPhrase(meaningStr: string): string[] {
  const phrases: string[] = [];
  const m = (meaningStr || '').toLowerCase();

  // 精准匹配意境词 (建立字义到东方诗意英文的意境映射词典)
  if (m.includes('contain') || m.includes('inclusive')) phrases.push('embracing all with grace');
  if (m.includes('cultured') || m.includes('refined') || m.includes('elegance')) phrases.push('carrying yourself with quiet refinement');
  if (m.includes('harvest')) phrases.push("cultivating wisdom through life's harvests");
  if (m.includes('dynasty name') || m.includes('qin')) phrases.push('the breadth and depth of the Qin land');
  if (m.includes('wisdom') || m.includes('intelligence') || m.includes('wise') || m.includes('astute') || m.includes('wit')) {
    phrases.push('navigating the world with profound wisdom');
  }
  if (m.includes('bright') || m.includes('clear') || m.includes('enlightened') || m.includes('shine') || m.includes('shining')) {
    phrases.push('shining with a bright and radiant spirit');
  }
  if (m.includes('think') || m.includes('contemplate')) phrases.push('contemplating the deep truths of life');
  if (m.includes('brave') || m.includes('courage') || m.includes('bold') || m.includes('resolute') || m.includes('determined')) {
    phrases.push('standing firm with brave and unyielding courage');
  }
  if (m.includes('beautiful') || m.includes('beauty') || m.includes('pretty') || m.includes('gorgeous')) {
    phrases.push('radiating inner beauty and grace');
  }
  if (m.includes('strong') || m.includes('firm') || m.includes('power') || m.includes('might')) {
    phrases.push('moving forward with strength and resolve');
  }
  if (m.includes('gentle') || m.includes('kind') || m.includes('pure') || m.includes('tranquil')) {
    phrases.push('treating the world with gentle kindness');
  }
  if (m.includes('morning') || m.includes('celestial') || m.includes('sun') || m.includes('dawn')) {
    phrases.push('bringing the brightness of a new dawn');
  }
  if (m.includes('happy') || m.includes('fortune') || m.includes('joy') || m.includes('luck') || m.includes('prosperity')) {
    phrases.push('filling your path with joy and abundant fortune');
  }
  if (m.includes('broad') || m.includes('extensive') || m.includes('vast') || m.includes('learned')) {
    phrases.push('possessing a broad and open mind');
  }
  if (m.includes('soar') || m.includes('fly') || m.includes('high') || m.includes('aloft')) {
    phrases.push('soaring high to reach your dreams');
  }
  if (m.includes('peace') || m.includes('calm') || m.includes('quiet') || m.includes('serene')) {
    phrases.push('dwelling in deep and serene peace');
  }
  if (m.includes('river') || m.includes('water') || m.includes('rain') || m.includes('lake') || m.includes('stream')) {
    phrases.push('flowing smoothly like gentle waters');
  }
  if (m.includes('forest') || m.includes('wood') || m.includes('tree') || m.includes('bamboo')) {
    phrases.push('standing tall like a strong forest tree');
  }
  if (m.includes('gold') || m.includes('metal') || m.includes('noble')) {
    phrases.push('gleaming with noble and timeless value');
  }
  if (m.includes('fire') || m.includes('passion') || m.includes('warmth')) {
    phrases.push('burning with a bright and warm passion');
  }
  if (m.includes('earth') || m.includes('stone') || m.includes('grounded')) {
    phrases.push('remaining grounded and steadfast like the earth');
  }

  return phrases;
}

export function getFormattedMeaning(surname: Surname, givenName: GivenNameChar[]): string {
  const surnameChar = surname?.character || '';
  const surnameMeaning = surname?.meaning || '';

  // 1. 匹配姓氏的诗意意境
  let poeticFam = '';
  if (surnameChar === '秦') {
    poeticFam = 'the breadth and depth of the Qin land';
  } else {
    const cleanFam = surnameMeaning.split(';')[0].replace(/\(.*?\)/g, '').trim();
    poeticFam = `the legacy of ${cleanFam || surnameChar}`;
  }

  // 匹配姓氏的第二个词（如 harvest 匹配为 "cultivating wisdom through life's harvests"）
  let famWord2 = 'walking your path with noble honor';
  if (surnameMeaning.toLowerCase().includes('harvest')) {
    famWord2 = "cultivating wisdom through life's harvests";
  }

  // 2. 匹配名字字的诗意意境
  const givenPhrases: string[] = [];
  givenName.forEach((char) => {
    const matches = getPoeticPhrase(char.meaning || '');
    givenPhrases.push(...matches);
  });

  // 如果匹配出来的短语太少，基于 categories 或 element 兜底产生诗意词
  if (givenPhrases.length < 2) {
    givenName.forEach((char) => {
      const cleanM = (char.meaning || '').split(';')[0].replace(/\(.*?\)/g, '').trim().toLowerCase();
      if (cleanM && !givenPhrases.includes(`embodying the qualities of ${cleanM}`)) {
        givenPhrases.push(`embodying the qualities of ${cleanM}`);
      }
    });
  }

  // 确保至少有两个短语以完成句式平衡
  if (givenPhrases.length < 2) {
    givenPhrases.push('living with peace and harmony');
  }

  const givenWord1 = givenPhrases[0];
  const givenWord2 = givenPhrases[1];

  // 拼装连贯、富有诗意与贴切美好寄托的国风英文祝词
  return `May you embody ${poeticFam}—${givenWord1}, ${famWord2}, and ${givenWord2}.`;
}
