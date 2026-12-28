/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useUser, UserProfile } from '@clerk/nextjs';
import { Button } from '@/components/ui/Button';

interface AccountSummary {
  isPremium: boolean;
  todayUsed: number;
  dailyLimit: number | null;
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      padding: '16px 0',
      borderTop: '1px solid var(--border-color)',
    }}>
      <span style={{ fontSize: 'var(--text-eyebrow)', lineHeight: 'var(--leading-eyebrow)', color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'uppercase', fontWeight: 'var(--weight-strong)' }}>
        {label}
      </span>
      <span style={{ color: 'var(--text-primary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', wordBreak: 'break-all' }}>{value}</span>
    </div>
  );
}

export default function ProfilePage() {
  const t = useTranslations('account');
  const locale = useLocale();
  const { user, isLoaded } = useUser();

  const [summary, setSummary] = useState<AccountSummary | null>(null);
  const [nickname, setNickname] = useState('');
  const [savingNickname, setSavingNickname] = useState(false);
  const [nicknameSaved, setNicknameSaved] = useState(false);

  useEffect(() => {
    if (isLoaded && user) {
      setNickname(((user.unsafeMetadata as Record<string, unknown>)?.nickname as string) || '');
    }
  }, [isLoaded, user]);

  useEffect(() => {
    fetch('/api/account/summary')
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (json) setSummary(json as AccountSummary);
      })
      .catch(() => {});
  }, []);

  const saveNickname = async () => {
    const trimmed = nickname.trim().slice(0, 30);
    if (!user || savingNickname) return;
    setSavingNickname(true);
    setNicknameSaved(false);
    try {
      await user.update({
        unsafeMetadata: { ...(user.unsafeMetadata as Record<string, unknown>), nickname: trimmed },
      });
      setNickname(trimmed);
      setNicknameSaved(true);
      setTimeout(() => setNicknameSaved(false), 2500);
    } catch {
      // 保存失败:恢复原值,由 saved 状态缺席自然提示
      setNickname(((user.unsafeMetadata as Record<string, unknown>)?.nickname as string) || '');
    } finally {
      setSavingNickname(false);
    }
  };

  if (!isLoaded || !user) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
        {t('loading')}
      </div>
    );
  }

  const joinedDate = user.createdAt
    ? new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(user.createdAt))
    : '—';

  return (
    <section>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', fontWeight: 'var(--weight-serif)', color: 'var(--text-strong)', margin: '0 0 24px 0' }}>
        {t('profile.title')}
      </h1>

      {/* 基本信息卡 */}
      <div style={{
        padding: '8px 24px 20px',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
        marginBottom: '40px',
      }}>
        <InfoRow label={t('profile.email')} value={user.primaryEmailAddress?.emailAddress ?? '—'} />
        <InfoRow label={t('profile.joined')} value={joinedDate} />

        {/* 昵称编辑 */}
        <div style={{ padding: '16px 0', borderTop: '1px solid var(--border-color)' }}>
          <span style={{ fontSize: 'var(--text-eyebrow)', lineHeight: 'var(--leading-eyebrow)', color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'uppercase', fontWeight: 'var(--weight-strong)', display: 'block', marginBottom: '8px' }}>
            {t('profile.nickname')}
          </span>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={nickname}
              onChange={e => setNickname(e.target.value)}
              maxLength={30}
              placeholder={user.firstName || user.username || t('profile.nicknamePlaceholder')}
              style={{
                flex: 1,
                minWidth: '200px',
                padding: '10px 14px',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--surface-color)',
                color: 'var(--text-primary)',
                fontSize: 'var(--text-input)',
                fontWeight: 'var(--weight-regular)',
                lineHeight: 'var(--leading-input)',
                outline: 'none',
              }}
            />
            <Button
              variant="outline"
              onClick={saveNickname}
              disabled={savingNickname || nickname.trim() === (((user.unsafeMetadata as Record<string, unknown>)?.nickname as string) || '')}
            >
              {nicknameSaved ? `✓ ${t('profile.nicknameSaved')}` : t('profile.nicknameSave')}
            </Button>
          </div>
        </div>

        {/* 今日生成额度 */}
        <div style={{ padding: '16px 0', borderTop: '1px solid var(--border-color)' }}>
          <span style={{ fontSize: 'var(--text-eyebrow)', lineHeight: 'var(--leading-eyebrow)', color: 'var(--text-secondary)', letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'uppercase', fontWeight: 'var(--weight-strong)', display: 'block', marginBottom: '8px' }}>
            {t('profile.quota')}
          </span>
          {summary === null ? (
            <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>{t('loading')}</span>
          ) : summary.isPremium || summary.dailyLimit === null ? (
            <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', fontWeight: 'var(--weight-strong)' }}>
              ★ {t('profile.unlimited')}
            </span>
          ) : (
            <span style={{ color: 'var(--text-primary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>
              {t('profile.quotaUsed', { used: summary.todayUsed, limit: summary.dailyLimit })}
            </span>
          )}
        </div>
      </div>

      {/* 安全与账号管理(Clerk 内置:改密码/登录方式/注销账号) */}
      <div style={{ marginBottom: '16px' }}>
        <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', color: 'var(--text-strong)', margin: '0 0 8px 0' }}>
          {t('profile.security')}
        </h2>
        <p style={{ margin: '0 0 8px 0', color: 'var(--text-secondary)', fontSize: 'var(--text-small)', lineHeight: 'var(--leading-small)' }}>
          {t('profile.securityHint')}
        </p>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-small)', lineHeight: 'var(--leading-small)' }}>
          {t('profile.deleteWarning')}
        </p>
      </div>
      <UserProfile
        routing="hash"
        appearance={{
          variables: {
            colorPrimary: '#D32F2F',
            borderRadius: '0.5rem',
          },
        }}
      />
    </section>
  );
}
