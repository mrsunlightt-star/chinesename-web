/**
 * 写接口的同源校验。
 *
 * 解决的问题:`/api/generate` 不需要登录即可调用，浏览器端的
 * `navigator.sendBeacon(url, new Blob([json], { type: 'text/plain' }))`
 * 属于「简单请求」，不触发 CORS 预检，第三方页面可以静默烧掉某个用户
 * 当天的免费额度。这里用 `Sec-Fetch-Site` + `Origin` 双重判断。
 *
 * 注意:服务端到服务端调用（PayPal / Clerk webhook、SSR fetch）通常不带
 * 这两个头，因此**不适用于 webhook 路由**，只用于面向浏览器的写接口。
 */

/** 判断请求是否来自本站页面。无 Origin/Sec-Fetch-Site 时按放行处理（同上）。 */
export function isSameOriginRequest(request: Request): boolean {
  const fetchSite = request.headers.get('sec-fetch-site');

  // 现代浏览器的权威信号：same-origin / none（地址栏直接访问）放行
  if (fetchSite) {
    return fetchSite === 'same-origin' || fetchSite === 'none';
  }

  // 回退：比对 Origin 的 host 与请求 Host
  const origin = request.headers.get('origin');
  if (!origin) return true;

  const host = request.headers.get('host');
  if (!host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    // Origin 不是合法 URL
    return false;
  }
}

/**
 * 便捷封装：不同源时返回 403 响应，同源时返回 null 让调用方继续。
 * 用法：`const denied = rejectCrossOrigin(request); if (denied) return denied;`
 */
export function rejectCrossOrigin(request: Request): Response | null {
  if (isSameOriginRequest(request)) return null;
  return new Response(
    JSON.stringify({ success: false, error: 'Cross-origin request rejected' }),
    { status: 403, headers: { 'Content-Type': 'application/json' } }
  );
}
