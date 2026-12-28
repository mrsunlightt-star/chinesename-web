"use client";

import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { useUser, useClerk } from '@clerk/nextjs';
import PayPalV6Button from '@/components/PayPalV6Button';
import { PRICING, formatUsd } from '@/lib/pricing';
import { localePath } from '@/lib/seo';
import { useAuthoritativePremium } from '@/lib/use-authoritative-premium';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

// 本地化“已激活”状态文本
//
// 这两个表是历史遗留（其余文案都在 messages/*.json 里）。补齐 ja/lo/th/ms
// 之前，这 4 个语种的用户看到的是英文——页面主体却是本语言，割裂感明显。
const alreadyActiveLabels: Record<string, string> = {
  en: "Already Active",
  de: "Bereits Aktiv",
  fr: "Déjà Actif",
  es: "Ya Activo",
  "pt-BR": "Já Ativo",
  ko: "이미 활성화됨",
  ru: "Уже активно",
  ja: "有効期限中",
  lo: "ເປີດໃຊ້ຢູ່ແລ້ວ",
  th: "เปิดใช้งานอยู่",
  ms: "Sudah Aktif"
};

// 本地化“登录并购买”状态文本
const loginToBuyLabels: Record<string, string> = {
  en: "Sign In to Buy",
  de: "Einloggen zum Kaufen",
  fr: "Connexion pour acheter",
  es: "Iniciar sesión para comprar",
  "pt-BR": "Entrar para Comprar",
  ko: "로그인하여 구매",
  ru: "Войдите, чтобы купить",
  ja: "ログインして購入",
  lo: "ເຂົ້າສູ່ລະບົບເພື່ອຊື້",
  th: "เข้าสู่ระบบเพื่อซื้อ",
  ms: "Log Masuk untuk Beli"
};

export default function PricingPage() {
  const t = useTranslations('pricing');
  const tCommon = useTranslations('common');
  const tPay = useTranslations('pricing.paypal');
  const tSub = useTranslations('account.subscription');
  const locale = useLocale();
  const { user, isLoaded, isSignedIn } = useUser();
  const { openSignIn } = useClerk();

  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  // 结账区：卡片只负责选套餐，付款搬到通栏面板里，卡表单不再挤在 280px 的列内。
  const [selectedTier, setSelectedTier] = useState<'day_pass' | 'monthly_premium' | null>(null);
  const [showComparison, setShowComparison] = useState(false);
  // Clerk 脚本被拦截/网络不可达时 isLoaded 永远为 false，需要一个超时兜底
  const [clerkTimedOut, setClerkTimedOut] = useState(false);
  const checkoutRef = useRef<HTMLDivElement>(null);

  const paymentErrorRef = useRef<HTMLDivElement>(null);
  const paymentSuccessRef = useRef<HTMLDivElement>(null);

  // 付款错误/成功提示出现时自动滚动到可视区域
  // 避免用户在 PayPal 按钮位置看不到页面顶部的提示
  useEffect(() => {
    if (paymentError && paymentErrorRef.current) {
      paymentErrorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [paymentError]);

  useEffect(() => {
    if (paymentSuccess && paymentSuccessRef.current) {
      paymentSuccessRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [paymentSuccess]);

  // 选中套餐后把结账面板滚进视野；用 rAF 等面板真正挂载后再滚。
  useEffect(() => {
    if (!selectedTier) return;
    const id = window.requestAnimationFrame(() => {
      checkoutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(id);
  }, [selectedTier]);

  // 只在开始支付、需要登录态时才计时，避免整页常驻一个 8 秒定时器
  useEffect(() => {
    if (!selectedTier || isLoaded) return;
    const id = window.setTimeout(() => setClerkTimedOut(true), 8000);
    return () => window.clearTimeout(id);
  }, [selectedTier, isLoaded]);

  // ── 直跳式收银台的回跳结果 ──────────────────────────────────────
  // PayPal 审批完会把浏览器 302 回 /api/paypal/return，那个端点捕获订单
  // 后 303 到本页并带 ?paypal=success|cancelled|error|signin&reason=...
  // 这里把 query 转成页内提示，然后把参数从地址栏抹掉（避免用户刷新
  // 时重复看到「支付成功」）。
  //
  // 这里刻意在 effect 里 setState：这些值只存在于浏览器地址栏
  // （window.location.search），服务端渲染读不到。用 useState 惰性初始化
  // 会让客户端首次渲染与服务端 HTML 不一致（hydration 报错），唯一无风险的
  // 做法就是挂载后读一次再 setState。整段只在 URL 带 ?paypal= 时执行，
  // 不会产生规则担心的级联渲染。
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const state = sp.get('paypal');
    if (!state) return;

    if (state === 'success') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPaymentSuccess(true);
      const timer = setTimeout(() => {
        window.location.href = localePath(locale, '/generate');
      }, 2000);
      const url = new URL(window.location.href);
      url.searchParams.delete('paypal');
      window.history.replaceState({}, '', url.toString());
      return () => clearTimeout(timer);
    }

    if (state === 'cancelled') {
      setPaymentError(null);
    } else if (state === 'signin') {
      setPaymentError(tPay('errorSignin'));
    } else if (state === 'error') {
      const reason = sp.get('reason');
      setPaymentError(
        reason === 'wrong_account'
          ? tPay('errorWrongAccount')
          : reason === 'not_approved'
            ? tPay('errorNotApproved')
            : tPay('errorFailed')
      );
    }

    const url = new URL(window.location.href);
    url.searchParams.delete('paypal');
    url.searchParams.delete('reason');
    window.history.replaceState({}, '', url.toString());
  }, [locale, tPay]);

  // 与 generate / result 页保持一致：只有 isPremium 且未过期才算在期内。
  // 旧实现只看 isPremium 布尔值，会员到期后这里仍显示 "Already Active"。
  //
  // 时间戳在挂载时取一次（惰性初始化），避免在 render 期反复调用 Date.now()
  // 导致的 SSR/CSR 不一致与 React Compiler 的"渲染期不纯调用"告警。
  const metadataPremium = user?.publicMetadata?.isPremium === true;
  const premiumUntil = user?.publicMetadata?.premiumUntil as number | undefined;
  const [mountedAt] = useState(() => Math.floor(Date.now() / 1000));

  // metadata 落后于 D1 时（capture 后 Clerk 写失败）向服务端确认一次，
  // 避免付费用户看到“未激活”又重复购买。
  const { serverPremium } = useAuthoritativePremium({
    isLoaded,
    userId: user?.id,
    metadataPremium,
    metadataUntil: premiumUntil,
  });

  const isPremium =
    (metadataPremium && (!premiumUntil || mountedAt < premiumUntil)) || serverPremium;

  const selectedPlan = selectedTier === 'day_pass'
    ? {
        tier: 'day_pass' as const,
        name: t('dayPass.name'),
        price: formatUsd(PRICING.day_pass.amountCents, locale),
        period: t('dayPass.period'),
        features: t.raw('dayPass.features') as string[],
        color: 'gold' as const,
      }
    : selectedTier === 'monthly_premium'
      ? {
          tier: 'monthly_premium' as const,
          name: t('premium.name'),
          price: formatUsd(PRICING.monthly_premium.amountCents, locale),
          period: t('premium.period'),
          features: t.raw('premium.features') as string[],
          color: 'blue' as const,
        }
      : null;


  const alreadyActiveText = alreadyActiveLabels[locale] || alreadyActiveLabels.en;
  const loginToBuyText = loginToBuyLabels[locale] || loginToBuyLabels.en;

  return (
    <>
      {/* Band 1 · 暖纸：Hero + 套餐卡 + 对比 + 结账面板 */}
      <section className="band band-paper">
        <div className="container" style={{ padding: '0 24px', maxWidth: '1000px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--text-strong)', marginBottom: '12px' }}>
            {t('title')}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>
            {t('subtitle')}
          </p>
        </div>

        {paymentSuccess && (
          <div ref={paymentSuccessRef} style={{
            background: 'rgba(76,175,80,0.1)',
            border: '1px solid var(--element-wood)',
            color: 'var(--element-wood)',
            padding: '16px',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '32px',
            textAlign: 'center',
            fontWeight: 'var(--weight-strong)',
            fontSize: 'var(--text-label)',
            lineHeight: 'var(--leading-label)',
          }}>
            🎉 {t('preview.successMessage')}
          </div>
        )}

        {paymentError && (
          <div ref={paymentErrorRef} style={{
            background: 'rgba(244,67,54,0.1)',
            border: '1px solid var(--element-fire)',
            color: 'var(--element-fire)',
            padding: '16px',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '32px',
            textAlign: 'center',
            fontWeight: 'var(--weight-strong)',
            fontSize: 'var(--text-label)',
            lineHeight: 'var(--leading-label)',
          }}>
            ⚠️ {t('preview.errorMessage')}{paymentError}
          </div>
        )}

        {/* ── 套餐卡片 ──────────────────────────────────────────────
            卡片只保留 3–4 条卖点，完整权益放到结账区和「Compare all features」。
            高度从 ~880px 压到 ~400px，三张卡不再被最长的清单撑开。 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '28px',
          alignItems: 'stretch',
          padding: '8px'
        }}>
          {/* Free Tier */}
          <div className="editorial-frame" style={{
            padding: '30px 26px 26px',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--surface-color)',
            height: '100%'
          }}>
            <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', marginBottom: '10px' }}>{t('free.name')}</h2>
            <div style={{ marginBottom: '22px' }}>
              <span style={{ fontSize: 'var(--text-price)', lineHeight: 'var(--leading-price)', fontWeight: 'var(--weight-strong)', fontVariantNumeric: 'tabular-nums' }}>{formatUsd(0, locale)}</span>
              <span style={{ color: 'var(--text-secondary)' }}> / {t('free.period')}</span>
            </div>

            <ul style={{ listStyle: 'none', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '11px', padding: 0 }}>
              {t.raw('free.features').map((feature: string, i: number) => (
                <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'baseline', fontSize: 'var(--text-gloss)', lineHeight: 'var(--leading-gloss)' }}>
                  <span aria-hidden="true" style={{ color: 'var(--element-wood)', flex: 'none', width: '0.9em' }}>✓</span>
                  <span style={{ color: 'var(--text-primary)' }}>{feature}</span>
                </li>
              ))}
            </ul>

            <div style={{ flex: 1 }} />
            <Link href={localePath(locale, '/generate')} style={{ width: '100%' }}>
              <Button variant="outline" size="lg" style={{ width: '100%', borderRadius: '0', paddingLeft: '12px', paddingRight: '12px' }}>
                {t('free.cta')}
              </Button>
            </Link>
          </div>

          {/* 24-Hour Day Pass Tier */}
          <div className="editorial-frame" style={{
            padding: '30px 26px 26px',
            display: 'flex',
            flexDirection: 'column',
            border: '2px solid var(--primary-color)',
            position: 'relative',
            background: 'var(--surface-color)',
            height: '100%',
            boxShadow: selectedTier === 'day_pass' ? '0 0 0 4px rgba(211,47,47,0.10)' : 'none',
            transition: 'box-shadow 0.2s ease'
          }}>
            <div style={{
              position: 'absolute',
              top: '-14px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'var(--primary-color)',
              color: 'var(--text-on-primary)',
              padding: '2px 14px',
              fontSize: 'var(--text-small)',
              fontWeight: 'var(--weight-strong)',
              lineHeight: 'var(--leading-label)',
              whiteSpace: 'nowrap',
              border: '1px solid var(--primary-color)',
              letterSpacing: 'var(--tracking-label)'
            }}>
              {t('dayPass.badge')}
            </div>

            <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', marginBottom: '10px' }}>{t('dayPass.name')}</h2>
            <div style={{ marginBottom: '22px' }}>
              <span style={{ fontSize: 'var(--text-price)', lineHeight: 'var(--leading-price)', fontWeight: 'var(--weight-strong)', fontVariantNumeric: 'tabular-nums' }}>{formatUsd(PRICING.day_pass.amountCents, locale)}</span>
              <span style={{ color: 'var(--text-secondary)' }}> / {t('dayPass.period')}</span>
            </div>

            <ul style={{ listStyle: 'none', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '11px', padding: 0 }}>
              {(t.raw('dayPass.highlights') as string[]).map((feature, i) => (
                <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'baseline', fontSize: 'var(--text-gloss)', lineHeight: 'var(--leading-gloss)' }}>
                  <span aria-hidden="true" style={{ color: 'var(--primary-color)', flex: 'none', width: '0.9em' }}>✓</span>
                  <span style={{ color: 'var(--text-primary)' }}>{feature}</span>
                </li>
              ))}
            </ul>

            <div style={{ flex: 1 }} />
            <Button
              variant="primary"
              size="lg"
              style={{ width: '100%', borderRadius: '0', paddingLeft: '12px', paddingRight: '12px' }}
              onClick={() => setSelectedTier('day_pass')}
            >
              {`${t('dayPass.cta')} · ${formatUsd(PRICING.day_pass.amountCents, locale)}`}
            </Button>
            <p style={{ textAlign: 'center', fontSize: 'var(--text-small)', color: 'var(--text-secondary)', margin: '10px 0 0 0' }}>
              {t('preview.oneTimePayment')}
            </p>
          </div>

          {/* 30-Day Pass Tier */}
          <div className="editorial-frame" style={{
            padding: '30px 26px 26px',
            display: 'flex',
            flexDirection: 'column',
            border: '1px solid var(--border-color)',
            position: 'relative',
            background: 'var(--surface-color)',
            height: '100%',
            boxShadow: selectedTier === 'monthly_premium' ? '0 0 0 4px rgba(63,58,53,0.08)' : 'none',
            transition: 'box-shadow 0.2s ease'
          }}>
            <div style={{
              position: 'absolute',
              top: '-14px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'var(--text-primary)',
              color: 'var(--surface-color)',
              padding: '2px 14px',
              fontSize: 'var(--text-small)',
              fontWeight: 'var(--weight-strong)',
              lineHeight: 'var(--leading-label)',
              whiteSpace: 'nowrap',
              border: '1px solid var(--text-primary)',
              letterSpacing: 'var(--tracking-label)'
            }}>
              {t('premium.badge')}
            </div>

            <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', marginBottom: '10px' }}>{t('premium.name')}</h2>
            <div style={{ marginBottom: '22px' }}>
              <span style={{ fontSize: 'var(--text-price)', lineHeight: 'var(--leading-price)', fontWeight: 'var(--weight-strong)', fontVariantNumeric: 'tabular-nums' }}>{formatUsd(PRICING.monthly_premium.amountCents, locale)}</span>
              <span style={{ color: 'var(--text-secondary)' }}> / {t('premium.period')}</span>
            </div>

            <ul style={{ listStyle: 'none', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '11px', padding: 0 }}>
              {(t.raw('premium.highlights') as string[]).map((feature, i) => (
                <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'baseline', fontSize: 'var(--text-gloss)', lineHeight: 'var(--leading-gloss)' }}>
                  <span aria-hidden="true" style={{ color: 'var(--text-primary)', flex: 'none', width: '0.9em' }}>✓</span>
                  <span style={{ color: 'var(--text-primary)' }}>{feature}</span>
                </li>
              ))}
            </ul>

            <div style={{ flex: 1 }} />
            <Button
              variant="outline"
              size="lg"
              style={{ width: '100%', borderRadius: '0', paddingLeft: '12px', paddingRight: '12px', borderColor: 'var(--text-primary)', color: 'var(--text-primary)' }}
              onClick={() => setSelectedTier('monthly_premium')}
            >
              {`${t('premium.cta')} · ${formatUsd(PRICING.monthly_premium.amountCents, locale)}`}
            </Button>
            <p style={{ textAlign: 'center', fontSize: 'var(--text-small)', color: 'var(--text-secondary)', margin: '10px 0 0 0' }}>
              {t('preview.termsOfService')}
            </p>
          </div>
        </div>

        {/* 完整功能对比：默认收起，避免三列长清单把页面拉长 */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button
            type="button"
            onClick={() => setShowComparison((v) => !v)}
            aria-expanded={showComparison}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              padding: '4px 8px',
              cursor: 'pointer',
              fontSize: 'var(--text-label)',
              color: 'var(--text-secondary)',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
            }}
          >
            {showComparison ? t('checkout.hideCompare') : t('checkout.compare')}
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              aria-hidden="true"
              style={{
                transform: showComparison ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            >
              <path
                d="M2.5 4.5 6 8 9.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {showComparison && (
          <div className="pricing-compare">
            {[
              { name: t('free.name'), price: formatUsd(0, locale), period: t('free.period'), features: t.raw('free.features') as string[], accent: 'var(--element-wood)' },
              { name: t('dayPass.name'), price: formatUsd(PRICING.day_pass.amountCents, locale), period: t('dayPass.period'), features: t.raw('dayPass.features') as string[], accent: 'var(--primary-color)' },
              { name: t('premium.name'), price: formatUsd(PRICING.monthly_premium.amountCents, locale), period: t('premium.period'), features: t.raw('premium.features') as string[], accent: 'var(--text-primary)' },
            ].map((col) => (
              <div key={col.name}>
                <h3 style={{ fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', margin: '0 0 4px 0', color: 'var(--text-strong)' }}>{col.name}</h3>
                <p style={{ margin: '0 0 14px 0', fontSize: 'var(--text-price)', lineHeight: 'var(--leading-price)', fontWeight: 'var(--weight-strong)', fontVariantNumeric: 'tabular-nums' }}>
                  {col.price}<span style={{ fontSize: 'var(--text-label)', fontWeight: 'var(--weight-regular)', color: 'var(--text-secondary)' }}> / {col.period}</span>
                </p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '9px' }}>
                  {col.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'baseline', fontSize: 'var(--text-gloss)', lineHeight: 'var(--leading-gloss)' }}>
                      <span aria-hidden="true" style={{ color: col.accent, flex: 'none', width: '0.9em' }}>✓</span>
                      <span style={{ color: 'var(--text-primary)' }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* ── 结账面板 ──────────────────────────────────────────────
            通栏布局：左侧订单摘要，右侧 460px 付款列。卡号/有效期/CVV/ZIP
            终于有正常宽度；移动端自动上下堆叠。
            面板保持挂载直到关闭，PayPal SDK 不会因为布局切换重新初始化。 */}
        {selectedPlan && (
          <section ref={checkoutRef} className="pricing-checkout" style={{ marginTop: '40px' }}>
            <div className="pricing-checkout-summary">
              <p style={{ margin: '0 0 10px 0', fontSize: 'var(--text-eyebrow)', lineHeight: 'var(--leading-eyebrow)', fontWeight: 'var(--weight-strong)', letterSpacing: 'var(--tracking-eyebrow)', color: 'var(--text-secondary)' }}>
                {t('checkout.title').toUpperCase()}
              </p>
              <h3 style={{ margin: '0 0 6px 0', fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', fontWeight: 'var(--weight-serif)', color: 'var(--text-strong)' }}>
                {selectedPlan.name}
              </h3>
              <p style={{ margin: '14px 0 2px 0', fontSize: 'var(--text-price)', lineHeight: 'var(--leading-price)', fontWeight: 'var(--weight-strong)', fontVariantNumeric: 'tabular-nums' }}>
                {selectedPlan.price}
                <span style={{ fontSize: 'var(--text-label)', fontWeight: 'var(--weight-regular)', color: 'var(--text-secondary)' }}> USD · / {selectedPlan.period}</span>
              </p>
              <p style={{ margin: '0 0 20px 0', fontSize: 'var(--text-small)', color: 'var(--text-secondary)' }}>
                {t('preview.oneTimePayment')}
              </p>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {selectedPlan.features.map((f, i) => (
                  <li key={i} style={{ display: 'flex', gap: '9px', alignItems: 'baseline', fontSize: 'var(--text-gloss)', lineHeight: 'var(--leading-gloss)' }}>
                    <span aria-hidden="true" style={{ color: selectedPlan.tier === 'day_pass' ? 'var(--primary-color)' : 'var(--text-primary)', flex: 'none', width: '0.9em' }}>✓</span>
                    <span style={{ color: 'var(--text-primary)' }}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pricing-checkout-pay">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h4 style={{ margin: 0, fontSize: 'var(--text-eyebrow)', lineHeight: 'var(--leading-eyebrow)', letterSpacing: 'var(--tracking-eyebrow)', color: 'var(--text-secondary)', fontWeight: 'var(--weight-strong)', textTransform: 'uppercase' }}>
                  {t('checkout.payment')}
                </h4>
                <button
                  type="button"
                  aria-label={t('checkout.close')}
                  onClick={() => setSelectedTier(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 'var(--text-h3)',
                    lineHeight: 'var(--leading-h3)',
                    color: 'var(--text-secondary)',
                    padding: '0 4px',
                  }}
                >
                  ×
                </button>
              </div>

              {!isLoaded ? (
                clerkTimedOut ? (
                  <div style={{
                    border: '1px solid var(--border-color)',
                    background: 'rgba(0,0,0,0.03)',
                    padding: '16px',
                    fontSize: 'var(--text-small)',
                    lineHeight: 'var(--leading-small)',
                    color: 'var(--text-secondary)',
                  }}>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 'var(--weight-strong)', marginBottom: '6px' }}>
                      {t('checkout.clerkTimeoutTitle')}
                    </div>
                    <div>{t('checkout.clerkTimeout')}</div>
                    <button
                      type="button"
                      onClick={() => window.location.reload()}
                      style={{
                        marginTop: '12px',
                        padding: '10px 16px',
                        border: '1px solid var(--text-primary)',
                        background: 'transparent',
                        color: 'var(--text-primary)',
                        fontSize: 'var(--text-label)',
                        fontWeight: 'var(--weight-strong)',
                        lineHeight: 'var(--leading-label)',
                        cursor: 'pointer',
                      }}
                    >
                      {t('checkout.retry')}
                    </button>
                  </div>
                ) : (
                  <Button variant="primary" size="lg" style={{ width: '100%', borderRadius: '0' }} isLoading={true}>
                    {tCommon('loading')}
                  </Button>
                )
              ) : !isSignedIn ? (
                <Button
                  variant="primary"
                  size="lg"
                  style={{ width: '100%', borderRadius: '0' }}
                  onClick={() => openSignIn({ fallbackRedirectUrl: window.location.href })}
                >
                  {loginToBuyText}
                </Button>
              ) : (
                <>
                  {isPremium && (
                    <p style={{ textAlign: 'center', fontSize: 'var(--text-small)', color: 'var(--text-secondary)', margin: '0 0 10px 0' }}>
                      ✓ {alreadyActiveText} · {tSub('renewHint')}
                    </p>
                  )}
                  <PayPalV6Button
                    tier={selectedPlan.tier}
                    color={selectedPlan.color}
                    onSuccess={() => {
                      setPaymentSuccess(true);
                      setTimeout(() => {
                        window.location.href = localePath(locale, '/generate');
                      }, 2000);
                    }}
                    onError={(msg) => setPaymentError(msg)}
                  />
                  <p style={{ textAlign: 'center', fontSize: 'var(--text-small)', color: 'var(--text-secondary)', margin: '10px 0 0 0' }}>
                    {t('preview.oneTimePayment')}
                  </p>
                </>
              )}
            </div>
          </section>
        )}
        </div>
      </section>

      {/* Band 2 · 暖白：Premium Features Preview Showcase 标题 + Row 1 */}
      <section className="band band-white">
        <div className="container" style={{ padding: '0 24px', maxWidth: '1000px' }}>
          <h2 style={{ textAlign: 'center', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', color: 'var(--text-strong)', marginBottom: '16px' }}>
            {t('preview.title')}
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', maxWidth: '600px', margin: '0 auto 56px' }}>
            {t('preview.subtitle')}
          </p>

            {/* Row 1: Wu Xing & I Ching */}
            <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap', position: 'relative', marginBottom: 0, textAlign: 'left' }}>
              <span className="ghost-character" aria-hidden="true" style={{ top: '-10px', right: '10px' }}>卦</span>
              <div style={{ flex: '1.5', minWidth: '280px' }}>
                <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>Preview 01 · 易经五行</span>
                <h4 className="editorial-title" style={{ fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', margin: '8px 0 16px 0' }}>
                  {t('preview.wuxingTitle')}
                </h4>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-primary)', lineHeight: 'var(--leading-body)', marginBottom: '12px' }}>
                  {t('preview.wuxingDesc1')}
                </p>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-secondary)', lineHeight: 'var(--leading-body)', margin: 0 }}>
                  {t('preview.wuxingDesc2')}
                </p>
              </div>
              {/* Visual simulation box */}
              <div className="editorial-frame" style={{ flex: '1', minWidth: '280px', padding: '24px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', minHeight: '180px', background: 'var(--surface-elevated)' }}>
                {/* Bagua */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', scale: '1.05' }}>
                  <svg viewBox="0 0 120 120" width="90" height="90">
                    <polygon points="60,5 99,21 115,60 99,99 60,115 21,99 5,60 21,21" fill="none" stroke="#D32F2F" strokeWidth="1" opacity="0.4" />
                    <circle cx="60" cy="60" r="30" fill="none" stroke="#111" strokeWidth="1" />
                    <path d="M60,30 A15,15 0 0,0 60,60 A15,15 0 0,1 60,90 A30,30 0 0,1 60,30 Z" fill="#111" />
                    <circle cx="60" cy="45" r="3" fill="#FFF" />
                    <circle cx="60" cy="75" r="3" fill="#111" />
                    <g stroke="#D32F2F" strokeWidth="2.5">
                      <line x1="20" y1="110" x2="100" y2="110" />
                      <line x1="20" y1="102" x2="55" y2="102" /> <line x1="65" y1="102" x2="100" y2="102" />
                      <line x1="20" y1="94" x2="100" y2="94" />
                    </g>
                  </svg>
                  <span style={{ fontSize: 'var(--text-small)', color: 'var(--text-secondary)', fontWeight: 'var(--weight-strong)', marginTop: '6px' }}>{t('preview.wuxingTrigram')}</span>
                </div>
                {/* Pentagram */}
                <div style={{ display: 'flex', scale: '1.05' }}>
                  <svg viewBox="0 0 200 200" width="110" height="110" style={{ overflow: 'visible' }}>
                    <g stroke="#E0E0E0" strokeWidth="1" strokeDasharray="3" fill="none">
                      <line x1="100" y1="30" x2="147" y2="155" /><line x1="147" y1="155" x2="24" y2="75" /><line x1="24" y1="75" x2="176" y2="75" /><line x1="176" y1="75" x2="53" y2="155" /><line x1="53" y1="155" x2="100" y2="30" />
                    </g>
                    <circle cx="100" cy="100" r="72" stroke="#E0E0E0" strokeWidth="1" fill="none" strokeDasharray="2" />
                    <line x1="53" y1="155" x2="176" y2="75" stroke="#D32F2F" strokeWidth="2.5" />
                    <circle cx="100" cy="30" r="12" fill="#F4EDDF" stroke="#8E8D8A" strokeWidth="2" /><text x="100" y="34" fontSize="13" fontWeight="600" textAnchor="middle">木</text>
                    <circle cx="176" cy="75" r="12" fill="var(--element-fire)" stroke="#FFF" strokeWidth="2" /><text x="176" y="79" fontSize="13" fontWeight="600" textAnchor="middle" fill="#FFF">火</text>
                    <circle cx="147" cy="155" r="12" fill="#F4EDDF" stroke="#8E8D8A" strokeWidth="2" /><text x="147" y="159" fontSize="13" fontWeight="600" textAnchor="middle">土</text>
                    <circle cx="53" cy="155" r="12" fill="var(--element-metal)" stroke="#FFF" strokeWidth="2" /><text x="53" y="159" fontSize="13" fontWeight="600" textAnchor="middle" fill="#FFF">金</text>
                    <circle cx="24" cy="75" r="12" fill="#F4EDDF" stroke="#8E8D8A" strokeWidth="2" /><text x="24" y="79" fontSize="13" fontWeight="600" textAnchor="middle">水</text>
                  </svg>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Band 3 · 暖纸：Row 2 Premium Customized Naming Options */}
      <section className="band band-paper">
        <div className="container" style={{ padding: '0 24px', maxWidth: '1000px' }}>
            <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap', position: 'relative', marginBottom: 0, textAlign: 'left' }}>
              <span className="ghost-character" aria-hidden="true" style={{ top: '-10px', right: '10px' }}>名</span>
              <div style={{ flex: '1.2', minWidth: '280px' }}>
                <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>Preview 02 · 个性定制</span>
                <h4 className="editorial-title" style={{ fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', margin: '8px 0 16px 0' }}>
                  {t('preview.customNamingTitle')}
                </h4>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-primary)', lineHeight: 'var(--leading-body)', marginBottom: '12px' }}>
                  {t('preview.customNamingDesc1')}
                </p>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-secondary)', lineHeight: 'var(--leading-body)', margin: 0 }}>
                  {t('preview.customNamingDesc2')}
                </p>
              </div>
              {/* Visual simulation box for Custom Naming Options (Stylized premium form elements) */}
              <div className="editorial-frame" style={{
                flex: '1.8',
                minWidth: '280px',
                background: 'var(--surface-elevated)',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                minHeight: '200px'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: 'var(--text-label)', fontWeight: 'var(--weight-strong)', lineHeight: 'var(--leading-label)', color: 'var(--text-secondary)' }}>Birth Date / 出生日期 (YYYY/MM/DD)</span>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <div style={{
                      flex: 2,
                      background: 'var(--surface-color)',
                      border: '1px solid var(--primary-color)',
                      padding: '8px 12px',
                      fontSize: 'var(--text-label)',
                      borderRadius: '4px',
                      color: 'var(--text-primary)',
                      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)',
                      fontWeight: 'var(--weight-strong)'
                    }}>
                      1999 <span style={{ fontSize: 'var(--text-small)', color: 'var(--text-secondary)', fontWeight: 'var(--weight-regular)', marginLeft: '4px' }}>Year (年)</span>
                    </div>
                    <div style={{
                      flex: 1.5,
                      background: 'var(--surface-color)',
                      border: '1px solid var(--border-color)',
                      padding: '8px 12px',
                      fontSize: 'var(--text-label)',
                      borderRadius: '4px',
                      color: 'var(--text-primary)',
                      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
                    }}>
                      10 <span style={{ fontSize: 'var(--text-small)', color: 'var(--text-secondary)', marginLeft: '4px' }}>Month (月)</span>
                    </div>
                    <div style={{
                      flex: 1.5,
                      background: 'var(--surface-color)',
                      border: '1px solid var(--border-color)',
                      padding: '8px 12px',
                      fontSize: 'var(--text-label)',
                      borderRadius: '4px',
                      color: 'var(--text-primary)',
                      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
                    }}>
                      24 <span style={{ fontSize: 'var(--text-small)', color: 'var(--text-secondary)', marginLeft: '4px' }}>Day (日)</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: 'var(--text-label)', fontWeight: 'var(--weight-strong)', lineHeight: 'var(--leading-label)', color: 'var(--text-secondary)' }}>Five Elements Bias / 五行偏好</span>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ padding: '4px 10px', fontSize: 'var(--text-small)', borderRadius: '4px', background: 'var(--surface-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>Wood (木)</span>
                    <span style={{ padding: '4px 10px', fontSize: 'var(--text-small)', borderRadius: '4px', background: 'var(--surface-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>Fire (火)</span>
                    <span style={{ padding: '4px 10px', fontSize: 'var(--text-small)', borderRadius: '4px', background: 'var(--surface-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>Earth (土)</span>
                    <span style={{ padding: '4px 10px', fontSize: 'var(--text-small)', borderRadius: '4px', background: 'var(--surface-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}>Metal (金)</span>
                    <span style={{ padding: '4px 10px', fontSize: 'var(--text-small)', borderRadius: '4px', background: 'var(--primary-color)', color: 'var(--text-on-primary)', fontWeight: 'var(--weight-strong)' }}>Water (水) ✨</span>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid #EEE' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontSize: 'var(--text-label)', fontWeight: 'var(--weight-strong)', lineHeight: 'var(--leading-label)', color: 'var(--text-secondary)' }}>Yin & Yang Balance / 阴阳调和</span>
                    <span style={{ fontSize: 'var(--text-small)', color: 'var(--element-wood)', fontWeight: 'var(--weight-strong)' }}>☯️ Perfectly Harmonized (阴阳平衡)</span>
                  </div>
                  <div style={{ width: '80px', height: '6px', background: 'var(--surface-elevated)', borderRadius: '3px', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 'calc(50% - 5px)', top: '-2px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary-color)' }} />
                  </div>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Band 4 · 暖白：Row 3 Personal Custom Seal Stamp */}
      <section className="band band-white">
        <div className="container" style={{ padding: '0 24px', maxWidth: '1000px' }}>
            <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap', flexDirection: 'row-reverse', position: 'relative', marginBottom: 0, textAlign: 'left' }}>
              <span className="ghost-character" aria-hidden="true" style={{ top: '-10px', left: '10px' }}>印</span>
              <div style={{ flex: '1.2', minWidth: '280px' }}>
                <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>Preview 03 · 专属印章</span>
                <h4 className="editorial-title" style={{ fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', margin: '8px 0 16px 0' }}>
                  {t('preview.sealTitle')}
                </h4>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-primary)', lineHeight: 'var(--leading-body)', marginBottom: '12px' }}>
                  {t('preview.sealDesc1')}
                </p>
                {String(t('preview.sealDesc2'))
                  .split(/\n\n+/)
                  .map((para, i) => (
                    <p
                      key={i}
                      style={{
                        fontSize: 'var(--text-body)',
                        color: 'var(--text-secondary)',
                        lineHeight: 'var(--leading-body)',
                        margin: 0,
                        ...(i > 0 ? { marginTop: 'var(--para-gap)' } : {}),
                      }}
                    >
                      {para}
                    </p>
                  ))}
              </div>
              {/* Visual simulation box for Seal (Directly matches user's mockup) */}
              <div className="editorial-frame" style={{
                flex: '1.8',
                minWidth: '280px',
                background: 'var(--surface-elevated)',
                padding: '20px',
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px'
              }}>
                {/* View 1: Stamped */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '100px',
                    height: '100px',
                    border: '6px solid var(--primary-color)',
                    borderRadius: '4px',
                    padding: '4px',
                    backgroundColor: 'var(--surface-elevated)',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gridTemplateRows: '1fr 1fr',
                    gap: '4px',
                    color: 'var(--primary-color)',
                    boxShadow: '0 4px 12px rgba(211,47,47,0.06)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                      <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-name)' }}>清</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                      <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-name)' }}>钱</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                      <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-name)' }}>印</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                      <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-name)' }}>熙</span>
                    </div>
                  </div>
                  <span style={{ fontSize: 'var(--text-small)', color: 'var(--text-secondary)', fontWeight: 'var(--weight-regular)' }}>{t('preview.sealStamped')}</span>
                </div>
                {/* View 2: Upright */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '100px', height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img src="/images/jade_seal_upright.webp" alt="Upright Jade Seal" width={100} height={100} loading="lazy" decoding="async" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                  <span style={{ fontSize: 'var(--text-small)', color: 'var(--text-secondary)', fontWeight: 'var(--weight-regular)' }}>{t('preview.sealUpright')}</span>
                </div>
                {/* View 3: Bottom */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '100px', height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img src="/images/jade_seal_side.webp" alt="Jade Seal Bottom" width={100} height={100} loading="lazy" decoding="async" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                  <span style={{ fontSize: 'var(--text-small)', color: 'var(--text-secondary)', fontWeight: 'var(--weight-regular)' }}>{t('preview.sealBottom')}</span>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Band 5 · 暖纸：Row 4 Vector Calligraphy Wallpapers */}
      <section className="band band-paper">
        <div className="container" style={{ padding: '0 24px', maxWidth: '1000px' }}>
            <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap', position: 'relative', marginBottom: 0, textAlign: 'left' }}>
              <span className="ghost-character" aria-hidden="true" style={{ top: '-10px', right: '10px' }}>书</span>
              <div style={{ flex: '1.5', minWidth: '280px' }}>
                <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>Preview 04 · 精美壁纸</span>
                <h4 className="editorial-title" style={{ fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', margin: '8px 0 16px 0' }}>
                  {t('preview.wallpaperTitle')}
                </h4>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-primary)', lineHeight: 'var(--leading-body)', marginBottom: '16px' }}>
                  {t('preview.wallpaperDesc1')}
                </p>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-secondary)', lineHeight: 'var(--leading-body)', margin: 0 }}>
                  {t('preview.wallpaperDesc2')}
                </p>
              </div>
              {/* Visual simulation box for Wallpapers */}
              <div className="editorial-frame" style={{ flex: '1.2', minWidth: '300px', background: 'var(--surface-elevated)', padding: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', minHeight: '200px' }}>
                <div style={{ width: '110px', height: '190px', borderRadius: '8px', border: '3px solid #333', overflow: 'hidden', boxShadow: '0 6px 16px rgba(0,0,0,0.15)', display: 'flex' }}>
                  <img src="/images/wallpapers/pricing_wp_panda.webp" alt="Panda Wallpaper Preview" width={110} height={190} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ width: '110px', height: '190px', borderRadius: '8px', border: '3px solid #333', overflow: 'hidden', boxShadow: '0 6px 16px rgba(0,0,0,0.15)', display: 'flex' }}>
                  <img src="/images/wallpapers/pricing_wp_boat.webp" alt="Boat Wallpaper Preview" width={110} height={190} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Band 6 · 暖白：Row 5 Interactive Stroke Writing */}
      <section className="band band-white">
        <div className="container" style={{ padding: '0 24px', maxWidth: '1000px' }}>
            <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap', flexDirection: 'row-reverse', position: 'relative', marginBottom: 0, textAlign: 'left' }}>
              <span className="ghost-character" aria-hidden="true" style={{ top: '-10px', left: '10px' }}>笔</span>
              <div style={{ flex: '1.5', minWidth: '280px' }}>
                <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>Preview 05 · 笔画顺序</span>
                <h4 className="editorial-title" style={{ fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', margin: '8px 0 16px 0' }}>
                  {t('preview.strokeTitle')}
                </h4>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-primary)', lineHeight: 'var(--leading-body)', marginBottom: '16px' }}>
                  {t('preview.strokeDesc1')}
                </p>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-secondary)', lineHeight: 'var(--leading-body)', margin: 0 }}>
                  {t('preview.strokeDesc2')}
                </p>
              </div>
              <div className="editorial-frame" style={{ flex: '1', minWidth: '280px', background: 'var(--surface-elevated)', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '14px', minHeight: '180px' }}>
                <div style={{ fontSize: 'var(--text-h2)', fontFamily: 'var(--font-serif-cn)', fontWeight: 'var(--weight-strong)', color: 'var(--text-strong)', border: '1px dashed var(--primary-color)', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-color)', position: 'relative', borderRadius: '4px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                  书
                  <div style={{ position: 'absolute', top: 6, left: 12, width: 8, height: 8, borderLeft: '2px solid #D32F2F', borderTop: '2px solid #D32F2F', transform: 'rotate(-45deg)' }} />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ padding: '4px 12px', fontSize: 'var(--text-small)', background: 'var(--primary-color)', color: 'var(--text-on-primary)', borderRadius: '4px', fontWeight: 'var(--weight-strong)', cursor: 'default' }}>▶ {t('preview.play')}</span>
                  <span style={{ padding: '4px 12px', fontSize: 'var(--text-small)', background: 'var(--surface-elevated)', color: 'var(--text-primary)', borderRadius: '4px', fontWeight: 'var(--weight-strong)', cursor: 'default' }}>⏸ {t('preview.pause')}</span>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Band 7 · 暖纸：FAQ */}
      <section className="band band-paper">
        <div className="container" style={{ padding: '0 24px', maxWidth: '1000px' }}>
        <div style={{ width: '100%' }}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: t.raw('faq.items').map((item: { question: string, answer: string }) => ({
                  '@type': 'Question',
                  name: item.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: item.answer,
                  },
                })),
              }).replace(/</g, '\\u003c'),
            }}
          />
          <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', textAlign: 'center', marginBottom: '40px', color: 'var(--text-strong)' }}>
            {t('faq.title')}
          </h2>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            width: '100%'
          }}>
            {t.raw('faq.items').map((item: { question: string, answer: string }, i: number) => {
              const isOpen = openFaqIndex === i;
              return (
                <div key={i} className="glass-panel" style={{ borderLeft: '4px solid var(--primary-color)', width: '100%', overflow: 'hidden' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-trigger-${i}`}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      padding: '20px 24px',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'var(--text-h3)',
                      lineHeight: 'var(--leading-h3)',
                      fontWeight: 'var(--weight-strong)',
                      color: 'var(--text-primary)',
                      minHeight: '44px',
                    }}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true" style={{ flexShrink: 0, fontSize: 'var(--text-h2)', color: 'var(--text-secondary)', lineHeight: 1, transition: 'transform 0.2s ease', transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    hidden={!isOpen}
                    style={{
                      padding: isOpen ? '0 24px 20px 24px' : '0 24px',
                      /* Paper & Ink：FAQ 答案属于说明性长文，走阅读字体（17px / 1.75） */
                      fontFamily: 'var(--font-reading)',
                      letterSpacing: 'var(--tracking-reading)',
                      color: 'var(--text-primary)',
                      fontSize: 'var(--text-reading)',
                      lineHeight: 'var(--leading-reading)',
                      margin: 0,
                      maxWidth: '64ch',
                    }}
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </div>
      </section>
    </>
  );
}
