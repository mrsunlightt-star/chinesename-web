'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { SignInButton, useUser } from '@clerk/nextjs';

interface FavoriteButtonProps {
  nameId: string;
}

/**
 * 结果页心形收藏按钮。
 * 未登录点击弹出 Clerk 登录弹窗;已登录时查询收藏状态并可切换。
 * 视觉与发音按钮成对:发音为红底白喇叭,收藏为描边空心圆 + 红心,
 * 已收藏时填充为红底白心,状态一目了然。
 */
export default function FavoriteButton({ nameId }: FavoriteButtonProps) {
  const t = useTranslations('account');
  const { isLoaded, isSignedIn } = useUser();

  const [favorited, setFavorited] = useState(false);
  const [busy, setBusy] = useState(false);

  // 登录态下初始化收藏状态
  useEffect(() => {
    if (!isLoaded || !isSignedIn || !nameId) return;
    let cancelled = false;

    fetch(`/api/favorites?nameId=${encodeURIComponent(nameId)}`)
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (!cancelled && json && typeof json.favorited === 'boolean') {
          setFavorited(json.favorited);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, nameId]);

  const toggleFavorite = async () => {
    if (busy || !nameId) return;
    setBusy(true);
    const next = !favorited;
    setFavorited(next);
    try {
      const res = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nameId }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json() as { favorited?: boolean };
      if (typeof json.favorited === 'boolean') {
        setFavorited(json.favorited);
      }
    } catch {
      // 失败回滚到服务器真实状态之前的值
      setFavorited(!next);
    } finally {
      setBusy(false);
    }
  };

  const buttonBody = (
    <button
      onClick={toggleFavorite}
      disabled={busy}
      aria-label={favorited ? t('favorite.remove') : t('favorite.save')}
      title={favorited ? t('favorite.remove') : t('favorite.save')}
      style={{
        background: favorited ? 'var(--primary-color)' : 'transparent',
        border: favorited ? 'none' : '1.5px solid var(--primary-color)',
        cursor: busy ? 'wait' : 'pointer',
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: favorited ? 'var(--text-on-primary)' : 'var(--primary-color)',
        boxShadow: favorited ? '0 4px 12px rgba(211,47,47,0.25)' : 'none',
        transition: 'transform 0.15s ease, background 0.2s ease',
        opacity: busy ? 0.6 : 1,
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={favorited ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
    </button>
  );

  // 未登录:点击弹登录窗,登录后回到当前页继续收藏
  if (isLoaded && !isSignedIn) {
    return (
      <SignInButton mode="modal" forceRedirectUrl={typeof window !== 'undefined' ? window.location.href : undefined}>
        {buttonBody}
      </SignInButton>
    );
  }

  return buttonBody;
}
