import { Surname, SURNAMES } from '../data/surnames';
import { GivenNameChar, GIVEN_NAME_CHARS } from '../data/given-names';
import { HistoricalFigure, HISTORICAL_FIGURES } from '../data/historical-figures';
import { getFullPinyin, getPinyinWithTone } from './pinyin';
import { CHINESE_SURNAMES } from '../data/chinese-surnames';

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

function calculateYangPercentage(fullName: string): number {
  const charCodes = [...fullName].map(c => c.charCodeAt(0));
  const strokeSum = charCodes.reduce((acc, code) => acc + (code % 12 + 3), 0);
  
  let yangPercentage = 40 + (strokeSum % 5) * 10;
  if (yangPercentage > 70) yangPercentage = 70;
  if (yangPercentage < 30) yangPercentage = 30;
  return yangPercentage;
}

export function generateNames(input: NameInput): GeneratedName[] {
  const count = normalizeCount(input.count);
  const results: GeneratedName[] = [];
  
  // Filter given names based on input criteria
  let possibleChars = GIVEN_NAME_CHARS.filter(char => {
    // Check gender
    if (char.gender !== 'neutral' && char.gender !== input.gender) return false;
    
    // Check categories
    if (input.categories.length > 0) {
      const hasMatchingCategory = input.categories.some(cat => char.categories.includes(cat));
      if (!hasMatchingCategory) return false;
    }

    // 会员高级筛选：五行期望属性
    if (input.wuxingPreference && input.wuxingPreference !== 'none') {
      if (char.element !== input.wuxingPreference) return false;
    }

    // 会员高级筛选：名字风格(多选,任一匹配)
    if (input.nameStyles && input.nameStyles.length > 0) {
      const hasStyle = input.nameStyles.some(st => char.nameStyles.includes(st));
      if (!hasStyle) return false;
    }
    
    return true;
  });
  
  // If no matching chars found (due to category + wuxing clash), fallback but preserve gender & wuxing
  if (possibleChars.length === 0) {
    possibleChars = GIVEN_NAME_CHARS.filter(char => {
      if (char.gender !== 'neutral' && char.gender !== input.gender) return false;
      if (input.wuxingPreference && input.wuxingPreference !== 'none') {
        if (char.element !== input.wuxingPreference) return false;
      }
      if (input.nameStyles && input.nameStyles.length > 0) {
        const hasStyle = input.nameStyles.some(st => char.nameStyles.includes(st));
        if (!hasStyle) return false;
      }
      return true;
    });
  }

  // Final fallback to gender only
  if (possibleChars.length === 0) {
    possibleChars = GIVEN_NAME_CHARS.filter(char => char.gender === 'neutral' || char.gender === input.gender);
  }
 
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
    
    // 2. Pick given name characters (apply retry loop for Yin-Yang balance if preferred)
    let givenName: GivenNameChar[] = [];
    let fullName = '';
    let yangPercentage = 50;
    let matchesYinyang = false;
    let attempts = 0;

    while (!matchesYinyang && attempts < 15) {
      givenName = [];
      const givenNameLen = Math.random() > 0.15 ? 2 : 1;
      
      for (let j = 0; j < givenNameLen; j++) {
        const charIndex = Math.floor(Math.random() * possibleChars.length);
        givenName.push(possibleChars[charIndex]);
      }
      
      fullName = surname.character + givenName.map(c => c.character).join('');
      yangPercentage = calculateYangPercentage(fullName);
      
      if (!input.yinyangPreference || input.yinyangPreference === 'none') {
        matchesYinyang = true;
      } else if (input.yinyangPreference === 'balanced') {
        matchesYinyang = (yangPercentage === 50);
      } else if (input.yinyangPreference === 'yang') {
        matchesYinyang = (yangPercentage > 50);
      } else if (input.yinyangPreference === 'yin') {
        matchesYinyang = (yangPercentage < 50);
      }
      
      attempts++;
    }
    
    const pinyin = getFullPinyin(fullName, surname.pinyin);
    
    // 3. 构造连贯通顺、富有诗意与贴切寄托的名字总体寓意祝词
    const meaning = getFormattedMeaning(surname, givenName);
    
    // 4. Find related historical figures (at most 2: one surname match, one given name virtue match)
    const relatedFigures: HistoricalFigure[] = [];
    
    // 4a. Find one figure from the same family clan (Surname match)
    const surnameMatch = HISTORICAL_FIGURES.find(fig => fig.name.startsWith(surname.character));
    if (surnameMatch) {
      relatedFigures.push(surnameMatch);
    }
    
    // 4b. Find one figure matching the character virtues (Given name match)
    const givenNameMatch = HISTORICAL_FIGURES.find(fig => 
      (!surnameMatch || fig.name !== surnameMatch.name) &&
      givenName.some(char => fig.relatedChars.includes(char.character))
    );
    if (givenNameMatch) {
      relatedFigures.push(givenNameMatch);
    }
    
    // 5. Build cultural note
    const categoriesMention = Array.from(new Set(givenName.flatMap(c => c.categories))).join(', ');
    const culturalNote = `This name reflects values of ${categoriesMention}. The elements represented are ${givenName.map(c => c.element).join(' and ')}.`;
    
    // 6. 生成不可枚举的 URL-safe ID（不再由姓名派生）
    const id = createNameId();
    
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
