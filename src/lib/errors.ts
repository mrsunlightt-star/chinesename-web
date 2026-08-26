/**
 * 从任意抛出的异常中提取人类可读的错误信息。
 *
 * catch 变量在 TS 4.4+ 默认为 unknown,这里统一收窄:
 * - Error 实例取其 message
 * - 字符串直接返回
 * - 其余返回兜底文案
 */
export function getErrorMessage(err: unknown, fallback = 'Unknown error'): string {
  if (err instanceof Error) return err.message;
  if (typeof err === 'string') return err;
  return fallback;
}
