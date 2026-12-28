'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { useUser } from '@clerk/nextjs';
import PayPalV6Button from '@/components/PayPalV6Button';
import { PRICING, formatUsd } from '@/lib/pricing';
import { localePath } from '@/lib/seo';
import { useAuthoritativePremium } from '@/lib/use-authoritative-premium';

interface OrderItem {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created_at: number;
}

export default function SubscriptionPage() {
  const t = useTranslations('account');
  const locale = useLocale();
  const { user, isLoaded } = useUser();

  const [orders, setOrders] = useState<OrderItem[] | null>(null);
  const [renewSuccess, setRenewSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const fetchOrders = useCallback(async (): Promise<OrderItem[]> => {
    const res = await fetch('/api/orders');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json() as { items: OrderItem[] };
    return json.items ?? [];
  }, []);

  const loadOrders = useCallback(async () => {
    try {
      setOrders(await fetchOrders());
    } catch {
      setOrders([]);
    }
  }, [fetchOrders]);

  // 挂载时只拉一次。之前这里还有一段几乎逐字相同的内联 fetch，两个请求
  // 同时打 /api/orders（各自 UPDATE 一遍订单状态），首屏多一次往返。
  // setState 放在 .then 里而不是 effect 体内，避免挂载阶段同步再触发一轮渲染。
  useEffect(() => {
    let cancelled = false;
    fetchOrders()
      .then((list) => {
        if (!cancelled) setOrders(list);
      })
      .catch(() => {
        if (!cancelled) setOrders([]);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchOrders]);

  const premiumUntil = user?.publicMetadata?.premiumUntil as number | undefined;
  const metadataPremium = user?.publicMetadata?.isPremium === true;
  const [nowSec] = useState(() => Math.floor(Date.now() / 1000));
  const [premiumRefreshKey, setPremiumRefreshKey] = useState(0);
  const { serverPremium, serverPremiumUntil } = useAuthoritativePremium({
    isLoaded,
    userId: user?.id,
    metadataPremium,
    metadataUntil: premiumUntil,
    refreshKey: premiumRefreshKey,
  });
  const metadataActive =
    isLoaded && metadataPremium && (!premiumUntil || nowSec < premiumUntil);
  const isPremium = metadataActive || serverPremium;
  // metadata 落后/过期时用服务端返回的真实到期时间展示，避免把限时会员
  // 显示成“永久”，也避免继续显示 metadata 里的旧到期日。
  const effectivePremiumUntil =
    serverPremium && !metadataActive
      ? (serverPremiumUntil ?? undefined)
      : (premiumUntil ?? serverPremiumUntil ?? undefined);

  const handlePaymentSuccess = async () => {
    setRenewSuccess(true);
    setPaymentError(null);
    try {
      await user?.reload();
    } catch (err) {
      // metadata 刷新失败不影响下面的 D1 确认
      console.warn('Clerk user reload after payment failed:', err);
    }
    // metadata 可能因 Clerk 抖动还没刷新；强制向 D1 确认一次，
    // 避免订阅页在付款成功后仍显示 Free。
    setPremiumRefreshKey((k) => k + 1);
    loadOrders();
  };

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const pricingHref = localePath(locale, '/pricing');

  const remainingDays = effectivePremiumUntil ? Math.max(0, Math.ceil((effectivePremiumUntil - nowSec) / 86400)) : 0;
  const remainingText =
    remainingDays > 0
      ? t('subscription.daysRemaining', { count: remainingDays })
      : t('subscription.expiresToday');

  return (
    <section>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', fontWeight: 'var(--weight-serif)', color: 'var(--text-strong)', margin: '0 0 24px 0' }}>
        {t('subscription.title')}
      </h1>

      {renewSuccess && (
        <div style={{
          marginBottom: '24px',
          padding: '16px 20px',
          background: 'rgba(76,175,80,0.08)',
          border: '1px solid rgba(76,175,80,0.3)',
          borderRadius: 'var(--radius-sm)',
          color: 'var(--text-primary)',
          fontSize: 'var(--text-body)',
          lineHeight: 'var(--leading-body)',
          fontWeight: 'var(--weight-strong)',
        }}>
          ✓ {t('subscription.renewSuccess')}
        </div>
      )}
      {paymentError && (
        <div style={{
          marginBottom: '24px',
          padding: '16px 20px',
          background: 'rgba(244,67,54,0.06)',
          border: '1px solid rgba(244,67,54,0.3)',
          borderRadius: 'var(--radius-sm)',
          color: 'var(--primary-color)',
          fontSize: 'var(--text-body)',
          lineHeight: 'var(--leading-body)',
        }}>
          ⚠️ {paymentError}
        </div>
      )}

      {/* 会员状态卡 */}
      <div style={{
        padding: '28px 24px',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
        marginBottom: '40px',
      }}>
        {/* 永久会员没有 premiumUntil，旧条件把这类用户直接漏到「免费版」卡片 */}
        {isLoaded && isPremium ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'transparent',
                border: '1px solid var(--primary-color)',
                color: 'var(--primary-color)',
                fontSize: 'var(--text-label)',
                lineHeight: 'var(--leading-label)',
                fontWeight: 'var(--weight-strong)',
              }}>
                ★ {t('subscription.statusActive')}
              </span>
            </div>
            {effectivePremiumUntil ? (
              <>
                <p style={{ margin: '0 0 6px 0', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', color: 'var(--text-primary)' }}>
                  {t('subscription.expires', { date: dateFormatter.format(new Date(effectivePremiumUntil * 1000)) })}
                </p>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>
                  {remainingText} · {t('subscription.unlimited')}
                </p>
              </>
            ) : (
              <p style={{ margin: 0, fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', color: 'var(--text-primary)' }}>
                {t('subscription.unlimited')}
              </p>
            )}
          </>
        ) : isLoaded ? (
          <>
            <span style={{
              display: 'inline-flex',
              padding: '4px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-secondary)',
              fontSize: 'var(--text-label)',
              lineHeight: 'var(--leading-label)',
              fontWeight: 'var(--weight-strong)',
              marginBottom: '16px',
            }}>
              {t('subscription.statusFree')}
            </span>
            <p style={{ margin: '0 0 6px 0', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', color: 'var(--text-primary)' }}>
              {t('subscription.upgradeTitle')}
            </p>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>
              {t('subscription.upgradeHint')}
            </p>
          </>
        ) : (
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{t('loading')}</p>
        )}
      </div>

      {/* 续费/购买区 */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', color: 'var(--text-strong)', margin: '0 0 8px 0' }}>
          {isPremium ? t('subscription.renewTitle') : t('subscription.buyTitle')}
        </h2>
        <p style={{ margin: '0 0 20px 0', color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>
          {t('subscription.renewHint')}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          <div style={{
            padding: '20px',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 'var(--weight-strong)', color: 'var(--text-primary)' }}>{t('subscription.dayPass')}</span>
              <span style={{ fontSize: 'var(--text-price)', lineHeight: 'var(--leading-price)', fontWeight: 'var(--weight-strong)', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>{formatUsd(PRICING.day_pass.amountCents, locale)}</span>
            </div>
            <PayPalV6Button
              tier="day_pass"
              onSuccess={handlePaymentSuccess}
              onError={setPaymentError}
            />
          </div>

          <div style={{
            padding: '20px',
            border: '1px solid var(--secondary-color)',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            position: 'relative',
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 'var(--weight-strong)', color: 'var(--text-primary)' }}>{t('subscription.monthly')}</span>
              <span style={{ fontSize: 'var(--text-price)', lineHeight: 'var(--leading-price)', fontWeight: 'var(--weight-strong)', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>{formatUsd(PRICING.monthly_premium.amountCents, locale)}</span>
            </div>
            <PayPalV6Button
              tier="monthly_premium"
              color="blue"
              onSuccess={handlePaymentSuccess}
              onError={setPaymentError}
            />
          </div>
        </div>

        <p style={{ margin: '12px 0 0 0', fontSize: 'var(--text-small)', lineHeight: 'var(--leading-small)', color: 'var(--text-secondary)', textAlign: 'center' }}>
          <Link href={pricingHref} style={{ color: 'var(--primary-color)' }}>
            {t('subscription.comparePlans')}
          </Link>
        </p>
      </div>

      {/* 支付历史 */}
      <div>
        <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', color: 'var(--text-strong)', margin: '0 0 16px 0' }}>
          {t('subscription.historyTitle')}
        </h2>

        {orders === null ? (
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{t('loading')}</p>
        ) : orders.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', margin: 0, padding: '16px 0' }}>
            {t('subscription.noHistory')}
          </p>
        ) : (
          <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
            {orders.map((order, idx) => (
              <div
                key={order.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '14px 18px',
                  borderTop: idx === 0 ? 'none' : '1px solid var(--border-color)',
                  fontSize: 'var(--text-label)',
                  lineHeight: 'var(--leading-label)',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 'var(--weight-regular)' }}>
                    {order.amount === 1.99 ? t('subscription.dayPass') : t('subscription.monthly')}
                  </span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-small)', lineHeight: 'var(--leading-small)' }}>
                    {dateFormatter.format(new Date(order.created_at * 1000))}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {order.status === 'COMPLETED' ? t('subscription.statusCompleted') : order.status}
                  </span>
                  <span style={{ color: 'var(--primary-color)', fontWeight: 'var(--weight-strong)' }}>
                    ${order.amount.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
