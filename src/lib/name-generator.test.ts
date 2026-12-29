import { describe, it, expect } from 'vitest';
import {
  generateNames,
  calculateYangPercentage,
  getToneNumber,
  pinyinInitial,
  stripTone,
  parseEnglishName,
  normalizeCount,
  MAX_GENERATION_COUNT,
  type NameInput,
} from './name-generator';
import { HOMOPHONE_BLACKLIST } from '../data/name-homophones';

const base: NameInput = { gender: 'neutral', categories: [], count: 5 };

function many(overrides: Partial<NameInput> = {}, rounds = 12) {
  return Array.from({ length: rounds }, () => generateNames({ ...base, ...overrides })).flat();
}

describe('normalizeCount', () => {
  it('coerces strings and floats into 1..MAX', () => {
    expect(normalizeCount('5000')).toBe(MAX_GENERATION_COUNT);
    expect(normalizeCount('3.9')).toBe(3);
    expect(normalizeCount(undefined)).toBe(3);
    expect(normalizeCount(NaN)).toBe(3);
    expect(normalizeCount(0)).toBe(1);
    expect(normalizeCount(-2)).toBe(1);
  });
});

describe('pinyin helpers', () => {
  it('reads tone numbers from diacritics', () => {
    expect(getToneNumber('shì')).toBe(4);
    expect(getToneNumber('mā')).toBe(1);
    expect(getToneNumber('ma')).toBe(0);
  });

  it('strips tones and extracts initials', () => {
    expect(stripTone('Shì')).toBe('shi');
    expect(pinyinInitial('ān')).toBe('a');
    expect(pinyinInitial('Wáng')).toBe('w');
  });
});

describe('parsing the English name', () => {
  it('supports "Mary Jane Watson" and "Watson, Mary Jane"', () => {
    expect(parseEnglishName('Mary Jane Watson')).toEqual({ given: ['mary', 'jane'], surname: 'watson' });
    expect(parseEnglishName('Watson, Mary Jane')).toEqual({ given: ['mary', 'jane'], surname: 'watson' });
    expect(parseEnglishName('Alexander')).toEqual({ given: ['alexander'] });
    expect(parseEnglishName('  ')).toEqual({ given: [] });
  });
});

describe('name quality rules', () => {
  it('never repeats a character or syllable inside the given name', () => {
    for (const n of many()) {
      const chars = n.givenName.map((c) => c.character);
      expect(new Set(chars).size).toBe(chars.length);
      const syllables = n.givenName.map((c) => stripTone(c.pinyin));
      expect(new Set(syllables).size).toBe(syllables.length);
      expect(chars).not.toContain(n.surname.character);
    }
  });

  it('never produces a blacklisted homophone', () => {
    for (const n of many({ count: 5 }, 20)) {
      const full = stripTone(n.surname.pinyin) + n.givenName.map((c) => stripTone(c.pinyin)).join('');
      expect(HOMOPHONE_BLACKLIST.has(full)).toBe(false);
    }
  });

  it('gives every result 1 or 2 characters', () => {
    for (const n of many()) {
      expect([1, 2]).toContain(n.givenName.length);
    }
  });
});

describe('yin-yang uses real stroke parity', () => {
  it('is computable from strokeCount (odd = yang)', () => {
    const result = generateNames({ ...base, count: 1 });
    const n = result[0];
    const yang = n.givenName.filter((c) => c.strokeCount % 2 === 1).length;
    expect(calculateYangPercentage(n.givenName)).toBe(Math.round((yang / n.givenName.length) * 100));
  });

  it('honours the target when it reports the preference as satisfied', () => {
    const targets: Record<string, number> = { balanced: 50, yang: 100, yin: 0 };
    for (const [pref, target] of Object.entries(targets)) {
      for (const n of many({ yinyangPreference: pref as NameInput['yinyangPreference'] }, 6)) {
        if (n.yinyangSatisfied === false) continue;
        expect(calculateYangPercentage(n.givenName)).toBe(target);
      }
    }
  });
});

describe('filter relaxation is reported', () => {
  it('marks categories as relaxed when the combination has no candidates', () => {
    // male + wisdom + wood + airy is empty in the dataset
    const results = generateNames({
      gender: 'male',
      categories: ['wisdom'],
      wuxingPreference: 'wood',
      nameStyles: ['airy'],
      count: 3,
    });
    expect(results.length).toBe(3);
    for (const n of results) {
      expect(n.relaxedFilters).toContain('categories');
      expect(n.givenName.every((c) => c.element === 'wood')).toBe(true);
      expect(n.givenName.every((c) => c.nameStyles.includes('airy'))).toBe(true);
    }
  });

  it('reports nothing when no filter had to be dropped', () => {
    const [n] = generateNames({ ...base, count: 1 });
    expect(n.relaxedFilters).toBeUndefined();
  });
});

describe('English name participation', () => {
  it('maps White by meaning and Smith by initial letter', () => {
    const white = generateNames({ ...base, englishName: 'John White', count: 2 });
    expect(white.every((n) => n.fullName.startsWith('白'))).toBe(true);
    expect(white[0].englishEcho?.surname).toEqual({ english: 'white', chinese: '白', basis: 'meaning' });

    const smith = generateNames({ ...base, englishName: 'John Smith', count: 2 });
    expect(smith[0].englishEcho?.surname?.basis).toBe('initial');
    const echo = smith[0].englishEcho?.surname;
    expect(echo).toBeTruthy();
    expect(stripTone(smith[0].surname.pinyin)[0]).toBe('s');
  });

  it('echoes the given-name initial in the chosen characters', () => {
    const results = generateNames({ ...base, englishName: 'Alexander', count: 5 });
    for (const n of results) {
      const hit = n.englishEcho?.givenInitials?.find((h) => h.letter === 'a');
      expect(hit).toBeTruthy();
      expect(hit!.chars.length).toBeGreaterThan(0);
      expect(hit!.chars.every((ch) => n.givenName.some((c) => c.character === ch && pinyinInitial(c.pinyin) === 'a'))).toBe(true);
    }
  });

  it('does not claim an echo when there is none', () => {
    // "Ivan": no surname, starts with I — no given-name character has pinyin initial i,
    // and there is no meaning entry, so nothing should be claimed.
    const results = generateNames({ ...base, englishName: 'Ivan', count: 2 });
    // no surname mapping, and no English given-name entry → no echo claims
    expect(results[0].englishEcho).toBeUndefined();
  });
});
