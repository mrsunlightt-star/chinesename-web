import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'es', 'pt-BR', 'de', 'fr', 'ru', 'ko', 'ja', 'lo', 'th', 'ms'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',

  // ── 语言只由 URL 决定，不猜、不粘 ──────────────────────────────────
  // next-intl 的默认值会做两件危险的事，as-needed 模式下尤其致命：
  //
  // 1. localeDetection 默认 true：访问无前缀的 `/` 时按 Accept-Language /
  //    NEXT_LOCALE 探测语言，德语浏览器会被 307 到 /de。表现为「默认语言
  //    莫名变成德语」。
  // 2. localeCookie 默认 {name:'NEXT_LOCALE'}：中间件在每个 200 响应里
  //    写 Set-Cookie 记住本次语言。于是访客一旦进过 /de，cookie 就被钉成
  //    de，之后打开 `/` 又被 307 回 /de —— 系统语言早就无关了。
  //
  // 两个默认值叠加，再碰上 LanguageSwitcher 用 next/navigation 的 router
  // 做软导航（不写 cookie），点「English」→ 请求 `/` 时带着 NEXT_LOCALE=de
  // → 中间件再 307 回 /de → URL 和界面都没变化，用户看到的就是「点了没反应」。
  //
  // 关掉之后：无前缀路径恒为 en，带前缀路径恒为对应语言，唯一事实来源是
  // URL。同时 SSG 响应上不再带 Set-Cookie（共享缓存里放带 Set-Cookie 的
  // 响应本身就是隐患）。全仓没有其他地方读 NEXT_LOCALE。
  localeDetection: false,
  localeCookie: false
});

export type Locale = typeof routing.locales[number];

