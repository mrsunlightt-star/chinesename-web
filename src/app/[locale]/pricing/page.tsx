"use client";

import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { useUser, useClerk } from '@clerk/nextjs';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { useState } from 'react';
import Link from 'next/link';

// 本地化“已激活”状态文本
const alreadyActiveLabels: Record<string, string> = {
  en: "Already Active",
  de: "Bereits Aktiv",
  fr: "Déjà Actif",
  es: "Ya Activo",
  "pt-BR": "Já Ativo",
  ko: "이미 활성화됨",
  ru: "Уже активно"
};

// 本地化“登录并购买”状态文本
const loginToBuyLabels: Record<string, string> = {
  en: "Sign In to Buy",
  de: "Einloggen zum Kaufen",
  fr: "Connexion pour acheter",
  es: "Iniciar sesión para comprar",
  "pt-BR": "Entrar para Comprar",
  ko: "로그인하여 구매",
  ru: "Войдите, чтобы купить"
};

export default function PricingPage() {
  const t = useTranslations('pricing');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const { user, isLoaded, isSignedIn } = useUser();
  const { openSignIn } = useClerk();

  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);

  const isPremium = user?.publicMetadata?.isPremium === true;
  const paypalClientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "sb";

  const alreadyActiveText = alreadyActiveLabels[locale] || alreadyActiveLabels.en;
  const loginToBuyText = loginToBuyLabels[locale] || loginToBuyLabels.en;

  return (
    <PayPalScriptProvider options={{ clientId: paypalClientId, currency: "USD" }}>
      <div className="container" style={{ padding: '60px 24px', maxWidth: '1000px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '12px' }}>
            {t('title')}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
            {t('subtitle')}
          </p>
        </div>

        {paymentSuccess && (
          <div style={{ 
            background: 'rgba(76,175,80,0.1)', 
            border: '1px solid var(--element-wood)', 
            color: 'var(--element-wood)', 
            padding: '16px', 
            borderRadius: 'var(--radius-sm)', 
            marginBottom: '32px', 
            textAlign: 'center',
            fontWeight: 600
          }}>
            🎉 {t('preview.successMessage')}
          </div>
        )}

        {paymentError && (
          <div style={{ 
            background: 'rgba(244,67,54,0.1)', 
            border: '1px solid var(--element-fire)', 
            color: 'var(--element-fire)', 
            padding: '16px', 
            borderRadius: 'var(--radius-sm)', 
            marginBottom: '32px', 
            textAlign: 'center',
            fontWeight: 600
          }}>
            ⚠️ {t('preview.errorMessage')}{paymentError}
          </div>
        )}

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '24px',
          alignItems: 'start'
        }}>
          {/* Free Tier */}
          <div className="glass-panel" style={{ padding: '32px 24px', minHeight: '520px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>{t('free.name')}</h2>
              <div style={{ marginBottom: '24px' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{t('free.price')}</span>
                <span style={{ color: 'var(--text-secondary)' }}> / {t('free.period')}</span>
              </div>
              
              <ul style={{ listStyle: 'none', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0 }}>
                {t.raw('free.features').map((feature: string, i: number) => (
                  <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.95rem' }}>
                    <span style={{ color: 'var(--element-wood)' }}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <Link href={`/${locale}/generate`} style={{ width: '100%' }}>
              <Button variant="outline" size="lg" style={{ width: '100%' }}>
                {t('free.cta')}
              </Button>
            </Link>
          </div>

          {/* 24-Hour Day Pass Tier */}
          <div className="glass-panel" style={{ padding: '32px 24px', minHeight: '520px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '2px solid var(--primary-color)', position: 'relative' }}>
            <div style={{ 
              position: 'absolute', 
              top: '-14px', 
              left: '50%', 
              transform: 'translateX(-50%)',
              background: 'var(--primary-color)',
              color: 'white',
              padding: '2px 12px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              fontWeight: 600,
              whiteSpace: 'nowrap'
            }}>
              {t('dayPass.badge')}
            </div>
            
            <div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '12px', color: 'var(--primary-color)' }}>{t('dayPass.name')}</h2>
              <div style={{ marginBottom: '24px' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{t('dayPass.price')}</span>
                <span style={{ color: 'var(--text-secondary)' }}> / {t('dayPass.period')}</span>
              </div>
              
              <ul style={{ listStyle: 'none', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0 }}>
                {t.raw('dayPass.features').map((feature: string, i: number) => (
                  <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.95rem' }}>
                    <span style={{ color: 'var(--primary-color)' }}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {!isLoaded ? (
                <Button variant="primary" size="lg" style={{ width: '100%' }} isLoading={true}>
                  {tCommon('loading')}
                </Button>
              ) : !isSignedIn ? (
                <Button variant="primary" size="lg" style={{ width: '100%' }} onClick={() => openSignIn({ fallbackRedirectUrl: window.location.href })}>
                  {loginToBuyText}
                </Button>
              ) : isPremium ? (
                <Button variant="primary" size="lg" style={{ width: '100%' }} disabled>
                  ✓ {alreadyActiveText}
                </Button>
              ) : (
                <div style={{ width: '100%', minHeight: '40px' }}>
                  <PayPalButtons
                    style={{ layout: "horizontal", color: "gold", shape: "rect", height: 40, tagline: false }}
                    createOrder={async () => {
                      setPaymentError(null);
                      const res = await fetch('/api/paypal/create', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ tier: 'day_pass' }),
                      });
                      if (!res.ok) {
                        const text = await res.text();
                        let errMsg = 'Failed to create order';
                        try {
                          const err = JSON.parse(text) as { error?: string };
                          errMsg = err.error || errMsg;
                        } catch {
                          errMsg = text || errMsg;
                        }
                        throw new Error(errMsg);
                      }
                      const data = await res.json() as { id: string };
                      return data.id;
                    }}
                    onApprove={async (data) => {
                      try {
                        const res = await fetch('/api/paypal/capture', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ orderId: data.orderID }),
                        });
                        if (!res.ok) {
                          const text = await res.text();
                          let errMsg = 'Failed to capture payment';
                          try {
                            const err = JSON.parse(text) as { error?: string };
                            errMsg = err.error || errMsg;
                          } catch {
                            errMsg = text || errMsg;
                          }
                          throw new Error(errMsg);
                        }
                        const result = await res.json() as { success: boolean };
                        if (result.success) {
                          setPaymentSuccess(true);
                          setTimeout(() => {
                            window.location.href = `/${locale}/generate`;
                          }, 2000);
                        }
                      } catch (err: any) {
                        setPaymentError(err.message || 'Capture failed');
                      }
                    }}
                    onError={(err) => {
                      setPaymentError('PayPal SDK Error occurred');
                      console.error(err);
                    }}
                  />
                </div>
              )}
              <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
                {t('preview.oneTimePayment')}
              </p>
            </div>
          </div>

          {/* Monthly Premium Tier */}
          <div className="glass-panel" style={{ padding: '32px 24px', minHeight: '520px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '1px solid var(--border-color)', position: 'relative' }}>
            <div style={{ 
              position: 'absolute', 
              top: '-14px', 
              left: '50%', 
              transform: 'translateX(-50%)',
              background: 'var(--text-primary)',
              color: 'var(--surface-color)',
              padding: '2px 12px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              fontWeight: 600,
              whiteSpace: 'nowrap'
            }}>
              {t('premium.badge')}
            </div>
            
            <div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '12px', color: 'var(--text-primary)' }}>{t('premium.name')}</h2>
              <div style={{ marginBottom: '24px' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{t('premium.price')}</span>
                <span style={{ color: 'var(--text-secondary)' }}> / {t('premium.period')}</span>
              </div>
              
              <ul style={{ listStyle: 'none', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0 }}>
                {t.raw('premium.features').map((feature: string, i: number) => (
                  <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.95rem' }}>
                    <span style={{ color: 'var(--text-primary)' }}>✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {!isLoaded ? (
                <Button variant="outline" size="lg" style={{ width: '100%' }} isLoading={true}>
                  {tCommon('loading')}
                </Button>
              ) : !isSignedIn ? (
                <Button variant="outline" size="lg" style={{ width: '100%', borderColor: 'var(--text-primary)', color: 'var(--text-primary)' }} onClick={() => openSignIn({ fallbackRedirectUrl: window.location.href })}>
                  {loginToBuyText}
                </Button>
              ) : isPremium ? (
                <Button variant="outline" size="lg" style={{ width: '100%', borderColor: 'var(--text-primary)', color: 'var(--text-primary)' }} disabled>
                  ✓ {alreadyActiveText}
                </Button>
              ) : (
                <div style={{ width: '100%', minHeight: '40px' }}>
                  <PayPalButtons
                    style={{ layout: "horizontal", color: "blue", shape: "rect", height: 40, tagline: false }}
                    createOrder={async () => {
                      setPaymentError(null);
                      const res = await fetch('/api/paypal/create', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ tier: 'monthly_premium' }),
                      });
                      if (!res.ok) {
                        const text = await res.text();
                        let errMsg = 'Failed to create order';
                        try {
                          const err = JSON.parse(text) as { error?: string };
                          errMsg = err.error || errMsg;
                        } catch {
                          errMsg = text || errMsg;
                        }
                        throw new Error(errMsg);
                      }
                      const data = await res.json() as { id: string };
                      return data.id;
                    }}
                    onApprove={async (data) => {
                      try {
                        const res = await fetch('/api/paypal/capture', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ orderId: data.orderID }),
                        });
                        if (!res.ok) {
                          const text = await res.text();
                          let errMsg = 'Failed to capture payment';
                          try {
                            const err = JSON.parse(text) as { error?: string };
                            errMsg = err.error || errMsg;
                          } catch {
                            errMsg = text || errMsg;
                          }
                          throw new Error(errMsg);
                        }
                        const result = await res.json() as { success: boolean };
                        if (result.success) {
                          setPaymentSuccess(true);
                          setTimeout(() => {
                            window.location.href = `/${locale}/generate`;
                          }, 2000);
                        }
                      } catch (err: any) {
                        setPaymentError(err.message || 'Capture failed');
                      }
                    }}
                    onError={(err) => {
                      setPaymentError('PayPal SDK Error occurred');
                      console.error(err);
                    }}
                  />
                </div>
              )}
              <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
                {t('preview.termsOfService')}
              </p>
            </div>
          </div>
        </div>

        {/* Premium Features Preview Showcase Section */}
        <div style={{ marginTop: '80px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.8rem', color: 'var(--primary-color)', marginBottom: '16px' }}>
            {t('preview.title')}
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto 40px' }}>
            {t('preview.subtitle')}
          </p>

          <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            gap: '32px', 
            textAlign: 'left' 
          }}>
            {/* Row 1: Wu Xing & I Ching */}
            <div className="glass-panel" style={{ padding: '36px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ flex: '1.5', minWidth: '280px' }}>
                <h4 style={{ fontSize: '1.4rem', color: 'var(--primary-color)', margin: '0 0 16px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {t('preview.wuxingTitle')}
                </h4>
                <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.7, marginBottom: '16px' }}>
                  {t('preview.wuxingDesc1')}
                </p>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {t('preview.wuxingDesc2')}
                </p>
              </div>
              {/* Visual simulation box */}
              <div style={{ flex: '1', minWidth: '280px', background: '#FAF9F6', borderRadius: '8px', padding: '24px', border: '1px solid rgba(211,47,47,0.1)', display: 'flex', justifyContent: 'space-around', alignItems: 'center', minHeight: '180px', boxShadow: 'var(--shadow-sm)' }}>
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
                  <span style={{ fontSize: '0.7rem', color: '#D32F2F', fontWeight: 'bold', marginTop: '6px' }}>{t('preview.wuxingTrigram')}</span>
                </div>
                {/* Pentagram */}
                <div style={{ display: 'flex', scale: '1.05' }}>
                  <svg viewBox="0 0 200 200" width="110" height="110" style={{ overflow: 'visible' }}>
                    <g stroke="#E0E0E0" strokeWidth="1" strokeDasharray="3" fill="none">
                      <line x1="100" y1="30" x2="147" y2="155" /><line x1="147" y1="155" x2="24" y2="75" /><line x1="24" y1="75" x2="176" y2="75" /><line x1="176" y1="75" x2="53" y2="155" /><line x1="53" y1="155" x2="100" y2="30" />
                    </g>
                    <circle cx="100" cy="100" r="72" stroke="#E0E0E0" strokeWidth="1" fill="none" strokeDasharray="2" />
                    <line x1="53" y1="155" x2="176" y2="75" stroke="#D32F2F" strokeWidth="2.5" />
                    <circle cx="100" cy="30" r="12" fill="#FAF9F6" stroke="#8E8D8A" strokeWidth="2" /><text x="100" y="34" fontSize="9" fontWeight="bold" textAnchor="middle">木</text>
                    <circle cx="176" cy="75" r="12" fill="var(--element-fire)" stroke="#FFF" strokeWidth="2" /><text x="176" y="79" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#FFF">火</text>
                    <circle cx="147" cy="155" r="12" fill="#FAF9F6" stroke="#8E8D8A" strokeWidth="2" /><text x="147" y="159" fontSize="9" fontWeight="bold" textAnchor="middle">土</text>
                    <circle cx="53" cy="155" r="12" fill="var(--element-metal)" stroke="#FFF" strokeWidth="2" /><text x="53" y="159" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#FFF">金</text>
                    <circle cx="24" cy="75" r="12" fill="#FAF9F6" stroke="#8E8D8A" strokeWidth="2" /><text x="24" y="79" fontSize="9" fontWeight="bold" textAnchor="middle">水</text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Row 2: Premium Customized Naming Options */}
            <div className="glass-panel" style={{ padding: '36px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ flex: '1.2', minWidth: '280px' }}>
                <h4 style={{ fontSize: '1.4rem', color: 'var(--primary-color)', margin: '0 0 16px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {t('preview.customNamingTitle')}
                </h4>
                <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.7, marginBottom: '16px' }}>
                  {t('preview.customNamingDesc1')}
                </p>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {t('preview.customNamingDesc2')}
                </p>
              </div>
              {/* Visual simulation box for Custom Naming Options (Stylized premium form elements) */}
              <div style={{ 
                flex: '1.8', 
                minWidth: '280px', 
                background: '#FAF9F6', 
                borderRadius: '8px', 
                padding: '24px', 
                border: '1px solid rgba(211,47,47,0.1)', 
                display: 'flex', 
                flexDirection: 'column',
                gap: '14px',
                minHeight: '200px', 
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Birth Date / 出生日期 (YYYY/MM/DD)</span>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <div style={{ 
                      flex: 2, 
                      background: '#FFF', 
                      border: '1px solid var(--primary-color)', 
                      padding: '8px 12px', 
                      fontSize: '0.85rem', 
                      borderRadius: '4px', 
                      color: 'var(--text-primary)',
                      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)',
                      fontWeight: 600
                    }}>
                      1999 <span style={{ fontSize: '0.7rem', color: '#888', fontWeight: 400, marginLeft: '4px' }}>Year (年)</span>
                    </div>
                    <div style={{ 
                      flex: 1.5, 
                      background: '#FFF', 
                      border: '1px solid #E0E0E0', 
                      padding: '8px 12px', 
                      fontSize: '0.85rem', 
                      borderRadius: '4px', 
                      color: 'var(--text-primary)',
                      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
                    }}>
                      10 <span style={{ fontSize: '0.7rem', color: '#888', marginLeft: '4px' }}>Month (月)</span>
                    </div>
                    <div style={{ 
                      flex: 1.5, 
                      background: '#FFF', 
                      border: '1px solid #E0E0E0', 
                      padding: '8px 12px', 
                      fontSize: '0.85rem', 
                      borderRadius: '4px', 
                      color: 'var(--text-primary)',
                      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
                    }}>
                      24 <span style={{ fontSize: '0.7rem', color: '#888', marginLeft: '4px' }}>Day (日)</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Five Elements Bias / 五行偏好</span>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ padding: '4px 10px', fontSize: '0.75rem', borderRadius: '4px', background: 'rgba(0,0,0,0.03)', color: '#666', border: '1px solid #E0E0E0' }}>Wood (木)</span>
                    <span style={{ padding: '4px 10px', fontSize: '0.75rem', borderRadius: '4px', background: 'rgba(0,0,0,0.03)', color: '#666', border: '1px solid #E0E0E0' }}>Fire (火)</span>
                    <span style={{ padding: '4px 10px', fontSize: '0.75rem', borderRadius: '4px', background: 'rgba(0,0,0,0.03)', color: '#666', border: '1px solid #E0E0E0' }}>Earth (土)</span>
                    <span style={{ padding: '4px 10px', fontSize: '0.75rem', borderRadius: '4px', background: 'rgba(0,0,0,0.03)', color: '#666', border: '1px solid #E0E0E0' }}>Metal (金)</span>
                    <span style={{ padding: '4px 10px', fontSize: '0.75rem', borderRadius: '4px', background: '#D32F2F', color: '#FFF', fontWeight: 600 }}>Water (水) ✨</span>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid #EEE' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Yin & Yang Balance / 阴阳调和</span>
                    <span style={{ fontSize: '0.7rem', color: '#4CAF50', fontWeight: 600 }}>☯️ Perfectly Harmonized (阴阳平衡)</span>
                  </div>
                  <div style={{ width: '80px', height: '6px', background: '#E0E0E0', borderRadius: '3px', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 'calc(50% - 5px)', top: '-2px', width: '10px', height: '10px', borderRadius: '50%', background: '#D32F2F' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Row 3: Personal Custom Seal Stamp */}
            <div className="glass-panel" style={{ padding: '36px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap', flexDirection: 'row-reverse' }}>
              <div style={{ flex: '1.2', minWidth: '280px' }}>
                <h4 style={{ fontSize: '1.4rem', color: 'var(--primary-color)', margin: '0 0 16px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {t('preview.sealTitle')}
                </h4>
                <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.7, marginBottom: '16px' }}>
                  {t('preview.sealDesc1')}
                </p>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {t('preview.sealDesc2')}
                </p>
              </div>
              {/* Visual simulation box for Seal (Directly matches user's mockup) */}
              <div style={{ 
                flex: '1.8', 
                minWidth: '280px', 
                background: '#FAF9F6', 
                borderRadius: '8px', 
                padding: '20px', 
                border: '1px solid rgba(211,47,47,0.1)', 
                display: 'flex', 
                justifyContent: 'space-around', 
                alignItems: 'center', 
                flexWrap: 'wrap',
                gap: '16px',
                boxShadow: 'var(--shadow-sm)'
              }}>
                {/* View 1: Stamped */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ 
                    width: '100px', 
                    height: '100px', 
                    border: '6px solid var(--primary-color)', 
                    borderRadius: '4px', 
                    padding: '4px', 
                    backgroundColor: '#FAF9F6', 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gridTemplateRows: '1fr 1fr', 
                    gap: '4px', 
                    color: 'var(--primary-color)',
                    boxShadow: '0 4px 12px rgba(211,47,47,0.06)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                      <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '1.6rem', lineHeight: 1 }}>清</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                      <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '1.6rem', lineHeight: 1 }}>钱</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                      <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '1.6rem', lineHeight: 1 }}>印</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                      <span style={{ fontFamily: 'var(--font-calligraphy)', fontSize: '1.6rem', lineHeight: 1 }}>熙</span>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{t('preview.sealStamped')}</span>
                </div>
                {/* View 2: Upright */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '100px', height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img src="/images/jade_seal_upright.png" alt="Upright Jade Seal" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{t('preview.sealUpright')}</span>
                </div>
                {/* View 3: Bottom */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '100px', height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img src="/images/jade_seal_side.png" alt="Jade Seal Bottom" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{t('preview.sealBottom')}</span>
                </div>
              </div>
            </div>

            {/* Row 3: Vector Calligraphy Wallpapers */}
            <div className="glass-panel" style={{ padding: '36px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ flex: '1.5', minWidth: '280px' }}>
                <h4 style={{ fontSize: '1.4rem', color: 'var(--primary-color)', margin: '0 0 16px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {t('preview.wallpaperTitle')}
                </h4>
                <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.7, marginBottom: '16px' }}>
                  {t('preview.wallpaperDesc1')}
                </p>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {t('preview.wallpaperDesc2')}
                </p>
              </div>
              {/* Visual simulation box for Wallpapers */}
              <div style={{ flex: '1.2', minWidth: '300px', background: '#FAF9F6', borderRadius: '8px', padding: '20px', border: '1px solid rgba(211,47,47,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', minHeight: '200px', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: '110px', height: '190px', borderRadius: '8px', border: '3px solid #333', overflow: 'hidden', boxShadow: '0 6px 16px rgba(0,0,0,0.15)', display: 'flex' }}>
                  <img src="/images/wallpapers/pricing_wp_panda.png" alt="Panda Wallpaper Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ width: '110px', height: '190px', borderRadius: '8px', border: '3px solid #333', overflow: 'hidden', boxShadow: '0 6px 16px rgba(0,0,0,0.15)', display: 'flex' }}>
                  <img src="/images/wallpapers/pricing_wp_boat.png" alt="Boat Wallpaper Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
            </div>

            {/* Row 4: Interactive Stroke Writing */}
            <div className="glass-panel" style={{ padding: '36px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap', flexDirection: 'row-reverse' }}>
              <div style={{ flex: '1.5', minWidth: '280px' }}>
                <h4 style={{ fontSize: '1.4rem', color: 'var(--primary-color)', margin: '0 0 16px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {t('preview.strokeTitle')}
                </h4>
                <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.7, marginBottom: '16px' }}>
                  {t('preview.strokeDesc1')}
                </p>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {t('preview.strokeDesc2')}
                </p>
              </div>
              <div style={{ flex: '1', minWidth: '280px', background: '#FAF9F6', borderRadius: '8px', padding: '24px', border: '1px solid rgba(211,47,47,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '14px', minHeight: '180px', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ fontSize: '3rem', fontFamily: 'serif', color: '#D32F2F', border: '1px dashed #D32F2F', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFF', position: 'relative', borderRadius: '4px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                  书
                  <div style={{ position: 'absolute', top: 6, left: 12, width: 8, height: 8, borderLeft: '2px solid #D32F2F', borderTop: '2px solid #D32F2F', transform: 'rotate(-45deg)' }} />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ padding: '4px 12px', fontSize: '0.75rem', background: '#D32F2F', color: 'white', borderRadius: '4px', fontWeight: 'bold', cursor: 'default' }}>▶ {t('preview.play')}</span>
                  <span style={{ padding: '4px 12px', fontSize: '0.75rem', background: '#E0E0E0', color: '#333', borderRadius: '4px', fontWeight: 'bold', cursor: 'default' }}>⏸ {t('preview.pause')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: '80px', width: '100%' }}>
          <h3 style={{ fontSize: '1.8rem', textAlign: 'center', marginBottom: '40px', color: 'var(--primary-color)' }}>
            {t('faq.title')}
          </h3>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '24px',
            width: '100%'
          }}>
            {t.raw('faq.items').map((item: { question: string, answer: string }, i: number) => (
              <div key={i} className="glass-panel" style={{ padding: '28px', borderLeft: '4px solid var(--primary-color)', width: '100%' }}>
                <h4 style={{ fontSize: '1.15rem', marginBottom: '10px', color: 'var(--text-primary)', fontWeight: 700 }}>{item.question}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PayPalScriptProvider>
  );
}
