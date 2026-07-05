import type { Metadata } from 'next';
import { getD1Database } from '@/lib/cloudflare';

/**
 * Result 页面的 server-side metadata。
 *
 * 由于 page.tsx 是 client component（含 hooks/canvas 操作），
 * 无法 export generateMetadata。这里用 layout.tsx (server component)
 * 在服务端从 D1 拉取名字数据,生成 SEO title/description/openGraph。
 *
 * layout 不会阻塞 children 渲染 — Next.js 会并行执行,
 * children (client component) 自己也会 fetch /api/names/[id] 获取数据。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; nameId: string }>;
}): Promise<Metadata> {
  const { nameId } = await params;

  let title = 'Your Chinese Name';
  let description = 'Discover the cultural meaning and beauty of a Chinese name.';
  let fullName: string | null = null;
  let pinyin: string | null = null;

  try {
    const db = await getD1Database();
    if (db) {
      const row = (await db
        .prepare(`SELECT chinese_name, pinyin FROM names WHERE name_id = ?`)
        .bind(nameId)
        .first()) as { chinese_name: string; pinyin: string } | null;

      if (row) {
        fullName = row.chinese_name;
        pinyin = row.pinyin;
        title = `${row.chinese_name} (${row.pinyin}) — Your Chinese Name`;
        description = `Discover the meaning, pronunciation, and cultural significance of the Chinese name ${row.chinese_name} (${row.pinyin}).`;
      }
    }
  } catch {
    // D1 不可用时回退到默认 metadata,不阻塞页面渲染
  }

  const siteUrl = 'https://getyourchinesename.com';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${siteUrl}/en/result/${nameId}`,
      ...(fullName && pinyin
        ? {
            // 无动态 OG 图(需 Edge runtime satori,Cloudflare 兼容性待验证)
            // 用站点默认 OG 图兜底
            images: [{ url: '/images/og-card.jpg', width: 1200, height: 630, alt: `${fullName} (${pinyin})` }],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: `${siteUrl}/en/result/${nameId}`,
    },
    // 名字数据不变,可长缓存,但仍允许重新验证以更新 metadata
    other: {
      'og:updated_time': String(Math.floor(Date.now() / 1000)),
    },
  };
}

export default function ResultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
