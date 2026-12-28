'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { GeneratedName } from '@/lib/name-generator';
import { supportsCalligraphy } from '@/lib/calligraphy';
import styles from './page.module.css';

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
 * 落印后的揭晓弹窗：从命名册书页位置飞出，提示用户查看生成的名字。
 * 主按钮进入结果页；“再请先生赐一个”回表单（保留已填内容）。
 */
export default function ResultStrip({ data, onAgain, onViewMeaning }: ResultStripProps) {
  const t = useTranslations('generator');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // 落印即揭晓：把焦点交给弹窗标题，读屏立刻播报，键盘也能直接操作两个按钮。
    headingRef.current?.focus({ preventScroll: false });
  }, [data.id]);

  // 量出书页里的落笔点，让弹窗从书页位置飞向视口中央。
  useLayoutEffect(() => {
    const card = cardRef.current;
    const anchor = document.querySelector<HTMLElement>('[data-book-target]');
    if (!card) return;
    if (anchor) {
      const cardRect = card.getBoundingClientRect();
      const anchorRect = anchor.getBoundingClientRect();
      const dx = anchorRect.left + anchorRect.width / 2 - (cardRect.left + cardRect.width / 2);
      const dy = anchorRect.top + anchorRect.height / 2 - (cardRect.top + cardRect.height / 2);
      card.style.setProperty('--reveal-x', `${dx}px`);
      card.style.setProperty('--reveal-y', `${dy}px`);
    }
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, [data.id]);

  const pinyin = [
    data.surname.pinyin,
    ...data.givenName.map(g => titleCase(g.pinyin)),
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.revealOverlay}>
      <div
        ref={cardRef}
        className={styles.revealCard}
        data-shown={shown ? 'true' : 'false'}
        role="dialog"
        aria-modal="true"
        aria-labelledby="baimiao-result-title"
      >
        <p className={styles.revealEyebrow}>{t('revealTitle')}</p>
        <h2
          id="baimiao-result-title"
          ref={headingRef}
          tabIndex={-1}
          className={styles.revealName}
          lang="zh"
          style={{
            fontFamily: supportsCalligraphy(data.fullName)
              ? 'var(--font-calligraphy)'
              : 'var(--font-serif-cn)',
          }}
        >
          {data.fullName}
        </h2>
        {pinyin && <p className={styles.revealPinyin}>{pinyin}</p>}

        <div className={styles.revealActions}>
          <button type="button" className={styles.resultPrimary} onClick={onViewMeaning}>
            {t('revealCta')}
          </button>
          <button type="button" className={styles.resultSecondary} onClick={onAgain}>
            {t('again')}
          </button>
        </div>
      </div>
    </div>
  );
}
