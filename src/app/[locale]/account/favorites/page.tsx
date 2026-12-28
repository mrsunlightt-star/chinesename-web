'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { supportsCalligraphy } from '@/lib/calligraphy';

interface FavoriteItem {
  name_id: string;
  created_at: number;
  chinese_name: string | null;
  pinyin: string | null;
  english_name: string | null;
}

export default function FavoritesPage() {
  const t = useTranslations('account');
  const locale = useLocale();

  const [items, setItems] = useState<FavoriteItem[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const fetchFavorites = useCallback(async (): Promise<FavoriteItem[]> => {
    const res = await fetch('/api/favorites');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json() as { items: FavoriteItem[] };
    return json.items ?? [];
  }, []);

  const load = useCallback(async () => {
    setLoadError(false);
    try {
      setItems(await fetchFavorites());
    } catch {
      setLoadError(true);
      setItems([]);
    }
  }, [fetchFavorites]);

  // 只拉一次：这里原本另有一段内联 fetch，与 load() 同时打 /api/favorites，
  // 首屏白白多一次往返，且两个响应谁后到谁覆盖。
  //
  // 不在 effect 里直接调 load()：load 会**同步**先 setLoadError(false)，
  // 在挂载阶段等于额外触发一轮渲染；触发点放进 .then 回调里就没有这个问题。
  useEffect(() => {
    let cancelled = false;
    fetchFavorites()
      .then((list) => {
        if (!cancelled) setItems(list);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError(true);
        setItems([]);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchFavorites]);

  const removeFavorite = async (nameId: string) => {
    setRemovingId(nameId);
    try {
      const res = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nameId }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // 乐观更新:成功后立即从列表移除
      setItems(prev => (prev ? prev.filter(i => i.name_id !== nameId) : prev));
    } catch {
      // 失败时保留条目,不弹全局错误(用户可重试)
    } finally {
      setRemovingId(null);
    }
  };

  const resultHref = (nameId: string) =>
    locale === 'en' ? `/result/${nameId}` : `/${locale}/result/${nameId}`;
  const generateHref = locale === 'en' ? '/generate' : `/${locale}/generate`;

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <section>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px', marginBottom: '24px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', fontWeight: 'var(--weight-serif)', color: 'var(--text-strong)', margin: 0 }}>
          {t('favorites.title')}
        </h1>
        {items && items.length > 0 && (
          <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-small)', lineHeight: 'var(--leading-small)' }}>
            {t('favorites.count', { count: items.length })}
          </span>
        )}
      </div>

      {/* 加载中 */}
      {items === null && !loadError && (
        <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
          {t('loading')}
        </div>
      )}

      {/* 加载失败 */}
      {loadError && (
        <div style={{
          padding: '32px 24px',
          textAlign: 'center',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          color: 'var(--text-secondary)',
        }}>
          <p style={{ margin: '0 0 16px 0' }}>{t('favorites.loadFailed')}</p>
          <Button variant="outline" onClick={load}>{t('tryAgain')}</Button>
        </div>
      )}

      {/* 空状态 */}
      {items && items.length === 0 && (
        <div style={{
          padding: '56px 24px',
          textAlign: 'center',
          border: '1px dashed var(--border-color)',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
        }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 'var(--weight-strong)' }}>{t('favorites.empty')}</p>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', maxWidth: '360px' }}>
            {t('favorites.emptyHint')}
          </p>
          <Link href={generateHref} style={{
            padding: '10px 24px',
            background: 'var(--primary-color)',
            color: 'var(--text-on-primary)',
            borderRadius: 'var(--radius-sm)',
            textDecoration: 'none',
            fontSize: 'var(--text-button)',
            lineHeight: 'var(--leading-button)',
            letterSpacing: 'var(--tracking-button)',
            fontWeight: 'var(--weight-strong)',
            marginTop: '8px',
          }}>
            {t('favorites.browse')}
          </Link>
        </div>
      )}

      {/* 收藏列表 */}
      {items && items.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {items.map(item => (
            <div
              key={item.name_id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '18px 20px',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                transition: 'border-color 0.15s ease',
              }}
            >
              <Link
                href={resultHref(item.name_id)}
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  textDecoration: 'none',
                }}
              >
                <span style={{
                  fontFamily: item.chinese_name && supportsCalligraphy(item.chinese_name)
                    ? 'var(--font-calligraphy)'
                    : 'var(--font-serif-cn)',
                  fontSize: 'var(--text-h2)',
                  lineHeight: 'var(--leading-name)',
                  fontWeight: 'var(--weight-regular)',
                  letterSpacing: 'var(--tracking-name)',
                  color: 'var(--text-strong)',
                }}>
                  {item.chinese_name || item.name_id}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-label)', lineHeight: 'var(--leading-label)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.pinyin}
                  {item.english_name ? ` · ${item.english_name}` : ''}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-small)', lineHeight: 'var(--leading-small)' }}>
                  {dateFormatter.format(new Date(item.created_at * 1000))}
                </span>
              </Link>
              <button
                onClick={() => removeFavorite(item.name_id)}
                disabled={removingId === item.name_id}
                aria-label={t('favorite.remove')}
                title={t('favorite.remove')}
                style={{
                  width: '40px',
                  height: '40px',
                  flexShrink: 0,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'transparent',
                  cursor: removingId === item.name_id ? 'wait' : 'pointer',
                  color: 'var(--primary-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: removingId === item.name_id ? 0.4 : 1,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
