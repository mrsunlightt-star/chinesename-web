/**
 * 环境变量统一读取入口。
 *
 * OpenNext for Cloudflare 下,Worker 的 vars/secrets 可能挂在 globalThis 而非
 * process.env 上,这里统一兜底,避免各处散落 `as any` 类型绕过。
 */
export function getEnv(name: string): string {
  const fromProcess = process.env[name];
  if (fromProcess) return fromProcess;

  const fromGlobal = (globalThis as Record<string, unknown>)[name];
  return typeof fromGlobal === 'string' ? fromGlobal : '';
}
