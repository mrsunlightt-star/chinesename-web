import { getEnv } from '@/lib/env';

export interface PayPalConfig {
  clientId: string;
  clientSecret: string;
  apiUrl: string;
}

/**
 * 读取并安全清洗 PayPal 配置环境变量（服务端专用,严禁被客户端代码导入）。
 */
export function getPayPalConfig(): PayPalConfig {
  const rawClientId = getEnv('NEXT_PUBLIC_PAYPAL_CLIENT_ID');
  const rawClientSecret = getEnv('PAYPAL_CLIENT_SECRET');
  const clientId = rawClientId.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
  const clientSecret = rawClientSecret.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
  const apiUrl = getEnv('PAYPAL_API_URL').trim() || 'https://api-m.paypal.com';

  return { clientId, clientSecret, apiUrl };
}

/**
 * 校验 PayPal 订单 ID 格式。
 *
 * 历史坑：早期代码按 `/^ORDER_[A-Z0-9]{17}$/` 校验，但 PayPal Orders v2
 * 在 LIVE 环境下真实返回的是 17 位大写字母数字（如 `3GG254305T330884W`），
 * 没有 `ORDER_` 前缀 —— 那只是旧版 / v6 SDK 文档示例里的形态。
 * 结果 capture 在第一步就 400，真实付款只能靠 webhook 补偿兜底。
 *
 * 现在两种形态都接受，同时仍然只允许大写字母数字（可带 ORDER_ 前缀），
 * 保证路径拼接时不可能出现 `../` 之类的注入。
 */
export function isValidPayPalOrderId(orderId: string): boolean {
  return /^(ORDER_)?[A-Z0-9]{10,30}$/.test(orderId);
}

/**
 * PayPal access token 的模块级缓存。
 *
 * Workers 的 isolate 会复用，token 有效期通常 9 小时；每次 capture / webhook
 * 都换一次 token 是没必要的往返。缓存 key 里带 apiUrl + clientId，避免
 * 本地 sandbox 与生产 live 串用。
 */
let tokenCache: { key: string; token: string; expiresAt: number } | null = null;

/**
 * 获取 PayPal Oauth2 访问 Token。
 */
export async function getPayPalAccessToken(
  clientId: string,
  clientSecret: string,
  apiUrl: string
): Promise<string> {
  const cacheKey = `${apiUrl}\u0000${clientId}`;
  if (tokenCache && tokenCache.key === cacheKey && Date.now() < tokenCache.expiresAt) {
    return tokenCache.token;
  }

  const authStr = btoa(`${clientId}:${clientSecret}`);
  const response = await fetch(`${apiUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${authStr}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to get PayPal access token: ${errorText}`);
  }

  const data = (await response.json()) as {
    access_token: string;
    expires_in?: number;
  };

  // 提前 60 秒过期，避免边界上拿到刚失效的 token
  const ttlSeconds = Math.max(60, (data.expires_in ?? 300) - 60);
  tokenCache = {
    key: cacheKey,
    token: data.access_token,
    expiresAt: Date.now() + ttlSeconds * 1000,
  };

  return data.access_token;
}
