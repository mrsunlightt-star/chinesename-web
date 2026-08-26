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
 * 获取 PayPal Oauth2 访问 Token。
 */
export async function getPayPalAccessToken(
  clientId: string,
  clientSecret: string,
  apiUrl: string
): Promise<string> {
  const authStr = btoa(`${clientId}:${clientSecret}`);
  const response = await fetch(`${apiUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${authStr}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to get PayPal access token: ${errorText}`);
  }

  const data = (await response.json()) as { access_token: string };
  return data.access_token;
}
