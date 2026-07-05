export interface PayPalConfig {
  clientId: string;
  clientSecret: string;
  apiUrl: string;
}

/**
 * 读取并安全清洗 PayPal 配置环境变量，支持 globalThis 兜底。
 */
export function getPayPalConfig(): PayPalConfig {
  const rawClientId =
    process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID ||
    (globalThis as any).NEXT_PUBLIC_PAYPAL_CLIENT_ID ||
    '';
  const rawClientSecret =
    process.env.PAYPAL_CLIENT_SECRET ||
    (globalThis as any).PAYPAL_CLIENT_SECRET ||
    '';
  const clientId = rawClientId.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
  const clientSecret = rawClientSecret.replace(/[^a-zA-Z0-9.\-_+=]/g, '');
  const apiUrl = (
    process.env.PAYPAL_API_URL ||
    (globalThis as any).PAYPAL_API_URL ||
    'https://api-m.paypal.com'
  ).trim();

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
