/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { GeneratedName } from '@/lib/name-generator';
import { CalligraphyDisplay } from '@/components/CalligraphyDisplay';
import { supportsCalligraphy } from '@/lib/calligraphy';
import { NameAnalysis } from '@/components/NameAnalysis';
import { HistoricalFigure } from '@/components/HistoricalFigure';
import { Button } from '@/components/ui/Button';
import { PremiumFeatures } from '@/components/PremiumFeatures';
import { ChapterEnd } from '@/components/ChapterEnd';
import { localePath } from '@/lib/seo';
import { useAuthoritativePremium } from '@/lib/use-authoritative-premium';
import { useUser } from '@clerk/nextjs';
import { SURNAMES } from '@/data/surnames';
import type { Surname } from '@/data/surnames';
import { assetUrl } from '@/lib/asset-url';
import FavoriteButton from '@/components/FavoriteButton';
import styles from './page.module.css';

/** Surname 的运行时扩展:i18n 翻译注入的多语言 origin(静态数据中无此字段) */
type SurnameWithOrigins = Surname & { origins?: Record<string, string> };

/** generator.form.meaningCategories 的 key(与 CATEGORIES 常量一致) */
type MeaningCategoryKey = 'wisdom' | 'courage' | 'beauty' | 'nature' | 'fortune' | 'strength' | 'harmony' | 'elegance' | 'virtue' | 'art';

/**
 * 把文案里的 **强调** 片段渲染成 <strong>。
 * 姓氏由来文案（surnames.ts 与各语言 messages）里带 Markdown 强调标记，
 * 之前直接当正文输出，页面上会看到成对的星号。
 */
function renderInlineEmphasis(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    /^\*\*[^*]+\*\*$/.test(part) ? (
      <strong key={i} style={{ fontWeight: 'var(--weight-strong)' }}>{part.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function SurnameOriginCard({ surname }: { surname: SurnameWithOrigins }) {
  const locale = useLocale();
  const t = useTranslations('result');
  // C6 修复: 用 codePointAt 处理 supplementary plane 字符(如罕见姓氏 𠮷)
  // charCodeAt(0) 对代理对返回高位代理,永远匹配不到文件
  const charCode = surname.character.codePointAt(0)!.toString(16);
  const targetSrc = assetUrl(`/images/surnames/${charCode}.webp`);
  const [hasImage, setHasImage] = useState<boolean>(true);

  useEffect(() => {
    setHasImage(true);
  }, [targetSrc]);

  const currentSurname = (SURNAMES.find(s => s.character === surname.character) as SurnameWithOrigins | undefined) || surname;
  const originText = currentSurname.origins?.[locale] || currentSurname.origin || surname.origin;

  return (
    <div style={{ 
      marginBottom: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      alignItems: 'stretch'
    }}>
      {/* 姓氏代表文物/肖像图 - 上下排版，无剪裁，尽量展示原图尺寸
          插图不再套卡片：去掉描边、投影与外框，只给图片自身一个 8px 圆角 */}
      {hasImage && (
        <div style={{ 
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <img
            src={targetSrc}
            alt={`${surname.character} Surname Origin`}
            onError={() => setHasImage(false)}
            style={{
              maxWidth: '100%',
              height: 'auto',
              display: 'block',
              borderRadius: 'var(--radius-sm)'
            }}
            loading="lazy"
            decoding="async"
            width={400}
            height={300}
          />
        </div>
      )}

      <div>
        <h3 style={{ margin: '0 0 10px 0', fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', color: 'var(--text-strong)', fontWeight: 'var(--weight-strong)' }}>
          {t('originOfSurname', { character: surname.character, pinyin: surname.pinyin })}
        </h3>
        {originText ? (
          String(originText)
            .split(/\n\n+/)
            .map((para, i) => (
              <p
                key={i}
                className="reading"
                style={{
                  margin: 0,
                  textAlign: 'left',
                  ...(i > 0 ? { marginTop: 'var(--reading-para-gap)' } : {}),
                }}
              >
                {renderInlineEmphasis(para)}
              </p>
            ))
        ) : (
          <p className="reading" style={{ margin: 0, textAlign: 'left' }}>
            {t('surnameGenericOrigin')}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ResultPage() {
  const params = useParams();
  const nameId = params.nameId as string;
  const t = useTranslations('result');
  const tCommon = useTranslations('common');
  const tGen = useTranslations('generator.form.meaningCategories');
  const locale = useLocale();
  
  const { user, isLoaded } = useUser();
  const metadataPremium = user?.publicMetadata?.isPremium === true;
  const metadataUntil = user?.publicMetadata?.premiumUntil as number | undefined;
  const { serverPremium } = useAuthoritativePremium({
    isLoaded,
    userId: user?.id,
    metadataPremium,
    metadataUntil,
  });
  const router = useRouter();
  const [data, setData] = useState<GeneratedName | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [isPremium, setIsPremium] = useState<boolean>(false);
  // 服务端在 /api/names/[id] 里算出「当前登录者是不是这条记录的归属者」。
  // 之前一律把 isOwner={true} 传给 PremiumFeatures，等于告诉一个打开别人
  // 分享链接的访客「这是你的名字」，下载/印章入口因此对所有人生效。
  const [isOwner, setIsOwner] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  // C3 修复: 跟踪当前 Audio 实例,名字切换时暂停上一个音频
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // 名字变更时停止当前播放:暂停 Audio + 取消浏览器原生语音合成
    audioRef.current?.pause();
    audioRef.current = null;
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, [data?.fullName]);

  useEffect(() => {
    // 加载名字数据:先从 sessionStorage(本会话刚生成,最快),
    // 失败则 fetch D1 兜底(支持分享链接/重新访问/SEO 爬虫)
    let cancelled = false;
    setIsLoading(true);
    setLoadError(false);

    async function loadName() {
      // 1. sessionStorage (本会话内刚生成)
      try {
        const stored = sessionStorage.getItem(`name_${nameId}`);
        if (stored) {
          if (!cancelled) {
            setData(JSON.parse(stored));
            setIsLoading(false);
          }
          return;
        }
      } catch {
        // sessionStorage 不可用或 JSON 解析失败,继续服务端兜底
      }

      // 2. 服务端兜底 (分享链接/重新访问/爬虫)
      try {
        const res = await fetch(`/api/names/${encodeURIComponent(nameId)}`);
        if (!res.ok) {
          if (!cancelled) {
            setLoadError(true);
            setIsLoading(false);
          }
          return;
        }
        const json = await res.json();
        if (!cancelled && json.success && json.data) {
          setData(json.data as GeneratedName);
          setIsOwner(json.isOwner === true);
          // 同步写回 sessionStorage,后续刷新走快路径
          try {
            sessionStorage.setItem(`name_${nameId}`, JSON.stringify(json.data));
          } catch {
            // sessionStorage 满/不可用,忽略
          }
          setIsLoading(false);
        }
      } catch {
        if (!cancelled) {
          setLoadError(true);
          setIsLoading(false);
        }
      }
    }

    loadName();
    return () => { cancelled = true; };
  }, [nameId]);

  /**
   * 删除这条名字记录（仅归属者可见入口）。
   *
   * 三处都要清：页面跳走（否则离开后按后退键还能看到已删内容）、
   * sessionStorage 缓存（否则刷新会命中本地副本，误以为没删掉）、
   * 以及服务端 DELETE 的三张表。
   */
  const handleDeleteName = async () => {
    if (!window.confirm(t('deleteConfirm'))) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch(`/api/names/${encodeURIComponent(nameId)}`, {
        method: 'DELETE',
      });
      if (res.status !== 204 && !res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      try {
        sessionStorage.removeItem(`name_${nameId}`);
      } catch {
        // sessionStorage 不可用时忽略
      }
      router.push(localePath(locale, '') || '/');
    } catch {
      setDeleteError(t('deleteFailed'));
      setIsDeleting(false);
    }
  };

  useEffect(() => {
    if (isLoaded && user) {
      const premiumUntil = user.publicMetadata?.premiumUntil as number | undefined;
      const nowSec = Math.floor(Date.now() / 1000);
      const metadataActive =
        user.publicMetadata?.isPremium === true &&
        (!premiumUntil || nowSec < premiumUntil);
      setIsPremium(metadataActive || serverPremium);
    } else if (isLoaded) {
      setIsPremium(false);
    }
  }, [user, isLoaded, serverPremium]);

  if (isLoading) {
    // 骨架屏：按真实版式给出占位（书法大字 + 拼音条 + 正文段落），
    // 比一行 "Loading..." 更少"空白期"，也避免跨语言硬编码文案。
    return (
      <div className={styles.skeletonWrap} role="status" aria-busy="true">
        <span className="sr-only">{tCommon('loading')}</span>
        <div className={`${styles.skeletonBlock} ${styles.skeletonName}`} aria-hidden="true" />
        <div className={`${styles.skeletonBlock} ${styles.skeletonPinyin}`} aria-hidden="true" />
        <div className={styles.skeletonParagraph} aria-hidden="true">
          <div className={styles.skeletonLine} />
          <div className={styles.skeletonLine} />
          <div className={`${styles.skeletonLine} ${styles.skeletonLineShort}`} />
        </div>
      </div>
    );
  }

  if (loadError || !data) {
    // 数据加载失败:提供友好的恢复路径,而非永远卡在 "Loading..."
    return (
      <div className="container flex-center" style={{ minHeight: '60vh', flexDirection: 'column', gap: '20px' }}>
        <p style={{ fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', color: 'var(--text-secondary)' }}>
          {t('notFoundOrExpired')}
        </p>
        <Link href={localePath(locale, '/generate')} className={styles.primaryLinkButton}>
          {t('regenerate')}
        </Link>
      </div>
    );
  }

  // Get Pinyin list directly from the data elements for 100% correct, separate display
  // 姓氏拼音可能为空（数据未收录的冷僻姓氏 + 老记录），不能渲染成一个
  // 空白 capsule。滤掉空串后剩下名部分的音节，版式不会崩。
  const pinyinList = [
    data.surname.pinyin,
    ...data.givenName.map(char => {
      const p = char.pinyin.toLowerCase();
      return p.charAt(0).toUpperCase() + p.slice(1);
    })
  ].filter((s): s is string => Boolean(s));

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareTwitter = () => {
    if (typeof window === 'undefined') return;
    const text = encodeURIComponent(`Check out my Chinese name card: ${data.fullName} (${pinyinList.join(' ')})!`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer');
  };

  const handleShareFacebook = () => {
    if (typeof window === 'undefined') return;
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadCard = async () => {
    // 确保字体已加载
    // 字体栈拆分后按栈顺序逐一 load：名字落在 Names 分片，UI 分片只覆盖固定文案
    const fontStyles = [
      '68px "Zhi Mang Xing UI"',
      '68px "Zhi Mang Xing Names"',
      '500 20px "Cormorant Garamond"',
      '400 20px "Open Sans"',
      '600 20px "Open Sans"',
      '400 13px "Open Sans"',
      '600 68px "Noto Serif SC"',
    ];
    await Promise.allSettled(fontStyles.map(f => document.fonts.load(f)));
    await document.fonts.ready;

    const canvas = document.createElement('canvas');
    const W = 800, H = 420;
    const SCALE = 2;
    canvas.width = W * SCALE;
    canvas.height = H * SCALE;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(SCALE, SCALE);

    // === 1. 背景 ===
    // 填充底色
    ctx.fillStyle = '#e3ded5';
    ctx.fillRect(0, 0, W, H);
    // 径向渐变
    const bgGrad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) / 2);
    bgGrad.addColorStop(0, '#f5f2eb');
    bgGrad.addColorStop(1, '#d8d3c5');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const containerTop = 45;
    const containerBottom = 375;
    const containerHeight = 330;

    // === 2. 左右轴杆 (Scroll Rods) ===
    const rodWidth = 16;
    const rodLeftX = 20;
    const rodRightX = W - 20 - rodWidth; // 764

    const drawRod = (x: number) => {
      ctx.save();
      // 阴影
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetX = x === rodLeftX ? 2 : -2;
      ctx.shadowOffsetY = 2;

      // 轴杆渐变色
      const rodGrad = ctx.createLinearGradient(x, containerTop, x + rodWidth, containerTop);
      rodGrad.addColorStop(0, '#3d1b18');
      rodGrad.addColorStop(0.25, '#5a2520');
      rodGrad.addColorStop(0.5, '#8c3b32');
      rodGrad.addColorStop(0.75, '#5a2520');
      rodGrad.addColorStop(1, '#3d1b18');
      
      ctx.fillStyle = rodGrad;
      // 绘制圆角轴杆
      if (typeof ctx.roundRect === 'function') {
        ctx.beginPath();
        ctx.roundRect(x, containerTop, rodWidth, containerHeight, 3);
        ctx.fill();
      } else {
        ctx.fillRect(x, containerTop, rodWidth, containerHeight);
      }
      ctx.restore();
    };

    // 绘制金色旋钮
    const drawKnob = (x: number, y: number) => {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.4)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;

      const knobGrad = ctx.createLinearGradient(x, y, x, y + 12);
      knobGrad.addColorStop(0, '#ffd700');
      knobGrad.addColorStop(0.5, '#b8860b');
      knobGrad.addColorStop(1, '#ffd700');

      ctx.fillStyle = knobGrad;
      const knobWidth = 22;
      const knobHeight = 12;
      const knobX = x + (rodWidth - knobWidth) / 2; // 居中于轴杆

      if (typeof ctx.roundRect === 'function') {
        ctx.beginPath();
        ctx.roundRect(knobX, y, knobWidth, knobHeight, 4);
        ctx.fill();
      } else {
        ctx.fillRect(knobX, y, knobWidth, knobHeight);
      }
      ctx.restore();
    };

    // 绘制左、右轴杆及其旋钮
    drawRod(rodLeftX);
    drawKnob(rodLeftX, containerTop);
    drawKnob(rodLeftX, containerBottom - 12);

    drawRod(rodRightX);
    drawKnob(rodRightX, containerTop);
    drawKnob(rodRightX, containerBottom - 12);

    // === 3. 卷轴纸张 (Scroll Paper) ===
    const paperX = rodLeftX + rodWidth; // 36
    const paperWidth = rodRightX - paperX; // 728
    const paperY = containerTop + 8; // 53
    const paperHeight = containerHeight - 16; // 314

    ctx.save();
    // 纸张阴影
    ctx.shadowColor = 'rgba(0,0,0,0.18)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;

    // 填充底色
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(paperX, paperY, paperWidth, paperHeight);

    // 纸张渐变背景 (纯白色素纸效果，从纯白过渡到极淡的浅白，保持素雅的纸张光影质感)
    const paperGrad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, paperWidth / 2);
    paperGrad.addColorStop(0, '#ffffff');
    paperGrad.addColorStop(1, '#fafafa');
    ctx.fillStyle = paperGrad;
    ctx.fillRect(paperX, paperY, paperWidth, paperHeight);
    ctx.restore(); // 恢复以清除纸张阴影

    // 上下红边边框 (12px)
    ctx.fillStyle = '#8e2a2a';
    ctx.fillRect(paperX, paperY, paperWidth, 12);
    ctx.fillRect(paperX, paperY + paperHeight - 12, paperWidth, 12);

    // 金色细线 (2px)
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(paperX, paperY + 12, paperWidth, 2);
    ctx.fillRect(paperX, paperY + paperHeight - 14, paperWidth, 2);

    // === 4. 祥云背景水印 ===
    ctx.save();
    ctx.translate(W / 2, H / 2); // 移动到中心
    ctx.scale(1.3, 1.3); // 缩放 (原 100x100 路径变为 130x130)
    ctx.translate(-50, -50); // 中心化
    ctx.fillStyle = '#8e2a2a';
    ctx.globalAlpha = 0.03;
    const cloudPath = new Path2D("M 50,20 C 58.3,20 65,26.7 65,35 C 65,41.2 61.2,46.5 55.8,48.7 C 58,50 59.5,52.3 59.5,55 C 59.5,59.1 56.1,62.5 52,62.5 C 51.1,62.5 50.3,62.3 49.5,62 C 48.7,62.3 47.9,62.5 47,62.5 C 42.9,62.5 39.5,59.1 39.5,55 C 39.5,52.3 41,50 43.2,48.7 C 37.8,46.5 34,41.2 34,35 C 34,26.7 40.7,20 50,20 Z");
    ctx.fill(cloudPath);
    ctx.restore();

    // === 5. 折行名字含义 (Wrap Meaning) ===
    const maxWidth = 597; // 728 * 0.82
    const meaningText = data.meaning || '';
    
    ctx.font = '400 13px "Open Sans", sans-serif';
    const wrapMeaningText = (text: string, maxW: number): string[] => {
      const lines: string[] = [];
      let currentLine = '';
      const words = text.split(' ');
      
      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const testLine = currentLine ? currentLine + ' ' + word : word;
        const testWidth = ctx.measureText(testLine).width;
        if (testWidth > maxW) {
          if (currentLine) {
            lines.push(currentLine);
          }
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) {
        lines.push(currentLine);
      }
      return lines;
    };
    const meaningLines = wrapMeaningText(meaningText, maxWidth);

    // === 6. 精准计算垂直居中与整体绘制 ===
    const nameHeight = 68;
    const pinyinHeight = 20;
    const lineSpacing = 19.5; // 13px * 1.5 lineHeight
    const meaningHeight = meaningLines.length * lineSpacing;

    const gapNamePinyin = 15;
    const gapPinyinMeaning = 20;

    const totalHeight = nameHeight + gapNamePinyin + pinyinHeight + gapPinyinMeaning + meaningHeight;
    const startY = H / 2 - totalHeight / 2; // 整体在 420 逻辑高度的垂直居中起点

    // 绘制书法名字
    // 含书法字体无法覆盖的字符时整名降级宋体（与卷轴策略一致，避免混排割裂）
    ctx.font = supportsCalligraphy(data.fullName)
      ? '400 68px "Zhi Mang Xing UI", "Zhi Mang Xing Names", "STKaiti", serif'
      : '600 68px "Noto Serif SC", "Songti SC", "STSong", serif';
    ctx.fillStyle = '#2B2118';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    const nameChars = [...data.fullName];
    const charSpacing = 10;

    // 计算名字总宽度，实现完美水平居中
    let totalNameWidth = 0;
    const charWidths = nameChars.map(ch => {
      const w = ctx.measureText(ch).width;
      totalNameWidth += w;
      return w;
    });
    totalNameWidth += charSpacing * (nameChars.length - 1);

    let currentX = W / 2 - totalNameWidth / 2;
    const nameY = startY;
    nameChars.forEach((ch, idx) => {
      ctx.fillText(ch, currentX, nameY);
      currentX += charWidths[idx] + charSpacing;
    });

    // 绘制拼音
    const pinyinY = nameY + nameHeight + gapNamePinyin;
    ctx.font = '400 20px "Open Sans", sans-serif';
    ctx.fillStyle = '#6B5D4F';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(pinyinList.join(' '), W / 2, pinyinY);

    // 绘制名字含义
    const meaningStartY = pinyinY + pinyinHeight + gapPinyinMeaning;
    ctx.font = '400 13px "Open Sans", sans-serif';
    ctx.fillStyle = '#6B5D4F';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    meaningLines.forEach((line, idx) => {
      ctx.fillText(line, W / 2, meaningStartY + idx * lineSpacing);
    });

    // === 7. 右下角古篆“中国”印章 ===
    const sealX = 720;
    const sealY = 303;
    const sealW = 28;
    const sealH = 54;

    ctx.save();
    ctx.fillStyle = 'rgba(201, 42, 42, 0.04)';
    ctx.strokeStyle = '#c92a2a';
    ctx.lineWidth = 2;
    if (typeof ctx.roundRect === 'function') {
      ctx.beginPath();
      ctx.roundRect(sealX, sealY, sealW, sealH, 3);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillRect(sealX, sealY, sealW, sealH);
      ctx.strokeRect(sealX, sealY, sealW, sealH);
    }

    // 绘制内嵌 SVG 字形矢量路径
    ctx.translate(sealX + 5, sealY + 9); // viewBox 居中
    ctx.scale(0.45, 0.45); // viewBox 40x80 => 18x36 (0.45 缩放)
    ctx.strokeStyle = '#c92a2a';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 中
    const path1 = new Path2D("M20 6v28");
    const path2 = new Path2D("M12 13c0-4 4-5 8-5s8 1 8 5v12c0 4-4 5-8 5s-8-1-8-5V13z");
    // 國
    const path3 = new Path2D("M9 44c0-3 3-4 11-4s11 1 11 4v26c0 3-3 4-11 4S9 73 9 70V44z");
    const path4 = new Path2D("M14 49h12");
    const path5 = new Path2D("M14 57h12");
    const path6 = new Path2D("M20 46v22");
    const path7 = new Path2D("M14 65h12");

    ctx.stroke(path1);
    ctx.stroke(path2);
    ctx.stroke(path3);
    ctx.stroke(path4);
    ctx.stroke(path5);
    ctx.stroke(path6);
    ctx.stroke(path7);

    ctx.restore();

    // === 8. 导出图像 ===
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${data.fullName}_card.png`;
      // 必须挂到 DOM 上再点：Firefox 里游离的 <a> 不会触发下载。
      // revoke 也要延后——同步撤销会让 Safari 拿到一个已失效的 blob URL，
      // 文件落盘为空。60 秒后回收足够覆盖慢速磁盘写入。
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    }, 'image/png');
  };

  return (
    <div className="container" style={{ padding: '40px 24px', maxWidth: '800px' }}>
      {/* Developer Testing Mode Banner */}
      {process.env.NODE_ENV === 'development' && (
        <div style={{
          background: 'rgba(211,47,47,0.08)',
          border: '1px dashed var(--primary-color)',
          borderRadius: 'var(--radius-sm)',
          padding: '12px 16px',
          marginBottom: '32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 'var(--text-small)',
          lineHeight: 'var(--leading-small)'
        }}>
          <span style={{ color: 'var(--primary-color)', fontWeight: 'var(--weight-strong)' }}>
            🧪 测试工具栏 (Developer Mode): 模拟会员身份来测试分享功能
          </span>
          <button 
            onClick={() => setIsPremium(!isPremium)}
            style={{
              background: 'var(--primary-color)',
              color: 'var(--text-on-primary)',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'var(--weight-strong)',
              fontSize: 'var(--text-small)',
              lineHeight: 'var(--leading-small)',
            }}
          >
            {isPremium ? '切换为普通用户 (Free)' : '切换为已付费会员 (Premium)'}
          </button>
        </div>
      )}

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--text-strong)', marginBottom: '8px' }}>
          {t('title')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>
          {t('subtitle')}
        </p>
      </div>

      <div id="shareable-card" style={{ width: '100%', marginBottom: '40px', textAlign: 'left' }}>
        {/* 名字 & 拼音 - 经典布局：大红色字 + 水印 + 单字拼音对齐排列 + 圆形红喇叭 */}
        <div style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 0 40px 0',
          textAlign: 'center',
          overflow: 'hidden',
          width: '100%',
          marginBottom: '24px',
          borderBottom: '1px solid var(--border-color)'
        }}>
          {/* 姓名 + 背景暗纹共用同一个盒子，暗纹与外框严格同心：
              之前暗纹是相对整块 hero 居中的，比名字大 1.7 倍且偏移，看起来像印刷套印没对准 */}
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '24px' }}>
            <span aria-hidden="true" style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'var(--text-watermark-xl)',
              fontFamily: 'var(--font-serif-cn)',
              fontWeight: 'var(--weight-strong)',
              color: 'var(--text-primary)',
              opacity: 0.035,
              letterSpacing: 'var(--tracking-name)',
              paddingLeft: 'var(--tracking-name)',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              userSelect: 'none',
              zIndex: 1
            }}>
              {data.fullName}
            </span>

            {/* 大红色字姓名 - 使用 clamp 流体字号,避免 3-4 字姓名在小屏溢出 */}
            <div style={{
              position: 'relative',
              fontSize: 'var(--text-name-result)',
              // 任一字不在书法子集内时整名统一退到宋体，避免单字混排
              fontFamily: supportsCalligraphy(data.fullName)
                ? 'var(--font-calligraphy)'
                : 'var(--font-serif-cn)',
              color: 'var(--text-strong)',
              fontWeight: 'var(--weight-regular)',
              letterSpacing: 'var(--tracking-name)',
              lineHeight: 'var(--leading-name)',
              zIndex: 2,
              overflowWrap: 'break-word'
            }}>
              {data.fullName}
            </div>
          </div>

          {/* 拼音对齐横向排列 (移除了重复显示的汉字行) */}
          <div style={{
            display: 'flex',
            gap: '24px',
            justifyContent: 'center',
            zIndex: 2,
            marginBottom: '24px'
          }}>
            {pinyinList.map((syl, i) => (
              <span key={i} style={{
                fontSize: 'var(--text-pinyin)',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 'var(--weight-regular)',
                lineHeight: 'var(--leading-pinyin)',
                letterSpacing: 'var(--tracking-pinyin)'
              }}>
                {syl}
              </span>
            ))}
          </div>

          {/* 发音 + 收藏按钮组 */}
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', zIndex: 2 }}>
          <button
            onClick={() => {
              if (isPlaying) return;
              if (!data?.fullName) return;
              setIsPlaying(true);

              const fullName = data.fullName;
              const stopPlaying = () => setIsPlaying(false);

              // 生产环境优先走服务端 Google TTS(海外部署,Google TTS 可达,音质更好)
              // 本地开发环境(localhost)由于网络限制 Google TTS 不可达,回退到浏览器原生语音
              const isLocalDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

              const tryServerTTS = () => {
                const audioUrl = `/api/tts?text=${encodeURIComponent(fullName)}`;
                const audio = new Audio(audioUrl);
                // C3 修复: 存入 ref 以便名字切换时暂停
                audioRef.current = audio;
                audio.onended = stopPlaying;
                audio.onerror = () => {
                  // 服务端 TTS 失败,回退到浏览器原生语音
                  fallbackToWebSpeech();
                };
                audio.play().catch(() => {
                  fallbackToWebSpeech();
                });
              };

              const fallbackToWebSpeech = () => {
                const synth = window.speechSynthesis;
                if (!synth) {
                  stopPlaying();
                  return;
                }
                const utter = new SpeechSynthesisUtterance(fullName);
                utter.lang = 'zh-CN';
                utter.rate = 0.8;
                const voices = synth.getVoices();
                const zhVoice = voices.find(v => v.lang.startsWith('zh'));
                if (zhVoice) utter.voice = zhVoice;
                utter.onend = stopPlaying;
                utter.onerror = stopPlaying;
                synth.cancel();
                synth.speak(utter);
              };

              if (isLocalDev) {
                // 本地开发:直接用浏览器原生语音,避免等待超时的 Google TTS 请求
                fallbackToWebSpeech();
              } else {
                // 生产环境:优先 Google TTS,失败再回退
                tryServerTTS();
              }
            }}
            style={{
              background: 'var(--primary-color)',
              border: 'none',
              cursor: 'pointer',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-on-primary)',
              boxShadow: '0 4px 12px rgba(211,47,47,0.25)',
              transition: 'transform 0.1s, opacity 0.2s',
              zIndex: 2,
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
            aria-label="Pronounce"
            title="Pronounce"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
          </button>
          <FavoriteButton nameId={nameId} />
          </div>
        </div>

        {/* 名字解析 */}
        <div style={{ marginBottom: '32px' }}>
          <NameAnalysis data={data} t={t} />
        </div>

        {/* 英文名呼应：只展示生成时实际用到的依据（音/义/首字母），不暗示未发生的个性化 */}
        {data.englishEcho && (() => {
          const echo = data.englishEcho!;
          const parts: string[] = [];
          if (echo.surname) {
            parts.push(
              `${echo.surname.english} → ${echo.surname.chinese} (${t(`englishEchoBasis.${echo.surname.basis}`)})`
            );
          }
          if (echo.givenInitials) {
            for (const hit of echo.givenInitials) {
              parts.push(
                t('englishEchoInitial', {
                  letter: hit.letter.toUpperCase(),
                  chars: hit.chars.join('、'),
                })
              );
            }
          }
          if (echo.meaningCategories && echo.meaningCategories.length > 0) {
            const cats = echo.meaningCategories
              .map((cat) => tGen(cat as MeaningCategoryKey) || cat)
              .join('、');
            parts.push(t('englishEchoMeaning', { categories: cats }));
          }
          if (parts.length === 0) return null;
          return (
            <p
              style={{
                margin: '-20px 0 32px',
                fontSize: 'var(--text-small)',
                lineHeight: 'var(--leading-small)',
                color: 'var(--text-secondary)',
              }}
            >
              {t('englishEchoLabel')}：{parts.join(' · ')}
            </p>
          );
        })()}

        {/* 寓意解读不再渲染存量英文整句：本地化的逐字义（NameAnalysis）与
            文化注记（culturalNoteTemplate）已覆盖同一内容，旧记录无需迁移。 */}

        {/* 书法展示 - 毛笔卷轴展示 (在寓意解读的下方) */}
        <div style={{ marginBottom: '32px' }}>
          <CalligraphyDisplay name={data.fullName} />
          <p className="caption" style={{ textAlign: 'center', margin: '10px 0 0' }}>
            {t('calligraphyCaption')}
          </p>
        </div>

        {/* 文化背景 + 历史人物：暖白通栏带（与上方暖纸、下方分享区交替） */}
        <div className="band-bleed band-bleed-pad">
        {/* Cultural Background & Surname Origin */}
        <div>
          <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', marginBottom: '12px', color: 'var(--text-strong)' }}>
            {t('culturalBackground')}
          </h2>
          {String(t('surnameImportance'))
            .split(/\n\n+/)
            .map((para, i, arr) => (
              <p
                key={i}
                className="reading"
                style={{
                  textAlign: 'left',
                  margin: 0,
                  ...(i > 0 ? { marginTop: 'var(--reading-para-gap)' } : {}),
                  ...(i === arr.length - 1 ? { marginBottom: '24px' } : {}),
                }}
              >
                {para}
              </p>
            ))}
          
          <SurnameOriginCard surname={data.surname} />

          {(() => {
            const categoriesList = Array.from(new Set(data.givenName.flatMap(c => c.categories)));
            const localizedCategories = categoriesList.map(cat => tGen(cat as MeaningCategoryKey) || cat).join(', ');
            const localizedElements = data.givenName.map(c => t(`elements.${c.element}` as `elements.${typeof c.element}`) || c.element).join(' & ');
            
            const culturalNote = t('culturalNoteTemplate', {
              categories: localizedCategories,
              elements: localizedElements
            });

            return (
              <p className="gloss" style={{ margin: '0 0 24px' }}>
                {culturalNote}
              </p>
            );
          })()}
        </div>

        {/* Historical Figures (Moved inside the card, directly following the origin section) */}
        {data.historicalFigures && data.historicalFigures.length > 0 && (
          <div style={{ marginTop: '24px', borderTop: '1px dashed var(--border-color)', paddingTop: '24px' }}>
            <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', marginBottom: '16px', color: 'var(--text-strong)' }}>
              {t('historicalFigures')}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {data.historicalFigures.map((fig, i) => (
                <HistoricalFigure key={i} figure={fig} t={t} isPremium={isPremium} />
              ))}
            </div>
          </div>
        )}
        </div>

        {/* Share / Action Panel — 内嵌在主卡片底部
            分享/复制链接对所有人开放（传播不该被付费墙挡住）；
            下载高清卡片仍保留给会员。 */}
        {(
          <div style={{ marginTop: '32px', paddingTop: '32px', textAlign: 'center' }}>
            <div>
              <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)', color: 'var(--text-strong)', marginBottom: '8px' }}>
                🎉 {t('share.title')}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)', marginBottom: '24px' }}>
                {t('share.description')}
              </p>

              <div className="share-actions-row" style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {/* Copy Link Button */}
                <Button onClick={handleCopyLink} variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                  </svg>
                  {copied ? t('share.copied') : t('share.copyLink')}
                </Button>

                {/* Download Calligraphy Card Button — 会员专享 */}
                {isPremium && (
                  <Button onClick={handleDownloadCard} variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    {t('share.download')}
                  </Button>
                )}

                {/* Share to Twitter */}
                <Button onClick={handleShareTwitter} variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  X (Twitter)
                </Button>

                {/* Share to Facebook */}
                <Button onClick={handleShareFacebook} variant="outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                  </svg>
                  Facebook
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 会员功能模块 — 会员看完整内容,非会员看「章回收尾」
          免费内容以说书人式收尾 + 一行红字续篇链接,真实会员数据不渲染 */}
      {/* 会员功能 / 章回收尾：暖白通栏带，与上方分享区（暖纸）交替 */}
      <div className="band-bleed band-bleed-pad">
        {/* 筛选被放宽时明确告诉用户，而不是静默换个条件 */}
        {data.relaxedFilters && data.relaxedFilters.length > 0 && (
          <p
            style={{
              margin: '0 auto 16px',
              maxWidth: '640px',
              textAlign: 'center',
              color: 'var(--text-secondary)',
              fontSize: 'var(--text-small)',
              lineHeight: 'var(--leading-small)',
            }}
          >
            {t('relaxedFiltersNotice', {
              filters: data.relaxedFilters
                .map((f) => t(`filterNames.${f}`))
                .join(' · '),
            })}
          </p>
        )}

        {/* 阴阳偏好没被精确满足时，卡片上方给一句说明——否则用户看到
            「要 50% 平衡」得到的却是 40%，只会以为算法错了。 */}
        {data.yinyangSatisfied === false && (
          <p
            style={{
              margin: '0 auto 16px',
              maxWidth: '640px',
              textAlign: 'center',
              color: 'var(--text-secondary)',
              fontSize: 'var(--text-small)',
              lineHeight: 'var(--leading-small)',
            }}
          >
            {t('yinyangApprox')}
          </p>
        )}

        {isPremium ? (
          <PremiumFeatures data={data} t={t} isOwner={isOwner} />
        ) : (
          <ChapterEnd data={data} />
        )}
      </div>

      {/* 删除入口：只给归属者。服务端 DELETE 独立鉴权，这里只负责不把
          一个必然 403 的按钮摆给访客看。 */}
      {isOwner && (
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button
            type="button"
            onClick={handleDeleteName}
            disabled={isDeleting}
            style={{
              background: 'none',
              border: 'none',
              padding: '4px 8px',
              color: 'var(--text-secondary)',
              fontSize: 'var(--text-small)',
              lineHeight: 'var(--leading-small)',
              textDecoration: 'underline',
              cursor: isDeleting ? 'default' : 'pointer',
              opacity: isDeleting ? 0.6 : 1,
            }}
          >
            {t('deleteName')}
          </button>
          {deleteError && (
            <p role="alert" style={{ margin: '8px 0 0 0', color: 'var(--primary-color)', fontSize: 'var(--text-small)', lineHeight: 'var(--leading-small)' }}>
              {deleteError}
            </p>
          )}
        </div>
      )}

      {/* Generate Another 按钮 — 统一放在 PremiumFeatures 模块下方
          会员和非会员都用红色大按钮,视觉一致,且位于页面最底部作为结束 CTA */}
      <div style={{ textAlign: 'center', marginTop: '40px', paddingBottom: '32px' }}>
        <Link href={`${localePath(locale, '/generate')}?new=true`}>
          <Button size="lg">{t('generateAnother')}</Button>
        </Link>
      </div>
    </div>
  );
}
