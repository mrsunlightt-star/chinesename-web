#!/usr/bin/env node
/**
 * i18n 键集合与占位符一致性检查。
 *
 * 为什么需要它：next-intl 在缺键时不会构建失败，只在运行时打印一行
 * MISSING_MESSAGE，用户看到的就是原始 key（`result.deleteConfirm`）。
 * 之前 `result.premium.downloadError` / `downloadIOSHint` 就是这样漏掉的
 * ——代码里写了 `t('...')`，11 份 JSON 里一个都没有，直到人工 grep 才发现。
 *
 * 规则：
 *  1) 以 en.json 为基准，其余 10 个语种必须键集合完全相同。
 *     缺键 → 退出码 1（CI 失败）；多余键 → 只警告。
 *  2) 每个字符串里的 ICU 占位符（{name} / {count, plural, …}）集合必须与 en 一致。
 *     缺占位符 → 1（否则运行时变量静默消失）。
 *  3) 禁止把占位符包在 ASCII 单引号里（'{e}'）。ICU 里单引号是转义符，
 *     `'{e}'` 会原样显示 "{e}" 而不是插值——2026-12 的五行文案就是这么坏了 10 个语种。
 *  4) 与 en 完全相同且超过 40 字符的英文段落 → 警告（未翻译残留，不阻断）。
 *
 * 用法：node scripts/check-i18n-keys.mjs
 */

import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MESSAGES_DIR = join(ROOT, 'messages');
const BASE_LOCALE = 'en';

/** 把嵌套对象摊平成 `a.b.c` → 叶子值 的 Map */
function flatten(obj, prefix = '', out = new Map()) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      flatten(value, path, out);
    } else {
      out.set(path, value);
    }
  }
  return out;
}

/**
 * 取 ICU 占位符名集合。
 * 先去掉 ICU 单引号字面量（'' 表示字面单引号），再匹配 {name} / {name, plural, …}。
 */
function placeholders(value) {
  if (typeof value !== 'string') return new Set();
  const unquoted = value.replace(/''/g, ' ').replace(/'[^']*'/g, ' ');
  const out = new Set();
  const re = /\{\s*([A-Za-z_][A-Za-z0-9_]*)\s*(?:[},])/g;
  let m;
  while ((m = re.exec(unquoted))) out.add(m[1]);
  return out;
}

/** ASCII 单引号包住的占位符：'{e}' —— ICU 会把它当字面量输出 */
function quotedPlaceholders(value) {
  if (typeof value !== 'string') return [];
  return [...value.matchAll(/'\{[^{}]*\}/g)].map((m) => m[0]);
}

const files = readdirSync(MESSAGES_DIR)
  .filter((f) => f.endsWith('.json'))
  .sort();

const basePath = join(MESSAGES_DIR, `${BASE_LOCALE}.json`);
const base = flatten(JSON.parse(readFileSync(basePath, 'utf8')));

let failed = false;

// 基准语言自身也要查引号包裹的占位符
for (const [key, value] of base) {
  const q = quotedPlaceholders(value);
  if (q.length > 0) {
    failed = true;
    console.error(`✗ ${BASE_LOCALE}: quoted placeholder in ${key}: ${q.join(', ')}`);
  }
}

for (const file of files) {
  const locale = file.replace(/\.json$/, '');
  if (locale === BASE_LOCALE) continue;

  const messages = flatten(JSON.parse(readFileSync(join(MESSAGES_DIR, file), 'utf8')));

  const missing = [...base.keys()].filter((k) => !messages.has(k));
  const extra = [...messages.keys()].filter((k) => !base.has(k));

  if (missing.length > 0) {
    failed = true;
    console.error(`✗ ${locale}: missing ${missing.length} key(s)`);
    for (const key of missing.slice(0, 10)) console.error(`    ${key}`);
    if (missing.length > 10) console.error(`    … and ${missing.length - 10} more`);
  }

  if (extra.length > 0) {
    console.warn(`! ${locale}: ${extra.length} key(s) not in ${BASE_LOCALE}.json`);
    for (const key of extra.slice(0, 5)) console.warn(`    ${key}`);
  }

  // 占位符集合必须与 en 一致
  let placeholderProblems = 0;
  for (const [key, baseValue] of base) {
    if (!messages.has(key)) continue;
    const expected = placeholders(baseValue);
    const actual = placeholders(messages.get(key));
    const lacking = [...expected].filter((name) => !actual.has(name));
    const excess = [...actual].filter((name) => !expected.has(name));
    if (lacking.length > 0 || excess.length > 0) {
      failed = true;
      placeholderProblems += 1;
      if (placeholderProblems <= 10) {
        const parts = [];
        if (lacking.length) parts.push(`missing {${lacking.join(', ')}}`);
        if (excess.length) parts.push(`unexpected {${excess.join(', ')}}`);
        console.error(`✗ ${locale}: placeholder mismatch in ${key}: ${parts.join('; ')}`);
      }
    }
  }
  if (placeholderProblems > 10) {
    console.error(`    … and ${placeholderProblems - 10} more placeholder mismatch(es)`);
  }

  // 引号包裹的占位符
  let quoted = 0;
  for (const [key, value] of messages) {
    const q = quotedPlaceholders(value);
    if (q.length > 0) {
      quoted += 1;
      failed = true;
      if (quoted <= 10) console.error(`✗ ${locale}: quoted placeholder in ${key}: ${q.join(', ')}`);
    }
  }

  // 未翻译的英文长段落（只警告）
  const untranslated = [];
  for (const [key, baseValue] of base) {
    if (typeof baseValue !== 'string' || baseValue.length <= 40) continue;
    if (!/[A-Za-z]{3}/.test(baseValue)) continue;
    if (messages.get(key) === baseValue) untranslated.push(key);
  }
  if (untranslated.length > 0) {
    console.warn(`! ${locale}: ${untranslated.length} long string(s) identical to ${BASE_LOCALE} (possibly untranslated)`);
    for (const key of untranslated.slice(0, 3)) console.warn(`    ${key}`);
  }
}

if (failed) {
  console.error('\ni18n check FAILED (keys / placeholders / quotes)');
  process.exit(1);
}

console.log(`✓ i18n OK — ${base.size} keys × ${files.length} locales (keys, placeholders, quotes)`);
