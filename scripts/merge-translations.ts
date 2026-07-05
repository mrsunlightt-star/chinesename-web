/**
 * 翻译合并脚本
 *
 * 将 scripts/translations/{locale}.json 中的翻译数据合并到 messages/{locale}.json 中，
 * 在顶层添加 surnames / givenNames / figures 三个键。
 *
 * 运行方式：npx tsx scripts/merge-translations.ts
 */

import * as fs from 'fs';
import * as path from 'path';

const LOCALES = ['en', 'es', 'pt-BR', 'de', 'fr', 'ru', 'ko', 'ja', 'lo', 'th', 'ms'];

const projectRoot = path.resolve(__dirname, '..');

for (const locale of LOCALES) {
  const messagesPath = path.join(projectRoot, 'messages', `${locale}.json`);
  const translationsPath = path.join(projectRoot, 'scripts', 'translations', `${locale}.json`);

  const messages = JSON.parse(fs.readFileSync(messagesPath, 'utf-8'));
  const translations = JSON.parse(fs.readFileSync(translationsPath, 'utf-8'));

  // 合并：在 messages 顶层添加 surnames / givenNames / figures
  messages.surnames = translations.surnames;
  messages.givenNames = translations.givenNames;
  messages.figures = translations.figures;

  fs.writeFileSync(messagesPath, JSON.stringify(messages, null, 2) + '\n');

  const size = fs.statSync(messagesPath).size;
  console.log(`✅ messages/${locale}.json — ${(size / 1024).toFixed(0)}KB`);
}

console.log('\n🎉 Merge complete!');
