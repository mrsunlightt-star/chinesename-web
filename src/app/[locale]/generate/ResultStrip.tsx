'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import type { GeneratedName } from '@/lib/name-generator';
import styles from './page.module.css';

type MeaningMap = Record<string, { meaning?: string } | undefined>;

interface ResultStripProps {
  data: GeneratedName;
  onAgain: () => void;
  onViewMeaning: () => void;
}

function titleCase(p: string) {
  if (!p) return p;
  return p.charAt(0).toUpperCase() + p.slice(1);
}

/**
 * 落印后的结果条：名字大字 + 拼音 + 逐字释义小卡 + 两个去处。
 * “查看完整释义”进入现有结果页；“再请先生赐一个”回表单（保留已填内容）。
 */
export default function ResultStrip({ data, onAgain, onViewMeaning }: ResultStripProps) {
  const t = useTranslations('generator');
  const tAll = useTranslations();
  const headingRef = useRef<HTMLHeadingElement>(null);

  const surnamesTr = (tAll.raw('surnames') ?? {}) as MeaningMap;
  const givenNamesTr = (tAll.raw('givenNames') ?? {}) as MeaningMap;

  useEffect(() => {
    // 落印即揭晓：把焦点交给结果标题，读屏立刻播报，键盘也能直接操作两个按钮。
    headingRef.current?.focus({ preventScroll: false });
  }, [data.id]);

  const chars = [
    {
      character: data.surname.character,
      pinyin: data.surname.pinyin,
      meaning: surnamesTr[data.surname.character]?.meaning || data.surname.meaning,
    },
    ...data.givenName.map(g => ({
      character: g.character,
      pinyin: g.pinyin,
      meaning: givenNamesTr[g.character]?.meaning || g.meaning,
    })),
  ];

  const pinyin = [
    data.surname.pinyin,
    ...data.givenName.map(g => titleCase(g.pinyin)),
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={styles.resultStrip} aria-labelledby="baimiao-result-title">
      <div className={styles.resultInner}>
        <div className={styles.resultHeading}>
          <h2
            id="baimiao-result-title"
            ref={headingRef}
            tabIndex={-1}
            className={styles.resultName}
            lang="zh"
          >
            {data.fullName}
          </h2>
          {pinyin && <p className={styles.resultPinyin}>{pinyin}</p>}
        </div>

        <ul className={styles.charCards}>
          {chars.map((c, i) => (
            <li key={`${c.character}-${i}`} className={styles.charCard}>
              <span className={styles.charGlyph} lang="zh">{c.character}</span>
              <span className={styles.charPinyin}>{c.pinyin}</span>
              <span className={styles.charMeaning}>{c.meaning}</span>
            </li>
          ))}
        </ul>

        <div className={styles.resultActions}>
          <button type="button" className={styles.resultPrimary} onClick={onViewMeaning}>
            {t('viewMeaning')}
          </button>
          <button type="button" className={styles.resultSecondary} onClick={onAgain}>
            {t('again')}
          </button>
        </div>
      </div>
    </section>
  );
}
