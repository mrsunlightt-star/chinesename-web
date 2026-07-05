"use client";

import { useEffect, useRef, useState } from 'react';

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
  findEligibleMethods: (options: { currencyCode: string }) => Promise<{
    isEligible: (method: string) => boolean;
    getDetails: (method: string) => any;
  }>;
  createPayPalOneTimePaymentSession: (options: PaymentSessionOptions) => PaymentSession;
}

// 支付会话选项
interface PaymentSessionOptions {
  onApprove: (data: { orderId: string }) => Promise<void>;
  onCancel?: (data: any) => void;
  onError?: (error: any) => void;
}

// 支付会话
interface PaymentSession {
  start: (
    options: { presentationMode: string },
    orderPromise: Promise<{ orderId: string }>
  ) => Promise<void>;
}

// 模块级共享：确保 SDK 脚本只加载一次，SDK 实例只创建一次
let scriptLoadPromise: Promise<void> | null = null;
let instancePromise: Promise<PayPalSDKInstance> | null = null;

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
  // 兜底：sandbox id 明显更长
  return raw.length > 40;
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
 * 获取 PayPal SDK 实例（单例模式）
 * 按照 v6 文档，使用 clientId 认证（Option A: 推荐方式）
 */
function getPayPalInstance(): Promise<PayPalSDKInstance> {
  if (instancePromise) return instancePromise;

  instancePromise = loadPayPalScript().then(() => {
    if (!window.paypal) throw new Error('PayPal SDK not available');

    const rawClientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '';
    // 防御性清洗：只保留合规的 Base64 字符，剔除可能附带的空格、换行或零宽不可见字符 (\u200b 等)
    const clientId = rawClientId.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
    if (!clientId) throw new Error('PayPal Client ID not configured');

    return window.paypal.createInstance({
      clientId,
      components: ['paypal-payments'],
      pageType: 'checkout',
    });
  }).catch((err) => {
    instancePromise = null; // 失败时重置，允许重试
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
 * 按照 PayPal JavaScript SDK v6 文档实现：
 * 1. 加载 v6 SDK 脚本
 * 2. 使用 createInstance() 初始化 SDK
 * 3. 通过 findEligibleMethods() 检查支付可用性
 * 4. 创建 PayPal 一次性支付会话
 * 5. 渲染 <paypal-button> Web Component
 */
export default function PayPalV6Button({
  tier,
  color = 'gold',
  onSuccess,
  onError,
}: PayPalV6ButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [initError, setInitError] = useState<string | null>(null);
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
        // Step 1: 获取 SDK 实例
        const sdk = await getPayPalInstance();

        // Step 2: 检查支付方式可用性（基于用户地区、货币等）
        const methods = await sdk.findEligibleMethods({ currencyCode: 'USD' });

        if (!methods.isEligible('paypal')) {
          setInitError('PayPal is not available in your region');
          setIsLoading(false);
          return;
        }

        // Step 3: 创建一次性支付会话，注册回调
        const paymentSession = sdk.createPayPalOneTimePaymentSession({
          // 用户批准支付后触发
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
                } catch { /* 忽略解析错误 */ }
                throw new Error(errMsg);
              }

              const result = await res.json() as { success: boolean };
              if (result.success) {
                callbacksRef.current.onSuccess();
              }
            } catch (err: any) {
              callbacksRef.current.onError(err.message || 'Capture failed');
            }
          },

          // 用户取消支付
          onCancel() {
            console.log('Payment cancelled by user');
          },

          // 支付过程中出错
          onError(error) {
            callbacksRef.current.onError('PayPal payment error occurred');
            console.error('PayPal payment error:', error);
          },
        });

        // Step 4: 创建 <paypal-button> Web Component 并绑定点击事件
        if (containerRef.current) {
          const btn = document.createElement('paypal-button');
          btn.setAttribute('color', color);
          containerRef.current.appendChild(btn);

          btn.addEventListener('click', async () => {
            try {
              // v6 要求：createOrder 必须返回 Promise<{ orderId: string }>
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
                  } catch { /* 忽略解析错误 */ }
                  throw new Error(errMsg);
                }
                const data = await res.json() as { id: string };
                return { orderId: data.id }; // v6 格式要求
              });

              // 启动支付流程，presentationMode: auto 自动选择最佳展示方式
              await paymentSession.start(
                { presentationMode: 'auto' },
                orderPromise,
              );
            } catch (error: any) {
              console.error('PayPal payment start error:', error);
              callbacksRef.current.onError(error.message || 'Failed to start payment');
            }
          });
        }

        setIsLoading(false);
      } catch (err: any) {
        console.error('PayPal SDK initialization error:', err);
        setInitError(err.message || 'Failed to initialize PayPal');
        setIsLoading(false);
      }
    }

    initPayPal();

    // 清理：组件卸载时清除容器内容
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [tier, color]);

  // 初始化错误时显示错误信息
  if (initError) {
    return (
      <div style={{
        width: '100%',
        padding: '12px',
        textAlign: 'center',
        color: 'var(--element-fire, #D32F2F)',
        fontSize: '0.85rem',
        background: 'rgba(244,67,54,0.06)',
        borderRadius: '4px',
      }}>
        ⚠️ {initError}
      </div>
    );
  }

  return (
    <div style={{ width: '100%', minHeight: '45px' }}>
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
          fontSize: '0.85rem',
        }}>
          ⏳ Loading PayPal...
        </div>
      )}
      {/* PayPal 按钮容器 */}
      <div ref={containerRef} style={{ display: isLoading ? 'none' : 'block' }} />
    </div>
  );
}
