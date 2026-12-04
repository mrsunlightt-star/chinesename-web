import type { Metadata, Viewport } from 'next';
import { Inter, Source_Serif_4 } from 'next/font/google';
import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { ClerkProvider } from '@clerk/nextjs';
import { routing } from '../../i18n/routing';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import '../globals.css';

// Clerk 预置组件跟随网站当前语言显示。Lao 暂无 Clerk 官方语言包，因此会回退为英文。
const clerkLocalizationLoaders = {
  es: () => import('@clerk/localizations/es-ES').then(({ esES }) => esES),
  'pt-BR': () => import('@clerk/localizations/pt-BR').then(({ ptBR }) => ptBR),
  de: () => import('@clerk/localizations/de-DE').then(({ deDE }) => deDE),
  fr: () => import('@clerk/localizations/fr-FR').then(({ frFR }) => frFR),
  ru: () => import('@clerk/localizations/ru-RU').then(({ ruRU }) => ruRU),
  ko: () => import('@clerk/localizations/ko-KR').then(({ koKR }) => koKR),
  ja: () => import('@clerk/localizations/ja-JP').then(({ jaJP }) => jaJP),
  th: () => import('@clerk/localizations/th-TH').then(({ thTH }) => thTH),
  ms: () => import('@clerk/localizations/ms-MY').then(({ msMY }) => msMY),
} as const;

/*
 * 自托管正文与编辑标题字体：构建时下载并本地提供，避免运行时访问 Google。
 *
 * preload 的取舍 —— next/font 会把 `subsets` × `style` 的每个组合都塞一个
 * <link rel=preload> 进每个页面的 <head>，浏览器无条件全部下载。实测首页
 * 因此拉了 8 份、412KB 字体，而其中一大半根本没被渲染：
 *
 *   Inter italic（cyrillic 20KB + latin-ext 90KB + latin 51KB = 161KB）
 *     全站 12 处 font-style: italic 全部落在 var(--font-serif) 上
 *     （about / result 的引言段），Inter 的斜体一次都用不到 → 不声明 italic
 *
 *   Inter cyrillic（19KB）保留在 subsets 里 —— 它承载 ru 语种的字形，
 *     删掉会让俄语页掉到系统无衬线体。只为 19KB 丢掉一个语种的排版不划算。
 *
 *   Source Serif（normal 50KB + italic 51KB = 101KB）
 *     只服务博客正文 / about / result 的引言，首页一个字都没有 →
 *     preload: false，变量照旧注入，用到时由 unicode-range 触发下载
 *
 * 收窄后首页字体 412KB → 151KB（latin 48 + latin-ext 84 + cyrillic 19），
 * 字形覆盖没有变化：三个 subsets 全部保留，只是不再预加载用不到的斜体与衬线体。
 */
const inter = Inter({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: 'variable',
  style: 'normal',
  display: 'swap',
  variable: '--font-inter',
});

// 长文正文用的衬线体：只服务博客正文，界面/按钮/标题仍然是 Inter。
// 首页不渲染衬线正文，所以不预加载 —— 否则每个访客白下 101KB。
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  display: 'swap',
  preload: false,
  variable: '--font-source-serif',
});

// 全站只保留两套字形：Inter（界面/正文/标题）与本地 Zhi Mang Xing（书法）。
// 马善政已移除：它的字形气质与志莽行重叠，却只服务三个英文标题。
// 移动端 viewport 配置:
// - viewportFit=cover 启用 iPhone 刘海屏/底部安全区 (env(safe-area-inset-*))
// - themeColor 让移动浏览器顶栏适配品牌色
// - 不禁用缩放,保留无障碍能力
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
    { media: '(prefers-color-scheme: dark)', color: '#121212' },
  ],
};

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // 与 LocaleLayout 同理：generateMetadata 也读 next-intl，不设的话构建期
  // 收集 metadata 时又会退回 headers() 路径。
  setRequestLocale(locale);

  // Open Graph 的 locale 字段要求 BCP-47 的「language_TERRITORY」写法
  // （下划线，不是连字符）。11 个语种里只有英语、西班牙语有官方 OG 值，
  // 其余按 PayPal/Clerk 一样用最接近的地区变体。
  const OG_LOCALES: Record<string, string> = {
    en: 'en_US',
    es: 'es_ES',
    'pt-BR': 'pt_BR',
    de: 'de_DE',
    fr: 'fr_FR',
    ru: 'ru_RU',
    ko: 'ko_KR',
    ja: 'ja_JP',
    lo: 'lo_LA',
    th: 'th_TH',
    ms: 'ms_MY'
  };

  // 各国语言本地化 Meta 数据配置表
  const metaTranslations: Record<string, { title: string; description: string }> = {
    en: {
      title: "ChineseName - Discover Your Chinese Name | Calligraphy & Five Elements",
      description: "Get an authentic, culturally rich Chinese name based on your personality, birthday, and zodiac. Create elegant calligraphy, download vector seals, and explore ancient Five Elements analysis."
    },
    de: {
      title: "ChineseName - Entdecken Sie Ihren chinesischen Namen | Kalligraphie & Fünf Elemente",
      description: "Erhalten Sie einen authentischen chinesischen Namen basierend auf Ihrer Persönlichkeit und Ihrem Sternzeichen. Erstellen Sie Kalligraphien und persönliche Stempel."
    },
    fr: {
      title: "ChineseName - Découvrez votre nom chinois | Calligraphie et Cinq Éléments",
      description: "Obtenez un nom chinois authentique adapté à votre personnalité. Générez des calligraphies élégantes et des sceaux vectoriels personnalisés."
    },
    es: {
      title: "ChineseName - Descubre tu nombre chino | Caligrafía y Cinco Elementos",
      description: "Consigue un nombre chino auténtico basado en tu personalidad y zodiaco. Crea caligrafías elegantes y descarga sellos personalizados en formato vectorial."
    },
    "pt-BR": {
      title: "ChineseName - Descubra seu nome chinês | Caligrafia e Cinco Elementos",
      description: "Obtenha um nome chinês autêntico com base na sua personalidade. Crie caligrafias elegantes e faça o download de carimbos de assinatura vetoriais."
    },
    ko: {
      title: "ChineseName - 나만의 멋진 중국어 이름 짓기 | 서예 및 오행 분석",
      description: "성격, 생일, 띠를 바탕으로 전통적이고 의미 있는 중국어 이름을 지어보세요. 서예 벽지와 맞춤형 디지털 도장(인장) 다운로드 제공."
    },
    ru: {
      title: "ChineseName - Найдите свое китайское имя | Каллиграфия и Пять Элементов",
      description: "Получите аутентичное китайское имя на основе вашего характера. Создавайте каллиграфические обои и скачивайте векторные личные печати."
    },
    ja: {
      title: "ChineseName - 中国語の名前を見つける | 書道と五行説",
      description: "あなたの個性、誕生日、星座に基づいて、本物で文化的に豊かな中国語の名前を見つけましょう。美しい書道の壁紙を作成し、ベクター個人印鑑をダウンロードし、古代の五行分析を探索します。"
    },
    lo: {
      title: "ChineseName - ຄົ້ນພົບຊື່ພາສາຈີນຂອງທ່ານ | ຕົວອັກສອນຂຽນ & ຫ້າທາດ",
      description: "ຮັບຊື່ພາສາຈີນທີ່ແທ້ຈິງ ແລະ ອຸດົມສົມບູນໄປດ້ວຍວັດທະນະທຳ ໂດຍອີງໃສ່ບຸກຄະລິກກະພາບ, ວັນເກີດ ແລະ ລາສີຂອງທ່ານ. ສ້າງຕົວອັກສອນຂຽນທີ່ສະຫງ່າງາມ, ດາວໂຫຼດກາປະທັບແບບເວັກເຕີ, ແລະ ສຳຫຼວດການວິເຄາະຫ້າທາດບູຮານ."
    },
    th: {
      title: "ChineseName - ค้นหาชื่อภาษาจีนของคุณ | อักษรพู่กัน & ห้าธาตุ",
      description: "รับชื่อภาษาจีนที่แท้จริงและเปี่ยมด้วยคุณค่าทางวัฒนธรรมโดยอิงจากบุคลิกภาพ วันเกิด และราศีของคุณ สร้างการ์ดอักษรพู่กันที่สวยงาม ดาวน์โหลดตราประทับแบบเวกเตอร์ และร่วมวิเคราะห์ชื่อตามหลักห้าธาตุโบราณ"
    },
    ms: {
      title: "ChineseName - Temui Nama Cina Anda | Seni Khat & Lima Elemen",
      description: "Dapatkan nama Cina yang tulen dan kaya dengan budaya berdasarkan personaliti, hari lahir dan tanda zodiak anda. Cipta seni khat yang indah, muat turun cop peribadi vektor, dan terokai analisis Lima Elemen purba."
    }
  };

  const currentMeta = metaTranslations[locale] || metaTranslations.en;
  const baseUrl = "https://getyourchinesename.com";

  return {
    metadataBase: new URL(baseUrl),
    title: currentMeta.title,
    description: currentMeta.description,
    alternates: {
      canonical: locale === 'en' ? baseUrl : `${baseUrl}/${locale}`,
      languages: {
        // x-default 必须显式声明为英语根路径。缺了它，搜索引擎与社交抓取器
        // 只能按 hreflang 列表顺序（en 在前还好，但顺序不保证）或按 IP
        // 地理猜测「默认版本」——德语区访客被搜到 /de 的概率就此上升。
        "x-default": baseUrl,
        en: baseUrl,
        de: `${baseUrl}/de`,
        fr: `${baseUrl}/fr`,
        es: `${baseUrl}/es`,
        "pt-BR": `${baseUrl}/pt-BR`,
        ko: `${baseUrl}/ko`,
        ru: `${baseUrl}/ru`,
        ja: `${baseUrl}/ja`,
        lo: `${baseUrl}/lo`,
        th: `${baseUrl}/th`,
        ms: `${baseUrl}/ms`
      }
    },
    openGraph: {
      title: currentMeta.title,
      description: currentMeta.description,
      url: locale === 'en' ? baseUrl : `${baseUrl}/${locale}`,
      siteName: 'ChineseName',
      // og:locale 同样必须显式声明：缺省时 Telegram / Slack / WhatsApp 的
      // 链接预览会去抓 <html lang> 或干脆按抓取节点所在地猜语言。
      locale: OG_LOCALES[locale] ?? OG_LOCALES.en,
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l] ?? l),
      images: [
        {
          url: '/images/og-card.jpg',
          width: 1200,
          height: 630,
          alt: 'ChineseName - Discover Your Chinese Name'
        }
      ],
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: currentMeta.title,
      description: currentMeta.description,
      images: ['/images/og-card.jpg']
    }
  };
}

/**
 * 11 个语种在构建期全部预渲染。
 *
 * 不写这个函数时，`next build` 把 /[locale] 及其所有子页面都标成 ƒ (Dynamic)：
 * 构建产物里没有任何 HTML，每个访客的每次访问都要在 Worker 里完整跑一遍
 * React SSR（首页产出 220KB HTML）。Cloudflare 免费版每请求 CPU 预算只有
 * 10ms，实测首页一半请求直接 503 `error code: 1102` —— 这就是「官网转圈
 * 20 秒才打开」的真因：浏览器在 503 上反复重试。
 *
 * next-intl 的 getTranslations/getMessages 内部读 headers() 取 x-next-intl-locale，
 * 一读就 opt-in 动态渲染。setRequestLocale 把 locale 写进 React cache，
 * 让这些 API 走缓存值、不再碰 headers，从而允许整棵树静态化。
 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // 必须在任何 next-intl 数据 API 之前调用，否则 getMessages 会退回读 headers()，
  // 整个 layout + page 重新变成动态渲染。
  setRequestLocale(locale);
  const messages = await getMessages();
  const loadClerkLocalization =
    clerkLocalizationLoaders[locale as keyof typeof clerkLocalizationLoaders];
  const clerkLocalization = loadClerkLocalization
    ? await loadClerkLocalization()
    : undefined;
  // Cloudflare Web Analytics token (免费、无 cookie)
  // 本地开发留空则不注入脚本,避免污染统计
  const cfAnalyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

  // Clerk 登录/注册 URL 必须带 locale 前缀,否则会跳到 /sign-in(无 locale)导致 404
  // 这里在 ClerkProvider 上动态覆盖环境变量,确保所有 openSignIn/openSignUp 调用
  // 都跳转到正确的本地化路由(如 /en/sign-in)
  // 关键修复：当 locale 为 en 时,无前缀,对应 /sign-in
  const clerkSignInUrl = locale === 'en' ? '/sign-in' : `/${locale}/sign-in`;
  const clerkSignUpUrl = locale === 'en' ? '/sign-up' : `/${locale}/sign-up`;


  return (
    <html lang={locale} className={`${inter.variable} ${sourceSerif.variable}`} suppressHydrationWarning>
      <head>
        {/* 书法字体只预加载 3.2KB 的 UI 分片。
            之前 preload 的是 623KB 全量子集 —— 每个页面的 <head> 都下它，
            首屏首次绘制被推到 3.1s。名字用的 274KB 分片不预加载：
            只有结果页真的渲染书法大字时，字体栈才会去取它。 */}
        <link
          rel="preload"
          href="/fonts/zhi-mang-xing.ui.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* 预连接 PayPal 域名,加速 pricing 页面 PayPal SDK 加载
            - paypal.com: SDK core 脚本 + API 调用
            - paypalobjects.com: PayPal 静态资源(图标/iframe 资源)
            建立 TLS 连接后可复用,节省 pricing 页面 200-500ms */}
        <link rel="preconnect" href="https://www.paypal.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.paypal.com" />
        <link rel="preconnect" href="https://www.paypalobjects.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.paypalobjects.com" />
      </head>
      <body>
        {/* 键盘用户的第一站：跳过 Header 的 5 个导航项与登录按钮 */}
        <a href="#main-content" className="skip-link">
          {messages.common?.skipToContent ?? 'Skip to main content'}
        </a>
        <ClerkProvider
          signInUrl={clerkSignInUrl}
          signUpUrl={clerkSignUpUrl}
          signInFallbackRedirectUrl={`/${locale}`}
          signUpFallbackRedirectUrl={`/${locale}`}
          localization={clerkLocalization}
        >
          <NextIntlClientProvider messages={messages}>
            <Header />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </NextIntlClientProvider>
        </ClerkProvider>
        {cfAnalyticsToken && (
          <Script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={`{"token": "${cfAnalyticsToken}"}`}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}

