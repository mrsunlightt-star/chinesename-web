#!/usr/bin/env node
/**
 * i18n 键集合一致性检查。
 *
 * 为什么需要它：next-intl 在缺键时不会构建失败，只在运行时打印一行
 * MISSING_MESSAGE，用户看到的就是原始 key（`result.deleteConfirm`）。
 * 之前 `result.premium.downloadError` / `downloadIOSHint` 就是这样漏掉的
 * ——代码里写了 `t('...')`，11 份 JSON 里一个都没有，直到人工 grep 才发现。
 *
 * 规则：以 en.json 为基准，其余 10 个语种必须键集合完全相同。
 * 缺键 → 退出码 1（CI 失败）；多余键 → 只警告（通常是废弃文案，不影响运行）。
 *
 * 用法：node scripts/check-i18n-keys.mjs
 */

import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MESSAGES_DIR = join(ROOT, 'messages');
const BASE_LOCALE = 'en';

/** 把嵌套对象摊平成 `a.b.c` 形式的键集合 */
function flatten(obj, prefix = '', out = new Set()) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      flatten(value, path, out);
    } else {
      out.add(path);
    }
  }
  return out;
}

const files = readdirSync(MESSAGES_DIR)
  .filter((f) => f.endsWith('.json'))
  .sort();

const basePath = join(MESSAGES_DIR, `${BASE_LOCALE}.json`);
const baseKeys = flatten(JSON.parse(readFileSync(basePath, 'utf8')));

let failed = false;

for (const file of files) {
  const locale = file.replace(/\.json$/, '');
  if (locale === BASE_LOCALE) continue;

  const keys = flatten(JSON.parse(readFileSync(join(MESSAGES_DIR, file), 'utf8')));

  const missing = [...baseKeys].filter((k) => !keys.has(k));
  const extra = [...keys].filter((k) => !baseKeys.has(k));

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
}

if (failed) {
  console.error('\ni18n key parity check FAILED');
  process.exit(1);
}

console.log(`✓ i18n key parity OK — ${baseKeys.size} keys × ${files.length} locales`);
