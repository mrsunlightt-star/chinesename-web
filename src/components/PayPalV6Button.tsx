"use client";

import { useEffect, useRef, useState } from 'react';
import { getErrorMessage } from '@/lib/errors';

// 扩展 Window 类型以支持 PayPal SDK v6
declare global {
  interface Window {
    paypal?: {
      createInstance: (options: {
        clientId: string;
        components?: string[];
        pageType?: string;
        locale?: string;
      }) => Promise<PayPalSDKInstance>;
    };
  }
}

// PayPal SDK v6 实例类型
interface PayPalSDKInstance {
  findEligibleMethods: () => Promise<{
    isEligible: (method: string) => boolean;
    getDetails?: (method: string) => PayPalMethodDetails;
  }>;
  createPayPalOneTimePaymentSession: (options: PaymentSessionOptions) => PaymentSession;
  // v6 SDK: 卡字段会话方法名是 createCardFieldsOneTimePaymentSession（无参数）
  createCardFieldsOneTimePaymentSession: () => CardFieldsOneTimePaymentSession;
}

/** PayPal 支付方式详情（findEligibleMethods 返回的最小结构） */
interface PayPalMethodDetails {
  name?: string;
  type?: string;
}

// PayPal 钱包支付会话
interface PaymentSessionOptions {
  onApprove: (data: { orderId: string }) => Promise<void> | void;
  onCancel?: (data: { orderId?: string }) => void;
  onError?: (error: unknown) => void;
}

interface PaymentSession {
  start: (
    options: { presentationMode: string },
    orderPromise: Promise<{ orderId: string }>
  ) => Promise<void>;
}

// 卡字段一次性支付会话（v6 SDK Card Fields）
interface CardFieldsOneTimePaymentSession {
  // v6 SDK: createCardFieldsComponent 返回 DOM 元素（不是 Web Component 标签）
  createCardFieldsComponent: (options: {
    type: 'number' | 'expiry' | 'cvv';
    placeholder?: string;
  }) => HTMLElement;
  // v6 SDK: submit 接收 orderId 字符串 + billingAddress，返回 { data, state }
  // state: 'succeeded' | 'canceled' | 'failed'
  submit: (
    orderId: string,
    options?: {
      billingAddress?: {
        postalCode?: string;
        countryCode?: string;
      };
    }
  ) => Promise<{ data: PayPalCardSubmitData; state: 'succeeded' | 'canceled' | 'failed' }>;
}

/** 卡字段 submit 返回的数据（仅声明代码实际访问的字段） */
interface PayPalCardSubmitData {
  orderId?: string;
  message?: string;
}

// 模块级共享：确保 SDK 脚本只加载一次，SDK 实例只创建一次
let scriptLoadPromise: Promise<void> | null = null;
let instancePromise: Promise<PayPalSDKInstance> | null = null;
// 缓存 findEligibleMethods 结果:pricing 页面有 2 个 PayPalV6Button 实例,
// 避免重复调用 PayPal 后端查可用支付方式(节省 100-300ms)
let eligibleMethodsPromise: Promise<{ isEligible: (method: string) => boolean }> | null = null;

/**
 * 根据配置的 client id 判断当前是 sandbox 还是 live 环境
 * PayPal sandbox client id 较长（通常 80 字符，以 "A" 开头）；
 * live client id 较短（约 20 字符，以 "A" 开头）。
 */
function isSandboxClient(): boolean {
  const raw = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '';
  // 显式标记优先
  if (process.env.NEXT_PUBLIC_PAYPAL_ENV === 'sandbox') return true;
  if (process.env.NEXT_PUBLIC_PAYPAL_ENV === 'live') return false;
  // 兜底：由于 PayPal v6 Live Client ID 长度也是 80 字符，默认使用 live，如果包含 sandbox 关键字或明确配置才为 sandbox
  return raw.toLowerCase().includes('sandbox') || raw.toLowerCase().includes('sb-');
}

/**
 * 加载 PayPal v6 SDK 脚本
 * 根据环境自动切换端点：
 *   - sandbox: https://www.sandbox.paypal.com/web-sdk/v6/core
 *   - live:    https://www.paypal.com/web-sdk/v6/core
 */
function loadPayPalScript(): Promise<void> {
  if (scriptLoadPromise) return scriptLoadPromise;
  if (typeof window !== 'undefined' && window.paypal) return Promise.resolve();

  scriptLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const host = isSandboxClient()
      ? 'https://www.sandbox.paypal.com'
      : 'https://www.paypal.com';
    script.src = `${host}/web-sdk/v6/core`;
    script.async = true;
    // fetchpriority 提示浏览器以高优先级加载 PayPal SDK(默认 async 脚本优先级低)
    // 加速 pricing 页面 PayPal 按钮出现时间
    (script as HTMLScriptElement & { fetchpriority?: string }).fetchpriority = 'high';
    script.onload = () => resolve();
    script.onerror = () => {
      scriptLoadPromise = null; // 失败时重置，允许重试
      reject(new Error('Failed to load PayPal SDK'));
    };
    document.head.appendChild(script);
  });

  return scriptLoadPromise;
}

/**
 * 获取可用支付方式(模块级缓存)。
 * pricing 页面会渲染 2 个 PayPalV6Button 实例(Day Pass + Monthly Premium),
 * findEligibleMethods 是对 PayPal 后端的网络调用,缓存后只发一次请求。
 */
function getEligibleMethods(sdk: PayPalSDKInstance): Promise<{ isEligible: (method: string) => boolean }> {
  if (!eligibleMethodsPromise) {
    eligibleMethodsPromise = sdk.findEligibleMethods().catch((err) => {
      // 失败时重置缓存,允许下次重试
      eligibleMethodsPromise = null;
      throw err;
    });
  }
  return eligibleMethodsPromise;
}

/**
 * 获取 PayPal SDK 实例（单例模式）
 * 同时加载 paypal-payments 和 card-fields 两个组件
 */
function getPayPalInstance(): Promise<PayPalSDKInstance> {
  if (instancePromise) return instancePromise;

  instancePromise = loadPayPalScript().then(() => {
    if (!window.paypal) throw new Error('PayPal SDK not available');

    const rawClientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '';
    // 防御性清洗：只保留合规的 Base64 字符
    const clientId = rawClientId.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
    if (!clientId) throw new Error('PayPal Client ID not configured');

    return window.paypal.createInstance({
      clientId,
      components: ['paypal-payments', 'card-fields'],
      pageType: 'checkout',
    });
  }).catch((err) => {
    instancePromise = null;
    throw err;
  });

  return instancePromise;
}

// 组件 Props 定义
interface PayPalV6ButtonProps {
  /** 套餐类型：day_pass（一天通行证 $1.99）或 monthly_premium（月度会员 $4.99） */
  tier: 'day_pass' | 'monthly_premium';
  /** PayPal 按钮颜色，默认 gold */
  color?: 'gold' | 'blue' | 'white' | 'black';
  /** 支付成功回调 */
  onSuccess: () => void;
  /** 支付失败回调 */
  onError: (message: string) => void;
}

/**
 * PayPal SDK v6 支付按钮组件
 *
 * 支持：
 * 1. PayPal 钱包按钮（默认显示）
 * 2. 信用卡/借记卡直付（点击 "or pay with card" 展开）
 *
 * 卡支付通过 PayPal v6 SDK Card Fields 实现：
 * - 卡号/有效期/CVV 由 PayPal iframe 托管，PCI 合规由 PayPal 承担
 * - 商家服务器永远不接触卡号
 * - billing postal code 由用户输入（用于 AVS 地址验证）
 */
export default function PayPalV6Button({
  tier,
  color = 'gold',
  onSuccess,
  onError,
}: PayPalV6ButtonProps) {
  const paypalButtonContainerRef = useRef<HTMLDivElement>(null);
  const cardNumberRef = useRef<HTMLDivElement>(null);
  const cardExpiryRef = useRef<HTMLDivElement>(null);
  const cardCvvRef = useRef<HTMLDivElement>(null);
  const cardFieldsSessionRef = useRef<CardFieldsOneTimePaymentSession | null>(null);
  const cardFieldsRenderedRef = useRef(false);

  const [isLoading, setIsLoading] = useState(true);
  const [initError, setInitError] = useState<string | null>(null);
  const [cardSupported, setCardSupported] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);
  const [cardSubmitting, setCardSubmitting] = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);
  const [postalCode, setPostalCode] = useState('');

  const initializedRef = useRef(false);

  // 使用 ref 存储最新的回调，避免闭包陈旧问题
  const callbacksRef = useRef({ onSuccess, onError });
  useEffect(() => {
    callbacksRef.current = { onSuccess, onError };
  }, [onSuccess, onError]);

  useEffect(() => {
    // 防止重复初始化（React StrictMode 下）
    if (initializedRef.current) return;
    initializedRef.current = true;

    async function initPayPal() {
      try {
        const sdk = await getPayPalInstance();
        // 模块级缓存 findEligibleMethods 结果,避免 2 个按钮实例重复调用
        const methods = await getEligibleMethods(sdk);

        // 检查 PayPal 钱包是否可用
        const paypalEligible = methods.isEligible('paypal');

        // v6 SDK: 卡字段的 eligibility key 是 'advanced_cards'（不是 'card'）
        const isCardEligible = methods.isEligible('advanced_cards');
        setCardSupported(isCardEligible);

        // PayPal 钱包按钮渲染
        if (paypalEligible) {
          const paymentSession = sdk.createPayPalOneTimePaymentSession({
            async onApprove(data) {
              try {
                const res = await fetch('/api/paypal/capture', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ orderId: data.orderId }),
                });

                if (!res.ok) {
                  const text = await res.text();
                  let errMsg = 'Payment capture failed';
                  try {
                    const parsed = JSON.parse(text);
                    errMsg = parsed.error || errMsg;
                  } catch { /* 忽略 */ }
                  throw new Error(errMsg);
                }

                const result = await res.json() as { success: boolean };
                if (result.success) {
                  callbacksRef.current.onSuccess();
                }
              } catch (err) {
                callbacksRef.current.onError(getErrorMessage(err) || 'Capture failed');
              }
            },
            onCancel() { /* 用户取消 */ },
            onError(error) {
              callbacksRef.current.onError('PayPal payment error occurred');
              console.error('PayPal payment error:', error);
            },
          });

          if (paypalButtonContainerRef.current) {
            const btn = document.createElement('paypal-button');
            btn.setAttribute('color', color);
            paypalButtonContainerRef.current.appendChild(btn);

            btn.addEventListener('click', async () => {
              try {
                const orderPromise = fetch('/api/paypal/create', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ tier }),
                }).then(async (res) => {
                  if (!res.ok) {
                    const text = await res.text();
                    let errMsg = 'Failed to create order';
                    try {
                      const parsed = JSON.parse(text);
                      errMsg = parsed.error || errMsg;
                    } catch { /* 忽略 */ }
                    throw new Error(errMsg);
                  }
                  const data = await res.json() as { id: string };
                  return { orderId: data.id };
                });

                await paymentSession.start(
                  { presentationMode: 'auto' },
                  orderPromise,
                );
              } catch (error) {
                console.error('PayPal payment start error:', error);
                callbacksRef.current.onError(getErrorMessage(error) || 'Failed to start payment');
              }
            });
          }
        }

        // 初始化卡字段会话（v6 SDK: createCardFieldsOneTimePaymentSession 无参数）
        if (isCardEligible) {
          cardFieldsSessionRef.current = sdk.createCardFieldsOneTimePaymentSession();
        }

        setIsLoading(false);
      } catch (err) {
        console.error('PayPal SDK initialization error:', err);
        setInitError(getErrorMessage(err) || 'Failed to initialize PayPal');
        setIsLoading(false);
      }
    }

    initPayPal();

    return () => {
      if (paypalButtonContainerRef.current) {
        paypalButtonContainerRef.current.innerHTML = '';
      }
      if (cardNumberRef.current) cardNumberRef.current.innerHTML = '';
      if (cardExpiryRef.current) cardExpiryRef.current.innerHTML = '';
      if (cardCvvRef.current) cardCvvRef.current.innerHTML = '';
      cardFieldsRenderedRef.current = false;
    };
  }, [tier, color]);

  // 用户展开卡表单时，创建并挂载三个卡字段组件
  useEffect(() => {
    if (!showCardForm || !cardSupported) return;
    if (cardFieldsRenderedRef.current) return; // 已渲染过

    const session = cardFieldsSessionRef.current;
    if (!session) return;

    cardFieldsRenderedRef.current = true;

    // v6 SDK: createCardFieldsComponent 返回 DOM 元素（不是 Web Component 标签）
    const numberField = session.createCardFieldsComponent({
      type: 'number',
      placeholder: 'Card number',
    });
    const expiryField = session.createCardFieldsComponent({
      type: 'expiry',
      placeholder: 'MM/YY',
    });
    const cvvField = session.createCardFieldsComponent({
      type: 'cvv',
      placeholder: 'CVV',
    });

    if (cardNumberRef.current) cardNumberRef.current.appendChild(numberField);
    if (cardExpiryRef.current) cardExpiryRef.current.appendChild(expiryField);
    if (cardCvvRef.current) cardCvvRef.current.appendChild(cvvField);
  }, [showCardForm, cardSupported]);

  // 提交卡支付
  const handleCardSubmit = async () => {
    const session = cardFieldsSessionRef.current;
    if (!session) {
      setCardError('Card payment not initialized');
      return;
    }

    if (!postalCode.trim()) {
      setCardError('Please enter your billing ZIP / postal code');
      return;
    }

    setCardSubmitting(true);
    setCardError(null);

    try {
      // 1. 创建订单
      const createRes = await fetch('/api/paypal/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier }),
      });

      if (!createRes.ok) {
        const text = await createRes.text();
        let errMsg = 'Failed to create order';
        try {
          const parsed = JSON.parse(text);
          errMsg = parsed.error || errMsg;
        } catch { /* 忽略 */ }
        throw new Error(errMsg);
      }

      const orderData = await createRes.json() as { id: string };

      // 2. 调用 cardFieldsInstance.submit(orderId, { billingAddress })
      //    返回 { data, state }，state: 'succeeded' | 'canceled' | 'failed'
      const { data, state } = await session.submit(orderData.id, {
        billingAddress: {
          postalCode: postalCode.trim(),
        },
      });

      // 3. 根据 state 处理结果
      switch (state) {
        case 'succeeded':
          // 成功后调用 capture 完成扣款
          try {
            const captureRes = await fetch('/api/paypal/capture', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ orderId: orderData.id }),
            });

            if (!captureRes.ok) {
              const text = await captureRes.text();
              let errMsg = 'Card payment capture failed';
              try {
                const parsed = JSON.parse(text);
                errMsg = parsed.error || errMsg;
              } catch { /* 忽略 */ }
              throw new Error(errMsg);
            }

            const result = await captureRes.json() as { success: boolean };
            if (result.success) {
              callbacksRef.current.onSuccess();
            }
          } catch (err) {
            setCardSubmitting(false);
            setCardError(getErrorMessage(err) || 'Card capture failed');
          }
          break;

        case 'canceled':
          // 用户取消 3DS 验证或关闭弹窗
          setCardSubmitting(false);
          setCardError('Payment was canceled. Please try again.');
          break;

        case 'failed':
          // 验证或处理失败
          setCardSubmitting(false);
          setCardError(data?.message || 'Card payment failed. Please check your card details.');
          break;

        default:
          setCardSubmitting(false);
          setCardError('Unexpected payment state. Please try again.');
      }
    } catch (error) {
      setCardSubmitting(false);
      setCardError(getErrorMessage(error) || 'Card payment failed');
    }
  };

  // 初始化错误时显示错误信息
  if (initError) {
    return (
      <div style={{
        width: '100%',
        padding: '12px',
        textAlign: 'center',
        color: 'var(--element-fire, #D32F2F)',
        fontSize: 'var(--text-sm)',
        background: 'rgba(244,67,54,0.06)',
        borderRadius: '4px',
      }}>
        ⚠️ {initError}
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      {/* 加载状态 */}
      {isLoading && (
        <div style={{
          height: '45px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(0,0,0,0.03)',
          borderRadius: '4px',
          color: 'var(--text-secondary)',
          fontSize: 'var(--text-sm)',
        }}>
          ⏳ Loading PayPal...
        </div>
      )}

      {/* PayPal 钱包按钮 */}
      <div
        ref={paypalButtonContainerRef}
        style={{ display: isLoading ? 'none' : 'block', minHeight: '45px' }}
      />

      {/* "or pay with card" 切换链接 */}
      {!isLoading && cardSupported && (
        <>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            margin: '16px 0',
            gap: '12px',
          }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
            <span style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              letterSpacing: '0.05em',
            }}>
              or
            </span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
          </div>

          <button
            type="button"
            onClick={() => setShowCardForm(s => !s)}
            style={{
              width: '100%',
              padding: '12px 16px',
              minHeight: '44px',
              background: 'transparent',
              color: showCardForm ? 'var(--primary-color)' : 'var(--text-primary)',
              border: `1px solid ${showCardForm ? 'var(--primary-color)' : 'var(--border-color)'}`,
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: 'var(--text-base)',
              fontWeight: 500,
              transition: 'all 0.15s ease',
            }}
          >
            {showCardForm ? '− Hide card form' : '💳 Pay with credit/debit card'}
          </button>

          {/* 卡输入表单 */}
          {showCardForm && (
            <div style={{ marginTop: '16px' }}>
              {/* 卡号 */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{
                  display: 'block',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-secondary)',
                  marginBottom: '6px',
                  fontWeight: 500,
                }}>
                  Card number
                </label>
                <div ref={cardNumberRef} style={{ width: '100%', minHeight: '44px' }} />
              </div>

              {/* 有效期 + CVV 并排 */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                marginBottom: '12px',
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-secondary)',
                    marginBottom: '6px',
                    fontWeight: 500,
                  }}>
                    Expiry
                  </label>
                  <div ref={cardExpiryRef} style={{ width: '100%', minHeight: '44px' }} />
                </div>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-secondary)',
                    marginBottom: '6px',
                    fontWeight: 500,
                  }}>
                    CVV
                  </label>
                  <div ref={cardCvvRef} style={{ width: '100%', minHeight: '44px' }} />
                </div>
              </div>

              {/* Billing ZIP / Postal code（AVS 地址验证） */}
              <div style={{ marginBottom: '12px' }}>
                <label style={{
                  display: 'block',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-secondary)',
                  marginBottom: '6px',
                  fontWeight: 500,
                }}>
                  Billing ZIP / Postal code
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="e.g. 95131"
                  maxLength={10}
                  autoComplete="postal-code"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    minHeight: '44px',
                    fontSize: 'var(--text-base)',
                    border: '1px solid #E0E0E0',
                    borderRadius: '8px',
                    boxSizing: 'border-box',
                    background: '#FFFFFF',
                    color: '#212121',
                    fontFamily: "'Inter', -apple-system, sans-serif",
                  }}
                />
              </div>

              {/* 错误提示 */}
              {cardError && (
                <div style={{
                  padding: '10px 12px',
                  marginBottom: '12px',
                  background: 'rgba(244,67,54,0.06)',
                  borderRadius: '6px',
                  color: 'var(--element-fire, #D32F2F)',
                  fontSize: 'var(--text-sm)',
                }}>
                  ⚠️ {cardError}
                </div>
              )}

              {/* 提交按钮 */}
              <button
                type="button"
                onClick={handleCardSubmit}
                disabled={cardSubmitting}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  minHeight: '48px',
                  background: cardSubmitting ? '#ccc' : 'var(--primary-color)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: cardSubmitting ? 'not-allowed' : 'pointer',
                  fontSize: 'var(--text-base)',
                  fontWeight: 600,
                  opacity: cardSubmitting ? 0.7 : 1,
                }}
              >
                {cardSubmitting ? '⏳ Processing...' : `Pay $${tier === 'day_pass' ? '1.99' : '4.99'}`}
              </button>

              {/* PayPal 合规提示（必需） */}
              <p style={{
                marginTop: '12px',
                fontSize: 'var(--text-xs)',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
                textAlign: 'center',
              }}>
                By paying with your card, you acknowledge that your data will be processed by PayPal subject to the{' '}
                <a
                  href="https://www.paypal.com/us/webapps/mpp/ua/privacy-full"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--primary-color)', textDecoration: 'underline' }}
                >
                  PayPal Privacy Statement
                </a>
                .
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
