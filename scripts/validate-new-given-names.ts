/**
 * 新名用字表校验工具
 *
 * 用途：在把新字合并进 GIVEN_NAME_CHARS 前，校验字表的质量：
 *   - 表内重复 / 与现有 186 字冲突
 *   - 拼音是否已覆盖（src/lib/pinyin.ts PINYIN_MAP）
 *   - 属性合法性（gender / element / categories 枚举）
 *
 * 用法：npx tsx scripts/validate-new-given-names.ts <新字表 JSON>
 * 新字表格式：[{ character, pinyin?, meaning, element, gender, categories[] }]
 */

import * as fs from 'fs';
import { GIVEN_NAME_CHARS } from '../src/data/given-names';

const VALID_GENDERS = ['male', 'female', 'neutral'] as const;
const VALID_ELEMENTS = ['wood', 'fire', 'earth', 'metal', 'water'] as const;
const VALID_CATEGORIES = [
  'wisdom', 'courage', 'beauty', 'nature', 'fortune',
  'strength', 'harmony', 'elegance', 'virtue', 'art',
] as const;

const inputPath = process.argv[2];
if (!inputPath) {
  console.error('用法: npx tsx scripts/validate-new-given-names.ts <新字表 JSON>');
  process.exit(1);
}

const newChars = JSON.parse(fs.readFileSync(inputPath, 'utf8')) as Array<{
  character: string;
  pinyin?: string;
  meaning: string;
  element: string;
  gender: string;
  categories: string[];
}>;

// 读拼音表（直接解析源文件，避免运行时依赖）
const pinyinSrc = fs.readFileSync('./src/lib/pinyin.ts', 'utf8');
const existingChars = new Set(GIVEN_NAME_CHARS.map(c => c.character));

let errors = 0;
const seen = new Set<string>();

for (const [i, c] of newChars.entries()) {
  const loc = `[${i}] ${c.character}`;
  const problems: string[] = [];

  if (!c.character || c.character.length !== 1) problems.push('character 必须为单字');
  if (seen.has(c.character)) problems.push('表内重复');
  if (existingChars.has(c.character)) problems.push('与现有字冲突');
  if (!c.meaning) problems.push('缺 meaning');

  if (c.gender && !(VALID_GENDERS as readonly string[]).includes(c.gender)) problems.push(`gender 非法: ${c.gender}`);
  if (c.element && !(VALID_ELEMENTS as readonly string[]).includes(c.element)) problems.push(`element 非法: ${c.element}`);
  for (const cat of c.categories ?? []) {
    if (!(VALID_CATEGORIES as readonly string[]).includes(cat)) problems.push(`category 非法: ${cat}`);
  }

  if (c.character && c.character.length === 1) {
    const hasPinyin = pinyinSrc.includes(`'${c.character}':`) || pinyinSrc.includes(`"${c.character}":`);
    if (!hasPinyin) problems.push('拼音表未覆盖(需手动加 PINYIN_MAP)');
  }

  if (problems.length) {
    errors++;
    console.log(`✗ ${loc}: ${problems.join('; ')}`);
  }
  if (c.character) seen.add(c.character);
}

// 统计新字分布（仅对属性合法的字）
const gender: Record<string, number> = {};
const element: Record<string, number> = {};
const category: Record<string, number> = {};
for (const c of newChars) {
  if ((VALID_GENDERS as readonly string[]).includes(c.gender)) gender[c.gender] = (gender[c.gender] || 0) + 1;
  if ((VALID_ELEMENTS as readonly string[]).includes(c.element)) element[c.element] = (element[c.element] || 0) + 1;
  for (const cat of c.categories ?? []) {
    if ((VALID_CATEGORIES as readonly string[]).includes(cat)) category[cat] = (category[cat] || 0) + 1;
  }
}

console.log(`\n新字表: ${newChars.length} 字, 校验错误: ${errors}`);
console.log('性别分布:', JSON.stringify(gender));
console.log('五行分布:', JSON.stringify(element));
console.log('分类分布:', JSON.stringify(category));
console.log('合计后(新+现有186):');
const mergeGender: Record<string, number> = { male: 84, female: 55, neutral: 47 };
for (const [k, v] of Object.entries(gender)) mergeGender[k] = (mergeGender[k] || 0) + v;
console.log('  性别:', JSON.stringify(mergeGender));
const mergeElement: Record<string, number> = { wood: 43, fire: 40, water: 40, metal: 36, earth: 27 };
for (const [k, v] of Object.entries(element)) mergeElement[k] = (mergeElement[k] || 0) + v;
console.log('  五行:', JSON.stringify(mergeElement));

if (errors) process.exit(1);
