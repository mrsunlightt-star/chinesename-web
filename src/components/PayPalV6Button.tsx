"use client";

/**
 * PayPal 支付按钮（经典 JS SDK 实现）。
 *
 * 为什么从 v6 (`/web-sdk/v6/core`) 换回经典 SDK (`/sdk/js`)：
 *
 * v6 的 `createInstance()` 内部会先创建一个隐藏的 pixel iframe
 * （`/web-sdk/v6.x.x/pixel?clientId=...`）并与它做 postMessage 握手，
 * 拿不到回信就抛 `No ack for postMessage: pixelReady`。而这个 URL 恰好命中
 * uBlock Origin Lite / AdGuard 等拦截器内置的 EasyPrivacy 规则
 * `{"urlFilter":"/pixel?clientid="}`（easyprivacy.json id=9170），
 * iframe 直接被 `ERR_BLOCKED_BY_CLIENT` 拦掉 —— 于是整个 payment session
 * 创建失败，按钮区整块变成一行红字，装了广告拦截器的访客完全无法付款。
 *
 * v6 的重试策略是 10 次 × 2s，意味着最坏要空等 20 秒才报错。实测数据：
 *   - 干净 Chrome：createInstance + findEligibleMethods ≈ 3.3s 成功
 *   - 带 uBO 的 Chrome：17.5s 后抛 pixelReady
 *   - 经典 SDK 在同一个带 uBO 的 Chrome 里：Buttons 正常渲染出 iframe，可用
 *
 * 经典 SDK 的 Buttons 弹窗本身就带「用借记卡/信用卡付款（guest checkout）」，
 * 因此不会丢支付方式；CardFields（页面内直填卡号）在账户开通
 * Advanced Credit and Debit Card Payments 时仍然可用，未开通则自动隐藏。
 */

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { PRICING, formatUsd } from '@/lib/pricing';
import { getErrorMessage } from '@/lib/errors';

// ---- 经典 PayPal JS SDK 的最小类型声明（只声明实际用到的部分）----

interface ButtonsRenderResult {
  render: (target: string | HTMLElement) => Promise<void>;
  close?: () => void;
  isEligible?: () => boolean;
}

interface ButtonsOptions {
  style?: {
    layout?: 'vertical' | 'horizontal';
    color?: 'gold' | 'blue' | 'silver' | 'white' | 'black';
    shape?: 'rect' | 'pill';
    label?: 'paypal' | 'checkout' | 'buynow' | 'pay';
    height?: number;
    tagline?: boolean;
  };
  createOrder: () => Promise<string>;
  onApprove: (data: { orderID: string }) => Promise<void>;
  onCancel?: (data: Record<string, unknown>) => void;
  onError?: (err: unknown) => void;
}

interface CardFieldComponent {
  render: (target: string | HTMLElement) => Promise<void>;
}

/**
 * CardFields 的 style 是嵌套结构（CSS 选择器 → 属性表），
 * 与 SDK 真实形状一致；写成 Record<string, string> 会误报类型错误。
 */
interface CardFieldStyleOptions {
  placeholder?: string;
  style?: Record<string, string | Record<string, string>>;
}

interface CardFieldsInstance {
  isEligible: () => boolean;
  NumberField: (options?: CardFieldStyleOptions) => CardFieldComponent;
  ExpiryField: (options?: CardFieldStyleOptions) => CardFieldComponent;
  CVVField: (options?: CardFieldStyleOptions) => CardFieldComponent;
  submit: (options?: { billingAddress?: { postalCode?: string; countryCode?: string } }) => Promise<void>;
}

interface PayPalClassicSDK {
  Buttons: (options: ButtonsOptions) => ButtonsRenderResult;
  CardFields?: (options: {
    createOrder: () => Promise<string>;
    onApprove: (data: { orderID: string }) => Promise<void>;
    onError?: (err: unknown) => void;
  }) => CardFieldsInstance;
}

declare global {
  interface Window {
    paypal?: PayPalClassicSDK;
  }
}

// ---- SDK 加载（模块级缓存，pricing 页有两个按钮实例）----

/**
 * 按 locale 缓存 SDK 加载 Promise。
 *
 * 之前是单例（`let sdkLoadPromise`）：首个实例的 locale 会永久锁死 SDK 的
 * 界面文案语言，另一个语种的按钮沿用上一个语言。按 locale 分桶后，
 * 同一页面首次加载的是哪个 locale 都不影响后续切换。
 */
const sdkLoadPromises = new Map<string, Promise<PayPalClassicSDK>>();

function currentClientId(): string {
  return (process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '').replace(/[^a-zA-Z0-9.\-_+=]/g, '');
}

function isSandboxClient(): boolean {
  if (process.env.NEXT_PUBLIC_PAYPAL_ENV === 'sandbox') return true;
  if (process.env.NEXT_PUBLIC_PAYPAL_ENV === 'live') return false;
  const raw = (process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '').toLowerCase();
  return raw.includes('sandbox') || raw.includes('sb-');
}

/**
 * 本站 locale → PayPal `locale` 参数。
 *
 * 不传这个参数时，SDK 按**浏览器**语言出文案：德语页面上出现过中文
 * 「借记卡或信用卡」按钮（浏览器 zh，页面 de），非常突兀。
 * PayPal 只认固定的一批 locale 值（BCP-47 的 `xx_YY` 形式），不认的直接
 * 落到 en_US —— 老挝语、马来语都没有官方值。
 */
const PAYPAL_LOCALES: Record<string, string> = {
  en: 'en_US',
  es: 'es_ES',
  'pt-BR': 'pt_BR',
  de: 'de_DE',
  fr: 'fr_FR',
  ru: 'ru_RU',
  ko: 'ko_KR',
  ja: 'ja_JP',
  th: 'th_TH',
  lo: 'en_US',
  ms: 'en_US',
};

/**
 * 拼经典 SDK 的加载 URL。
 * client-id 必须 encodeURIComponent：PayPal 的 client id 是 base64 字符集，
 * 含 `+` 时若不编码会被 query 解析成空格，导致 400。
 */
function buildSdkUrl(clientId: string, locale: string): string {
  const host = isSandboxClient() ? 'https://www.sandbox.paypal.com' : 'https://www.paypal.com';
  const params = new URLSearchParams({
    'client-id': clientId,
    currency: 'USD',
    intent: 'capture',
    components: 'buttons,card-fields',
    // 让弹窗里显式提供「用借记卡或信用卡付款」入口（guest checkout，无需 PayPal 账户）
    'enable-funding': 'card',
    locale: PAYPAL_LOCALES[locale] ?? 'en_US',
  });
  return `${host}/sdk/js?${params.toString()}`;
}

function loadClassicSdk(locale: string): Promise<PayPalClassicSDK> {
  const cached = sdkLoadPromises.get(locale);
  if (cached) return cached;

  // 页面里已经有 SDK 时直接用：PayPal 的脚本会把 window.paypal 设为全局，
  // 此时再插一个 locale 不同的 script 也只会命中同一份全局对象。
  if (typeof window !== 'undefined' && window.paypal?.Buttons) {
    const resolved = Promise.resolve(window.paypal);
    sdkLoadPromises.set(locale, resolved);
    return resolved;
  }

  const clientId = currentClientId();
  if (!clientId) {
    return Promise.reject(new Error('PayPal 未配置'));
  }

  const promise = new Promise<PayPalClassicSDK>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = buildSdkUrl(clientId, locale);
    script.async = true;
    (script as HTMLScriptElement & { fetchpriority?: string }).fetchpriority = 'high';
    script.onload = () => {
      if (window.paypal?.Buttons) resolve(window.paypal);
      else {
        sdkLoadPromises.delete(locale);
        reject(new Error('PayPal SDK 已加载但未初始化'));
      }
    };
    script.onerror = () => {
      sdkLoadPromises.delete(locale);
      reject(new Error('Failed to load PayPal SDK'));
    };
    document.head.appendChild(script);
  });

  sdkLoadPromises.set(locale, promise);
  return promise;
}

// ---- 组件 ----

interface PayPalButtonProps {
  /** 套餐类型：day_pass（一天通行证 $1.99）或 monthly_premium（月度会员 $4.99） */
  tier: 'day_pass' | 'monthly_premium';
  /** PayPal 按钮颜色，默认 gold */
  color?: 'gold' | 'blue' | 'white' | 'black';
  /** 支付成功回调 */
  onSuccess: () => void;
  /** 支付失败回调 */
  onError: (message: string) => void;
}

// 价格不再在这里硬编码：唯一的定价来源是 @/lib/pricing，
// 展示时用 formatUsd(PRICING[tier].amountCents, locale) 本地化。

export default function PayPalV6Button({
  tier,
  color = 'gold',
  onSuccess,
  onError,
}: PayPalButtonProps) {
  // PayPal SDK 的文案语言跟页面 locale，而不是跟浏览器语言
  const locale = useLocale();
  const tPay = useTranslations('pricing.paypal');
  const tCommon = useTranslations('common');
  const buttonsContainerRef = useRef<HTMLDivElement>(null);
  const cardNumberRef = useRef<HTMLDivElement>(null);
  const cardExpiryRef = useRef<HTMLDivElement>(null);
  const cardCvvRef = useRef<HTMLDivElement>(null);
  const cardFieldsRef = useRef<CardFieldsInstance | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [initError, setInitError] = useState<string | null>(null);
  const [cardSupported, setCardSupported] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);
  const [cardSubmitting, setCardSubmitting] = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);
  const [postalCode, setPostalCode] = useState('');
  // 直跳式收银台（SDK 被拦截时的兜底）的状态
  const [directPending, setDirectPending] = useState(false);
  const [directError, setDirectError] = useState<string | null>(null);

  const initializedRef = useRef(false);
  const cardFieldsRenderedRef = useRef(false);
  // 同步锁：state 是异步的，双击时两次 handler 读到的是同一个旧值
  const directLockRef = useRef(false);
  const capturingRef = useRef(false);
  // 看门狗需要知道「现在是否仍在加载」，用 ref 镜像避免闭包读到旧 state
  const isLoadingRef = useRef(true);

  // 回调存 ref，避免把 onSuccess/onError 放进 effect 依赖导致重复初始化
  const callbacksRef = useRef({ onSuccess, onError });
  useEffect(() => {
    callbacksRef.current = { onSuccess, onError };
  }, [onSuccess, onError]);

  /**
   * 用后端创建的订单 ID 发起捕获，成功后通知父组件。
   *
   * metadataSynced=false 表示 D1 已开通会员、只是 Clerk 缓存没写上。此时
   * 重试同一个 orderId 会走 capture 的幂等分支（订单已 COMPLETED 也接受），
   * 顺带把 metadata 补上——不重试的话用户付了钱但界面仍是免费。
   */
  const captureOrder = async (orderId: string): Promise<void> => {
    // 钱包弹窗与卡片表单可能同时触发 onApprove；重复 capture 会打两次接口
    if (capturingRef.current) return;
    capturingRef.current = true;
    try {
      // 最多 3 次：后两次专门用来在 metadataSynced=false 时补写 Clerk 缓存
      for (let attempt = 0; attempt < 3; attempt++) {
        const res = await fetch('/api/paypal/capture', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId }),
        });
        if (!res.ok) {
          const text = await res.text();
          let errMsg = 'Payment capture failed';
          try {
            const parsed = JSON.parse(text) as { error?: string };
            errMsg = parsed.error || errMsg;
          } catch { /* 非 JSON 响应，用默认文案 */ }
          throw new Error(errMsg);
        }
        const result = (await res.json()) as {
          success: boolean;
          metadataSynced?: boolean;
        };

        if (result.success && result.metadataSynced === false && attempt < 2) {
          await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
          continue;
        }
        if (result.success) callbacksRef.current.onSuccess();
        return;
      }
    } catch (err) {
      callbacksRef.current.onError(getErrorMessage(err) || 'Capture failed');
    } finally {
      capturingRef.current = false;
    }
  };

  /** 让后端按其 PRICING 表创建订单（金额永远不由前端决定） */
  const createOrder = async (): Promise<string> => {
    const res = await fetch('/api/paypal/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tier }),
    });
    if (!res.ok) {
      const text = await res.text();
      let errMsg = 'Failed to create order';
      try {
        const parsed = JSON.parse(text) as { error?: string };
        errMsg = parsed.error || errMsg;
      } catch { /* 非 JSON 响应，用默认文案 */ }
      throw new Error(errMsg);
    }
    const data = (await res.json()) as { id: string };
    return data.id;
  };

  // 初始化：渲染 PayPal 钱包按钮，并探测 CardFields 可用性
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    let cancelled = false;

    // 静默失败看门狗：有些拦截器（uBO 的「拦截大型媒体」、企业 SSL 检查
    // 替换证书、Brave Shields）不会让 script.onerror 触发，SDK 脚本能加载、
    // 但注入的按钮 iframe 被拦成空元素 —— 页面既不报错也永远空白。
    // 这种情况无法靠 catch 发现，只能看容器里到底有没有东西。
    const watchdog = setTimeout(() => {
      // SDK 已经渲染完成只是慢了一点点时，不能把可用按钮换成兜底面板
      if (cancelled || !isLoadingRef.current) return;
      const node = buttonsContainerRef.current;
      if (node && node.childElementCount === 0) {
        setInitError(tPay('fallbackTitle'));
        setIsLoading(false);
        isLoadingRef.current = false;
      }
    }, 8000);

    async function init() {
      try {
        const sdk = await loadClassicSdk(locale);
        if (cancelled) return;

        const container = buttonsContainerRef.current;
        if (!container) return;
        container.innerHTML = '';

        const buttons = sdk.Buttons({
          style: {
            layout: 'vertical',
            color,
            shape: 'rect',
            label: 'paypal',
            height: 45,
            tagline: false,
          },
          createOrder,
          onApprove: async (data) => {
            await captureOrder(data.orderID);
          },
          onCancel: () => { /* 用户关闭弹窗，不算失败 */ },
          onError: (err) => {
            console.error('PayPal buttons error:', err);
            callbacksRef.current.onError(
              getErrorMessage(err) || 'PayPal 支付出错，请重试'
            );
          },
        });

        await buttons.render(container);
        if (cancelled) return;

        // CardFields 只在账户开通 Advanced Credit and Debit Card Payments 时可用
        if (sdk.CardFields) {
          try {
            const cardFields = sdk.CardFields({
              createOrder,
              onApprove: async (data) => {
                await captureOrder(data.orderID);
              },
              onError: (err) => {
                setCardSubmitting(false);
                setCardError(getErrorMessage(err) || '卡支付失败');
              },
            });
            if (cardFields.isEligible()) {
              cardFieldsRef.current = cardFields;
              setCardSupported(true);
            }
          } catch (cardErr) {
            // 探测失败不影响钱包按钮可用性
            console.warn('CardFields not available:', cardErr);
          }
        }

        clearTimeout(watchdog);
        // 渲染成功要清掉看门狗可能已经写入的 initError：否则 if (initError)
        // 分支会永久把可用按钮换成兜底面板（组件已 return，按钮容器不在文档里）
        setInitError(null);
        setIsLoading(false);
        isLoadingRef.current = false;
      } catch (err) {
        if (cancelled) return;
        clearTimeout(watchdog);
        console.error('PayPal SDK initialization error:', err);
        setInitError(getErrorMessage(err) || 'PayPal failed to load');
        setIsLoading(false);
        isLoadingRef.current = false;
      }
    }

    init();

    // 卸载前把 PayPal 注入的 DOM 清掉（ref 在 cleanup 时可能已变化，先取快照）
    const buttonsNode = buttonsContainerRef.current;
    const numberNode = cardNumberRef.current;
    const expiryNode = cardExpiryRef.current;
    const cvvNode = cardCvvRef.current;

    return () => {
      cancelled = true;
      clearTimeout(watchdog);
      if (buttonsNode) buttonsNode.innerHTML = '';
      if (numberNode) numberNode.innerHTML = '';
      if (expiryNode) expiryNode.innerHTML = '';
      if (cvvNode) cvvNode.innerHTML = '';
      cardFieldsRenderedRef.current = false;
      // StrictMode 在开发环境会「挂载 → 卸载 → 再挂载」跑两遍 effect；
      // 切换套餐时 tier 变化也会触发同一组 cleanup + setup。
      // 不重置这个标记，第二次 setup 会直接 return，按钮就永远停在 Loading。
      initializedRef.current = false;
    };
    // createOrder/captureOrder 每次 render 都是新函数，但它们只读 tier 与 ref，
    // 由下方 [tier] 依赖覆盖；此处刻意不列全以免重建按钮。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tier, color, locale]);

  // 展开卡表单时才把三个 PayPal iframe 字段挂上去
  useEffect(() => {
    if (!showCardForm || !cardSupported) return;
    if (cardFieldsRenderedRef.current) return;
    const cardFields = cardFieldsRef.current;
    if (!cardFields) return;
    cardFieldsRenderedRef.current = true;

    const style = {
      input: { 'font-size': '16px', 'font-family': 'inherit' },
      '.invalid': { color: '#D32F2F' },
    };

    cardFields.NumberField({ placeholder: 'Card number', style }).render(cardNumberRef.current as HTMLElement).catch((e) => {
      console.error('Failed to render card number field:', e);
    });
    cardFields.ExpiryField({ placeholder: 'MM/YY', style }).render(cardExpiryRef.current as HTMLElement).catch((e) => {
      console.error('Failed to render expiry field:', e);
    });
    cardFields.CVVField({ placeholder: 'CVV', style }).render(cardCvvRef.current as HTMLElement).catch((e) => {
      console.error('Failed to render cvv field:', e);
    });
  }, [showCardForm, cardSupported]);

  const handleCardSubmit = async () => {
    const cardFields = cardFieldsRef.current;
    if (!cardFields) {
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
      // 经典 CardFields 的 submit 会内部调用 createOrder → onApprove
      await cardFields.submit({ billingAddress: { postalCode: postalCode.trim() } });
      setCardSubmitting(false);
    } catch (err) {
      setCardSubmitting(false);
      setCardError(getErrorMessage(err) || '卡支付失败，请检查卡信息');
    }
  };

  /**
   * 直跳式收银台 —— 完全不碰 PayPal 的 JS。
   *
   * 服务端建单拿到 approveUrl 后，用 location.assign 做一次顶层导航：
   * 整条链路对浏览器来说只有一次同源 POST + 一次跳去 paypal.com 的
   * 页面导航，没有任何脚本、iframe 或跨域 XHR，广告拦截器无从下手。
   *
   * 代价是支付体验从「页内弹窗」降级成「整页跳转」，所以只在 SDK 走不通时用。
   */
  const startDirectCheckout = async () => {
    // directPending 是 state：同一帧内连点两次读到的都是旧值 false。
    // 用 ref 做同步锁，否则会发出两个建单请求（服务端幂等键兜底，但没必要）。
    if (directLockRef.current) return;
    directLockRef.current = true;
    setDirectPending(true);
    setDirectError(null);
    try {
      const res = await fetch('/api/paypal/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier, locale }),
      });
      if (!res.ok) {
        const text = await res.text();
        let msg = tPay('fallbackError');
        try {
          const parsed = JSON.parse(text) as { error?: string };
          msg = parsed.error || msg;
        } catch { /* 非 JSON 响应 */ }
        throw new Error(msg);
      }
      const data = (await res.json()) as { approveUrl: string };
      // 用 assign 而不是 open：避免被弹窗拦截器二次拦截，
      // 也让浏览器的「返回」能回到定价页。
      window.location.assign(data.approveUrl);
    } catch (err) {
      directLockRef.current = false;
      setDirectPending(false);
      setDirectError(getErrorMessage(err) || tPay('fallbackError'));
    }
  };

  // SDK 初始化失败（广告拦截器、网络规则、企业代理……）：
  // 不把原始错误甩给访客，也不留一个死掉的按钮区 —— 直接换成
  // 「跳转 PayPal」的可用入口。这是转化率兜底，不是错误提示。
  //
  // 注意：这里只生成一个附加面板，**不能**提前 return 把主树卸载掉。
  // 看门狗 8 秒触发时，SDK 可能还在加载；如果主容器被卸载，SDK 晚到后
  // buttonsContainerRef.current 会是 null，setInitError(null) 永远走不到，
  // 用户会被永久留在兜底面板上（或渲染进一个已脱离文档的节点）。
  const fallbackPanel = initError ? (
    <div style={{ width: '100%' }}>
      <div style={{
        width: '100%',
        padding: '14px 16px',
        color: 'var(--text-primary)',
        fontSize: 'var(--text-body)',
        lineHeight: 'var(--leading-body)',
        background: 'rgba(0,0,0,0.03)',
        border: '1px solid var(--border-color)',
        borderRadius: '6px',
      }}>
        <div style={{ fontWeight: 'var(--weight-strong)', marginBottom: '6px' }}>
          {tPay('fallbackTitle')}
        </div>
        <div style={{ color: 'var(--text-secondary)' }}>
          {tPay('fallbackDesc')}
        </div>
      </div>

      <button
        type="button"
        onClick={startDirectCheckout}
        disabled={directPending}
        style={{
          width: '100%',
          minHeight: '45px',
          marginTop: '12px',
          padding: '0 20px',
          background: '#ffc439',
          color: '#003087',
          border: 'none',
          borderRadius: '4px',
          cursor: directPending ? 'default' : 'pointer',
          opacity: directPending ? 0.7 : 1,
          fontSize: 'var(--text-button)',
          fontWeight: 'var(--weight-strong)',
          lineHeight: 'var(--leading-button)',
          letterSpacing: 'var(--tracking-button)',
        }}
      >
        {directPending
          ? tPay('fallbackRedirecting')
          : `${tPay('fallbackCta')} · ${formatUsd(PRICING[tier].amountCents, locale)}`}
      </button>

      {directError && (
        <div style={{
          marginTop: '8px',
          fontSize: 'var(--text-small)',
          color: 'var(--primary-color)',
          lineHeight: 'var(--leading-small)',
        }}>
          {directError}
        </div>
      )}

      {/* 原始错误收进 <details>：需要排障的人能拿到，普通访客看不到 */}
      <details style={{ marginTop: '8px' }}>
        <summary style={{
          cursor: 'pointer',
          fontSize: 'var(--text-small)',
          color: 'var(--text-secondary)',
        }}>
          {initError}
        </summary>
        <div style={{
          marginTop: '4px',
          fontSize: 'var(--text-small)',
          color: 'var(--text-secondary)',
          lineHeight: 'var(--leading-small)',
        }}>
          {tPay('fallbackDesc')}
        </div>
      </details>
    </div>
  ) : null;

  return (
    <div style={{ width: '100%' }}>
      {fallbackPanel}
      {isLoading && !initError && (
        <div style={{
          height: '45px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(0,0,0,0.03)',
          borderRadius: '4px',
          color: 'var(--text-secondary)',
          fontSize: 'var(--text-label)',
        }}>
          ⏳ {tCommon('loading')}
        </div>
      )}

      {/* PayPal 钱包按钮由 SDK 渲染到这里 */}
      <div
        ref={buttonsContainerRef}
        style={{ display: isLoading ? 'none' : 'block', minHeight: '45px' }}
      />

      {/* 按钮渲染成功但点了没反应（弹窗被弹窗拦截器拦掉、iframe 内容空白）
          时的第二入口。低调放在按钮下方，不干扰主路径。 */}
      {!isLoading && !initError && (
        <div style={{ marginTop: '8px', textAlign: 'center' }}>
          {directError && (
            <div style={{
              fontSize: 'var(--text-small)',
              color: 'var(--primary-color)',
              marginBottom: '4px',
              lineHeight: 'var(--leading-small)',
            }}>
              {directError}
            </div>
          )}
          <button
            type="button"
            onClick={startDirectCheckout}
            disabled={directPending}
            style={{
              background: 'none',
              border: 'none',
              padding: '4px 8px',
              cursor: directPending ? 'default' : 'pointer',
              fontSize: 'var(--text-small)',
              color: 'var(--text-secondary)',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              opacity: directPending ? 0.6 : 1,
            }}
          >
            {directPending ? tPay('fallbackRedirecting') : tPay('fallbackCta')}
          </button>
        </div>
      )}

      {/* 页面内直填卡号（CardFields 可用时才出现） */}
      {!isLoading && !initError && cardSupported && (
        <>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            margin: '16px 0',
            gap: '12px',
          }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
            <span style={{
              fontSize: 'var(--text-small)',
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-label)',
            }}>
              or
            </span>
            <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
          </div>

          <button
            type="button"
            onClick={() => setShowCardForm((s) => !s)}
            style={{
              width: '100%',
              padding: '12px 16px',
              minHeight: '44px',
              background: 'transparent',
              color: showCardForm ? 'var(--primary-color)' : 'var(--text-primary)',
              border: `1px solid ${showCardForm ? 'var(--primary-color)' : 'var(--border-color)'}`,
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: 'var(--text-button)',
              fontWeight: 'var(--weight-strong)',
              lineHeight: 'var(--leading-button)',
              letterSpacing: 'var(--tracking-button)',
              transition: 'all 0.15s ease',
            }}
          >
            {showCardForm ? '− Hide card form' : '💳 Pay with credit/debit card'}
          </button>

          {showCardForm && (
            <div style={{ marginTop: '16px' }}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{
                  display: 'block',
                  fontSize: 'var(--text-label)',
                  lineHeight: 'var(--leading-label)',
                  color: 'var(--text-secondary)',
                  marginBottom: '6px',
                  fontWeight: 'var(--weight-strong)',
                }}>
                  Card number
                </label>
                <div ref={cardNumberRef} style={{ width: '100%', minHeight: '44px' }} />
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                marginBottom: '12px',
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: 'var(--text-label)',
                    lineHeight: 'var(--leading-label)',
                    color: 'var(--text-secondary)',
                    marginBottom: '6px',
                    fontWeight: 'var(--weight-strong)',
                  }}>
                    Expiry
                  </label>
                  <div ref={cardExpiryRef} style={{ width: '100%', minHeight: '44px' }} />
                </div>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: 'var(--text-label)',
                    lineHeight: 'var(--leading-label)',
                    color: 'var(--text-secondary)',
                    marginBottom: '6px',
                    fontWeight: 'var(--weight-strong)',
                  }}>
                    CVV
                  </label>
                  <div ref={cardCvvRef} style={{ width: '100%', minHeight: '44px' }} />
                </div>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{
                  display: 'block',
                  fontSize: 'var(--text-label)',
                  lineHeight: 'var(--leading-label)',
                  color: 'var(--text-secondary)',
                  marginBottom: '6px',
                  fontWeight: 'var(--weight-strong)',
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
                    fontSize: 'var(--text-input)',
                    fontWeight: 'var(--weight-regular)',
                    lineHeight: 'var(--leading-input)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    boxSizing: 'border-box',
                    background: 'var(--surface-color)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-sans)',
                  }}
                />
              </div>

              {cardError && (
                <div style={{
                  padding: '10px 12px',
                  marginBottom: '12px',
                  background: 'rgba(244,67,54,0.06)',
                  borderRadius: '6px',
                  color: 'var(--primary-color)',
                  fontSize: 'var(--text-small)',
                  lineHeight: 'var(--leading-small)',
                }}>
                  ⚠️ {cardError}
                </div>
              )}

              <button
                type="button"
                onClick={handleCardSubmit}
                disabled={cardSubmitting}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  minHeight: '48px',
                  background: cardSubmitting ? 'var(--surface-elevated)' : 'var(--primary-color)',
                  color: cardSubmitting ? 'var(--text-secondary)' : 'var(--text-on-primary)',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: cardSubmitting ? 'not-allowed' : 'pointer',
                  fontSize: 'var(--text-button)',
                  fontWeight: 'var(--weight-strong)',
                  lineHeight: 'var(--leading-button)',
                  letterSpacing: 'var(--tracking-button)',
                  opacity: cardSubmitting ? 0.7 : 1,
                }}
              >
                {cardSubmitting
                  ? '⏳ Processing...'
                  : `Pay ${formatUsd(PRICING[tier].amountCents, locale)}`}
              </button>

              <p style={{
                marginTop: '12px',
                fontSize: 'var(--text-small)',
                color: 'var(--text-secondary)',
                lineHeight: 'var(--leading-small)',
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
