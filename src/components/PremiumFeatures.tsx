/* eslint-disable react-hooks/set-state-in-effect */
import React, { useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { GeneratedName } from '../lib/name-generator';
import { supportsCalligraphy } from '@/lib/calligraphy';
import { Button } from './ui/Button';
import { HanziWriterComponent } from './HanziWriterComponent';
import styles from './PremiumFeatures.module.css';

/**
 * 正文按空行（\n\n）拆分为多个 <p>，段距与全站 --para-gap 统一。
 * 与博客/关于页的拆段规则配套：messages 里的长文案已按句切分为多段，
 * 单段时渲染结果与普通 <p> 完全一致（全局 reset 下 p 无默认边距）。
 */
function SplitParagraphs({
  text,
  className,
  style,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <>
      {String(text)
        .split(/\n\n+/)
        .map((para, i) => (
          <p
            key={i}
            className={className}
            style={{ ...style, ...(i > 0 ? { marginTop: 'var(--para-gap)' } : null) }}
          >
            {para}
          </p>
        ))}
    </>
  );
}

interface PremiumFeaturesProps {
  data: GeneratedName;
  /** next-intl 插值变量:键为模板占位符名,值为字符串或数字 */
  t: (key: string, values?: Record<string, string | number>) => string;
  isOwner?: boolean;
}

type TabType = 'seal' | 'wallpaper' | 'strokes' | 'report' | 'zodiac';

type BgType = 'image' | 'procedural';

interface WallpaperDef {
  name: string;
  bg: string;
  bgType: BgType;
  fontColor: string;
  decoration: string;
  isDark: boolean;
  previewGradient: string;
}

const WALLPAPERS: WallpaperDef[] = [
  {
    name: 'Rice Paper (米白宣纸)',
    bg: 'rice_paper',
    bgType: 'procedural',
    fontColor: '#2C1810',
    decoration: '📜',
    isDark: false,
    previewGradient: 'linear-gradient(135deg, #F5EFE0 0%, #E8DCC8 50%, #F0E6D3 100%)',
  },
  {
    name: 'Winter Plum (寒梅傲雪)',
    bg: 'winter_plum',
    bgType: 'procedural',
    fontColor: '#2C1810',
    decoration: '🌸',
    isDark: false,
    previewGradient: 'linear-gradient(180deg, #FAF8F5 0%, #F0EBE3 100%)',
  },
  {
    name: 'Forbidden Palace (紫禁宫殿)',
    bg: '/images/wallpapers/wp_palace.webp',
    bgType: 'image',
    fontColor: '#F5E6C8',
    decoration: '🏯',
    isDark: true,
    previewGradient: 'linear-gradient(160deg, #8B1A1A 0%, #5A0E0E 40%, #2C0606 100%)',
  },
  {
    name: 'Ink Wash Painting (水墨丹青)',
    bg: '/images/wallpapers/wp_ink_painting.webp',
    bgType: 'image',
    fontColor: '#1A1A1A',
    decoration: '🖌️',
    isDark: false,
    previewGradient: 'linear-gradient(180deg, #F5F2EC 0%, #C8C2B5 60%, #6B6558 100%)',
  },
  {
    name: 'Distant Mountains (远山黛色)',
    bg: '/images/wallpapers/wp_distant_mountains.webp',
    bgType: 'image',
    fontColor: '#2C3E50',
    decoration: '🏔️',
    isDark: false,
    previewGradient: 'linear-gradient(180deg, #E8EDF2 0%, #B5C0CC 50%, #7D8A99 100%)',
  },
  {
    name: 'City Sunset (城市晚霞)',
    bg: '/images/wallpapers/wp_city_sunset.webp',
    bgType: 'image',
    fontColor: '#2C1810',
    decoration: '🌇',
    isDark: false,
    previewGradient: 'linear-gradient(180deg, #FFB088 0%, #D85A4A 50%, #5A3A4A 100%)',
  },
  {
    name: 'Great Wall (长城雄关)',
    bg: '/images/wallpapers/wp_great_wall.webp',
    bgType: 'image',
    fontColor: '#F5E6C8',
    decoration: '🏯',
    isDark: true,
    previewGradient: 'linear-gradient(180deg, #8B7355 0%, #5A4A3A 50%, #2C1810 100%)',
  },
  {
    name: 'River Village (水岸人家)',
    bg: '/images/wallpapers/wp_river_village.webp',
    bgType: 'image',
    fontColor: '#1A2C3E',
    decoration: '🛶',
    isDark: false,
    previewGradient: 'linear-gradient(180deg, #D8E4E8 0%, #88A5B5 50%, #4A6A7A 100%)',
  },
];

const ZODIAC_KEYS = [
  "rat", "ox", "tiger", "rabbit", "dragon", "snake",
  "horse", "goat", "monkey", "rooster", "dog", "pig"
];

/**
 * 取某个公历日期所属的**农历年**（生肖按农历年而不是公历年切换）。
 *
 * 旧实现是 `(year - 1900) % 12`——直接用公历年。于是 2000-01-15 出生的人
 * 被判成龙，而 2000 年春节在 2 月 5 日，那天还是兔年。1–2 月出生的人
 * 整整错一个生肖，而生日正是这个页面唯一的输入。
 *
 * 用 `Intl` 的中国历拿到 relatedYear（农历年号），这是 TC39 规范里定义的
 * 历法，现代浏览器/Node 全支持。拿不到时回退到「2 月 4 日」这个近似的
 * 春节分界——比直接按公历年好得多，且不会抛错。
 */
function getLunarYear(date: Date): number {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-chinese', {
      year: 'numeric',
      timeZone: 'UTC',
    }).formatToParts(date);
    // 'relatedYear' 属于运行时返回、但 TS 的 Intl 类型未收录的 part 类型
    // （中国历、希伯来历用 relatedYear 而非 year 表示年号），所以这里绕过字面量收窄。
    const related = parts.find((p) => (p.type as string) === 'relatedYear');
    if (related) {
      const year = parseInt(related.value, 10);
      if (!Number.isNaN(year)) return year;
    }
  } catch {
    // 运行时没有中国历数据，走下面的近似
  }
  // 近似：春节几乎总在 1 月 21 日 – 2 月 20 日之间，取 2 月 4 日作为分界
  const y = date.getUTCFullYear();
  const boundary = Date.UTC(y, 1, 4);
  return date.getTime() < boundary ? y - 1 : y;
}

// Build the 2x2 seal character grid.
// 2-char names become "之 姓 / 印 名"; 3-char names become "名3 姓 / 印 名2".
function buildSealChars(fullName: string): string[] {
  const char1 = fullName[0] || '';
  const char2 = fullName[1] || '';
  if (fullName.length === 2) {
    return ['之', char1, '印', char2];
  }
  return [fullName[2] || '印', char1, '印', char2];
}

// ============================================================
//  程序化壁纸背景生成器（Canvas 绘制，零图片资源）
// ============================================================

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawRicePaper(ctx: CanvasRenderingContext2D, W: number, H: number) {
  // 基础米色渐变
  const grad = ctx.createRadialGradient(W * 0.5, H * 0.4, 100, W * 0.5, H * 0.5, Math.max(W, H));
  grad.addColorStop(0, '#F8F2E4');
  grad.addColorStop(0.6, '#F0E6D0');
  grad.addColorStop(1, '#E5D7B9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // 纤维纹理（确定性随机，保证同一壁纸风格一致）
  const rand = mulberry32(42);
  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 400; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const len = 20 + rand() * 80;
    const angle = rand() * Math.PI * 0.5 - Math.PI * 0.25;
    const thickness = 0.5 + rand() * 1.5;
    ctx.strokeStyle = rand() > 0.5 ? '#C4A87A' : '#B8956E';
    ctx.lineWidth = thickness;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }

  // 颗粒噪点
  ctx.globalAlpha = 0.04;
  for (let i = 0; i < 8000; i++) {
    const x = Math.floor(rand() * W);
    const y = Math.floor(rand() * H);
    ctx.fillStyle = rand() > 0.5 ? '#8B6914' : '#A08050';
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.globalAlpha = 1;

  // 四角轻微暗角
  const vignette = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(80,50,20,0.18)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}

function drawWinterPlum(ctx: CanvasRenderingContext2D, W: number, H: number) {
  // 素白背景
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#FBF9F6');
  bg.addColorStop(1, '#F2EDE5');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 飞雪
  ctx.globalAlpha = 0.6;
  const rand = mulberry32(77);
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 120; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 2 + rand() * 5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 右下角梅枝（从右下斜向上）
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#3A2A1A';
  ctx.lineCap = 'round';

  // 主枝
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(W - 40, H + 50);
  ctx.bezierCurveTo(W - 120, H - 200, W - 200, H - 400, W - 300, H - 550);
  ctx.stroke();

  // 侧枝1
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(W - 180, H - 320);
  ctx.bezierCurveTo(W - 280, H - 380, W - 360, H - 350, W - 440, H - 300);
  ctx.stroke();

  // 侧枝2
  ctx.beginPath();
  ctx.moveTo(W - 250, H - 480);
  ctx.bezierCurveTo(W - 340, H - 520, W - 400, H - 490, W - 480, H - 420);
  ctx.stroke();

  // 侧枝3（小枝）
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(W - 380, H - 360);
  ctx.bezierCurveTo(W - 440, H - 390, W - 480, H - 380, W - 520, H - 350);
  ctx.stroke();

  // 梅花（红色花朵）
  const plumPositions = [
    { x: W - 300, y: H - 550, s: 1.0 },
    { x: W - 440, y: H - 300, s: 0.9 },
    { x: W - 480, y: H - 420, s: 0.85 },
    { x: W - 520, y: H - 350, s: 0.7 },
    { x: W - 200, y: H - 100, s: 1.1 },
    { x: W - 380, y: H - 250, s: 0.75 },
    { x: W - 340, y: H - 550, s: 0.65 },
    { x: W - 100, y: H + 20, s: 0.95 },
  ];

  plumPositions.forEach(pos => {
    const { x, y, s } = pos;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    // 五瓣花
    ctx.fillStyle = '#C41E3A';
    for (let p = 0; p < 5; p++) {
      const angle = (p * Math.PI * 2) / 5 - Math.PI / 2;
      const px = Math.cos(angle) * 14;
      const py = Math.sin(angle) * 14;
      ctx.beginPath();
      ctx.ellipse(px, py, 12, 10, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    // 花心
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });

  // 飘落的花瓣
  ctx.globalAlpha = 0.7;
  for (let i = 0; i < 8; i++) {
    const px = W - 200 - rand() * 350;
    const py = H - 200 + rand() * 400;
    const s = 0.3 + rand() * 0.4;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rand() * Math.PI);
    ctx.scale(s, s);
    ctx.fillStyle = '#D6304A';
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  // 左上角印章感装饰（淡）
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = '#D32F2F';
  ctx.fillRect(60, 80, 90, 90);
  ctx.globalAlpha = 1;
}

// 统一的壁纸背景绘制入口
function drawWallpaperBackground(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  styleKey: string
) {
  switch (styleKey) {
    case 'rice_paper':
      drawRicePaper(ctx, W, H);
      break;
    case 'winter_plum':
      drawWinterPlum(ctx, W, H);
      break;
    default:
      ctx.fillStyle = '#FAF9F6';
      ctx.fillRect(0, 0, W, H);
  }
}

/**
 * 程序化壁纸的预览背景:在小尺寸 canvas 上绘制与下载图相同的纹理,
 * 保证预览所见即下载所得。使用 2x 超采样保证清晰度。
 */
function ProceduralBg({ bgKey }: { bgKey: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // 2x 超采样(预览容器约 240×420,实际渲染 480×840)
    drawWallpaperBackground(ctx, 480, 840, bgKey);
  }, [bgKey]);

  return (
    <canvas
      ref={canvasRef}
      width={480}
      height={840}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}

export function PremiumFeatures({ data, t, isOwner = false }: PremiumFeaturesProps) {
  const locale = useLocale();
  const [activeTab, setActiveTab] = useState<TabType>('report');
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const [selectedWallpaper, setSelectedWallpaper] = useState<number>(0);
  const [birthYear, setBirthYear] = useState<string>('2000');
  const [birthMonth, setBirthMonth] = useState<string>('1');
  const [birthDay, setBirthDay] = useState<string>('1');
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadStatus, setDownloadStatus] = useState<string>('');
  const [zodiacResult, setZodiacResult] = useState<{
    zodiac: string;
    key: string;
  } | null>(null);

  React.useEffect(() => {
    if (data.birthDate) {
      const parts = data.birthDate.split('-');
      if (parts.length === 3) {
        setBirthYear(parts[0]);
        setBirthMonth(parseInt(parts[1], 10).toString());
        setBirthDay(parseInt(parts[2], 10).toString());
      }
    }
  }, [data.birthDate]);

  // 手机端 5 个标签必然横向溢出：切换时把激活项滚到可视区中间，
  // 配合右缘渐隐（见 module.css）解决"第 5 个标签看不见"的问题。
  React.useEffect(() => {
    document
      .getElementById(`premium-tab-${activeTab}`)
      ?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [activeTab]);

  // Handle missing data to prevent TypeErrors
  if (!data || !data.fullName || !data.surname || !data.givenName) {
    return null;
  }

  // Capitalize name pinyins
  const pinyinList = [
    data.surname.pinyin,
    ...data.givenName.map(char => {
      const p = char.pinyin.toLowerCase();
      return p.charAt(0).toUpperCase() + p.slice(1);
    })
  ];

  const sealChars = buildSealChars(data.fullName);
  // 书法覆盖检测：名字含 14 个 GB2312 之外用字时，印章/壁纸整名降级宋体（与卷轴、下载卡策略一致）
  const useCalligraphy = supportsCalligraphy(data.fullName);

  // Helper to trigger printing of report
  const handlePrint = () => {
    setTimeout(() => window.print(), 500);
  };

  // Clientside canvas rendering to generate 1080x1920 HD calligraphy wallpaper
  const handleDownloadWallpaper = async (styleIndex: number) => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadStatus('');

    // Canvas 不会等待 CSS 字体加载，必须显式等待，否则下载图会回退到宋体
    await Promise.allSettled([
      // 书法缺失字时壁纸名字降级宋体（系统字体无需显式 load），仅书法路径需要 load
      // 字体栈拆分后要按栈顺序 load：壁纸渲染的是真名，落在 Names 分片
      document.fonts.load(useCalligraphy ? "170px 'Zhi Mang Xing UI'" : "600 170px 'Noto Serif SC'", [...data.fullName].join('')),
      document.fonts.load("600 44px 'Open Sans'"),
    ]);
    await document.fonts.ready;

    const wp = WALLPAPERS[styleIndex];
    const W = 1080, H = 1920;

    // iOS Safari 不支持 a.download,需要在新标签页打开图片让用户长按保存
    const isIOS = typeof navigator !== 'undefined' &&
      (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1));

    const finishWithError = (msg: string) => {
      setIsDownloading(false);
      setDownloadStatus(msg);
      // 5 秒后清空提示
      setTimeout(() => setDownloadStatus(''), 5000);
    };

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      finishWithError(t('premium.downloadError') || 'Download failed. Please try again.');
      return;
    }

    const drawForeground = () => {
      // 书法名字（竖排）
      ctx.fillStyle = wp.fontColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = useCalligraphy
        ? "170px 'Zhi Mang Xing UI', 'Zhi Mang Xing Names', 'STKaiti', serif"
        : "600 170px 'Noto Serif SC', 'Songti SC', 'STSong', serif";

      const chars = [...data.fullName];
      const startY = H / 2 - ((chars.length - 1) * 210) / 2 - 60;

      ctx.shadowColor = wp.isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.08)';
      ctx.shadowBlur = wp.isDark ? 16 : 3;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = wp.isDark ? 4 : 1;

      chars.forEach((char, index) => {
        const y = startY + index * 210;
        ctx.fillText(char, W / 2, y);
      });

      // 拼音
      ctx.shadowColor = wp.isDark ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.06)';
      ctx.shadowBlur = wp.isDark ? 8 : 2;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = wp.isDark ? 2 : 1;
      ctx.fillStyle = wp.isDark ? '#FAF9F6' : '#5A4A3A';
      ctx.font = "600 44px 'Open Sans', sans-serif";

      const pinyinY = startY + chars.length * 210 + 30;
      ctx.fillText(pinyinList.join(' '), W / 2, pinyinY);

      // 4. 绘制“中国”古篆朱砂印章 (镂空红线红字，居中位于拼音下方，大小为 52x92)
      ctx.save();

      const sealW = 58;
      const sealH = 100;
      const sealX = W / 2 - sealW / 2;
      const sealY = pinyinY + 70;

      ctx.strokeStyle = '#D32F2F';
      ctx.lineWidth = 4;

      if (typeof ctx.roundRect === 'function') {
        ctx.beginPath();
        ctx.roundRect(sealX + 2, sealY + 2, sealW - 4, sealH - 4, 5);
        ctx.stroke();
      } else {
        ctx.strokeRect(sealX + 2, sealY + 2, sealW - 4, sealH - 4);
      }

      ctx.translate(sealX + 9.5, sealY + 12);
      ctx.scale(0.95, 0.95);
      ctx.strokeStyle = '#D32F2F';
      ctx.lineWidth = 5.0;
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

      // 导出
      canvas.toBlob((blob) => {
        if (!blob) {
          finishWithError(t('premium.downloadError') || 'Download failed. Please try again.');
          return;
        }
        const downloadUrl = URL.createObjectURL(blob);
        const fileName = `${data.fullName}_Wallpaper.png`;

        if (isIOS) {
          // iOS Safari 不支持 a.download,在新标签页打开图片,提示用户长按保存
          const win = window.open(downloadUrl, '_blank');
          if (win) {
            setDownloadStatus(t('premium.downloadIOSHint') || 'Image opened in new tab — long press and choose "Save Image".');
            setIsDownloading(false);
            setTimeout(() => setDownloadStatus(''), 8000);
          } else {
            // 弹窗被拦截,回退到当前页跳转
            window.location.href = downloadUrl;
            setIsDownloading(false);
          }
          // 延迟释放 URL,确保图片已加载
          setTimeout(() => URL.revokeObjectURL(downloadUrl), 60000);
        } else {
          const a = document.createElement('a');
          a.href = downloadUrl;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(downloadUrl);
          setIsDownloading(false);
          setDownloadStatus(t('premium.downloadSuccess') || 'Wallpaper downloaded.');
          setTimeout(() => setDownloadStatus(''), 3000);
        }
      }, 'image/png');
    };

    if (wp.bgType === 'procedural') {
      try {
        drawWallpaperBackground(ctx, W, H, wp.bg);
        drawForeground();
      } catch {
        finishWithError(t('premium.downloadError') || 'Download failed. Please try again.');
      }
    } else {
      const bgPath = wp.bg.replace(/^url\(['"]?/, '').replace(/['"]?\)$/, '');
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          // cover 模式:等比缩放并居中裁剪,避免不同比例图片被拉伸变形
          const imgRatio = img.width / img.height;
          const canvasRatio = W / H;
          let sx = 0, sy = 0, sw = img.width, sh = img.height;
          if (imgRatio > canvasRatio) {
            // 图片更宽,左右裁剪
            sw = img.height * canvasRatio;
            sx = (img.width - sw) / 2;
          } else if (imgRatio < canvasRatio) {
            // 图片更高,上下裁剪
            sh = img.width / canvasRatio;
            sy = (img.height - sh) / 2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);

          // 深色壁纸叠加一层半透明暗角,让浅色文字更易读
          if (wp.isDark) {
            const overlay = ctx.createLinearGradient(0, 0, 0, H);
            overlay.addColorStop(0, 'rgba(0,0,0,0.25)');
            overlay.addColorStop(0.5, 'rgba(0,0,0,0.15)');
            overlay.addColorStop(1, 'rgba(0,0,0,0.35)');
            ctx.fillStyle = overlay;
            ctx.fillRect(0, 0, W, H);
          }

          drawForeground();
        } catch {
          finishWithError(t('premium.downloadError') || 'Download failed. Please try again.');
        }
      };
      img.onerror = () => {
        finishWithError(t('premium.downloadError') || 'Download failed. Please try again.');
      };
      img.src = bgPath;
    }
  };

  // Download the personal seal as a standalone SVG file
  const handleDownloadSeal = () => {
    // 独立 SVG 不会继承页面字体，嵌入 @font-face 让下载后的印章仍使用行书
    const base = window.location.origin;
    const uiFontUrl = `${base}/fonts/zhi-mang-xing.ui.woff2`;
    const namesFontUrl = `${base}/fonts/zhi-mang-xing.names.woff2`;
    // 含书法字体缺失字时整印降级宋体，避免印章内行书/楷体混排
    const sealFontStack = useCalligraphy
      ? "'Zhi Mang Xing UI', 'Zhi Mang Xing Names', 'STKaiti', serif"
      : "'Noto Serif SC', 'Songti SC', 'STSong', serif";
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
  <defs>
    <style>@font-face{font-family:'Zhi Mang Xing UI';src:url('${uiFontUrl}') format('woff2');font-weight:400;font-style:normal;}@font-face{font-family:'Zhi Mang Xing Names';src:url('${namesFontUrl}') format('woff2');font-weight:400;font-style:normal;}</style>
  </defs>
  <!-- Outer border -->
  <rect x="7.5" y="7.5" width="165" height="165" fill="#FAF9F6" stroke="#D32F2F" stroke-width="12" />
  <!-- Characters -->
  <text x="58" y="58" font-family="${sealFontStack}" font-size="64" text-anchor="middle" dominant-baseline="central" fill="#D32F2F">${sealChars[0]}</text>
  <text x="122" y="58" font-family="${sealFontStack}" font-size="64" text-anchor="middle" dominant-baseline="central" fill="#D32F2F">${sealChars[1]}</text>
  <text x="58" y="122" font-family="${sealFontStack}" font-size="64" text-anchor="middle" dominant-baseline="central" fill="#D32F2F">${sealChars[2]}</text>
  <text x="122" y="122" font-family="${sealFontStack}" font-size="64" text-anchor="middle" dominant-baseline="central" fill="#D32F2F">${sealChars[3]}</text>
</svg>`;

    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.fullName}_Seal.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const TABS: { key: TabType; label: string }[] = [
    { key: 'report', label: t('premium.tabReport') },
    { key: 'seal', label: t('premium.tabSeal') },
    { key: 'strokes', label: t('premium.tabStrokes') },
    { key: 'wallpaper', label: t('premium.tabWallpaper') },
    { key: 'zodiac', label: t('premium.tabZodiac') },
  ];

  const handlePointerDown = (e: React.PointerEvent) => {
    // 内部横向滚动容器(如一周运势)内的滑动不触发 tab 切换
    if ((e.target as HTMLElement).closest('[data-swipe-exclude]')) {
      pointerStart.current = null;
      return;
    }
    pointerStart.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!pointerStart.current) return;
    const { x, y } = pointerStart.current;
    pointerStart.current = null;
    const deltaX = e.clientX - x;
    const deltaY = e.clientY - y;
    // 位移过小或纵向主导(页面滚动)时不切换
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    const keys = TABS.map(tab => tab.key);
    const idx = keys.indexOf(activeTab);
    if (deltaX < 0 && idx < keys.length - 1) setActiveTab(keys[idx + 1]);
    else if (deltaX > 0 && idx > 0) setActiveTab(keys[idx - 1]);
  };

  return (
    <section className={`editorial-layout ${styles.shell}`} style={{ padding: '32px 0' }}>
      {/* Tab navigation — underline style
          语义化：tablist/tab + aria-selected + aria-controls，
          并支持左右方向键在标签间移动（此前读屏只能听到一串无状态的按钮） */}
      <div className={`${styles.tabBar} no-print`} role="tablist" aria-label={t('premium.tabsLabel')}>
        {TABS.map((tab, index) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              id={`premium-tab-${tab.key}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`premium-panel-${tab.key}`}
              tabIndex={isActive ? 0 : -1}
              className={isActive ? styles.tabActive : styles.tab}
              onClick={() => setActiveTab(tab.key)}
              onKeyDown={event => {
                if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
                event.preventDefault();
                const offset = event.key === 'ArrowRight' ? 1 : -1;
                const next = TABS[(index + offset + TABS.length) % TABS.length];
                setActiveTab(next.key);
                document.getElementById(`premium-tab-${next.key}`)?.focus();
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div
        className={styles.tabContent}
        role="tabpanel"
        id={`premium-panel-${activeTab}`}
        aria-labelledby={`premium-tab-${activeTab}`}
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >

        {/* =========================================
            TAB 1: PERSONAL SEAL
            ========================================= */}
        {activeTab === 'seal' && (
          <div style={{ position: 'relative' }}>
            <span className="ghost-character" aria-hidden="true" style={{ top: '-40px', right: '-20px' }}>印</span>
            <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>{t('premium.sealEyebrow')}</span>
            <h3 className={styles.sectionTitle} style={{ margin: '16px 0 8px 0' }}>{t('premium.sealTitle')}</h3>

            {/* Three Views */}
            <div className={styles.sealViews}>
              {/* View 1: The Stamped Impression (Front) */}
              <div className={styles.sealViewCol}>
                <div id="personal-seal" className={styles.sealStamp}>
                  {sealChars.map((ch, i) => (
                    <div key={i} className={styles.sealStampCell}>
                      <svg viewBox="0 0 32 32" width="48" height="48">
                        <text
                          x="16"
                          y="16"
                          fontSize="30"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="currentColor"
                          style={{ fontFamily: useCalligraphy ? 'var(--font-calligraphy)' : 'var(--font-serif-cn)' }}
                        >
                          {ch}
                        </text>
                      </svg>
                    </div>
                  ))}
                </div>
                <span className={styles.sealViewLabel}>{t('premium.sealStamped')}</span>
              </div>

              {/* View 2: Upright Jade seal */}
              <div className={styles.sealViewCol}>
                <div className={styles.sealViewBox}>
                  <img
                    src="/images/jade_seal_upright.webp"
                    alt="Upright Jade Seal"
                    className={styles.sealViewImg}
                    loading="lazy"
                    decoding="async"
                    width={160}
                    height={160}
                  />
                </div>
                <span className={styles.sealViewLabel}>{t('premium.sealUpright')}</span>
              </div>

              {/* View 3: Seal on its side */}
              <div className={styles.sealViewCol}>
                <div className={styles.sealViewBox}>
                  <img
                    src="/images/jade_seal_side.webp"
                    alt="Jade Seal Bottom"
                    className={styles.sealViewImg}
                    loading="lazy"
                    decoding="async"
                    width={160}
                    height={160}
                  />
                </div>
                <span className={styles.sealViewLabel}>{t('premium.sealBottom')}</span>
              </div>
            </div>

            <div className={styles.sealNoticeCallout}>
              <h4 className={styles.sealNoticeTitle}>{t('premium.sealDesc1Title')}</h4>
              <SplitParagraphs text={t('premium.sealDesc1')} className={styles.bodyText} />
            </div>

            <div className={styles.sealDescGroup}>
              <SplitParagraphs text={t('premium.sealDesc2')} className={styles.bodyText} />
              <img
                src="/images/hall_of_supreme_harmony.webp"
                alt="Hall of Supreme Harmony, Forbidden City"
                className={styles.sealDescImg}
                loading="lazy"
                decoding="async"
                width={1254}
                height={1254}
              />
              <p className={styles.bodyText}>{t('premium.sealDesc4')}</p>
              <SplitParagraphs text={t('premium.sealDesc3')} className={styles.bodyText} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
              {isOwner ? (
                <Button onClick={handleDownloadSeal} variant="primary" size="sm">
                  {t('premium.downloadSeal')}
                </Button>
              ) : (
                <Link href={locale === 'en' ? '/generate' : `/${locale}/generate`} style={{ textDecoration: 'none' }}>
                  <Button variant="primary" size="sm" style={{ borderRadius: '0' }}>
                    ✨ Get Your Custom Seal Stamp · 制作专属印章
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* =========================================
            TAB 2: WALLPAPERS
            ========================================= */}
        {activeTab === 'wallpaper' && (
          <div className={styles.wpCol} style={{ position: 'relative' }}>
            <span className="ghost-character" aria-hidden="true" style={{ top: '-40px', right: '-20px' }}>壁</span>
            <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>Calligraphy Wallpaper · 书法壁纸</span>
            <h3 className={styles.sectionTitle} style={{ margin: '16px 0 0 0' }}>{t('premium.wallpaperTitle')}</h3>

            {/* Phone simulator preview */}
            <div
              className={styles.phoneMockup}
              style={{
                // image 类型用真实图片,procedural 类型用 canvas 渲染(见下方 ProceduralBg)
                backgroundImage: WALLPAPERS[selectedWallpaper].bgType === 'image'
                  ? `url(${WALLPAPERS[selectedWallpaper].bg})`
                  : undefined,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 12px 36px rgba(0,0,0,0.15)',
              }}
            >
              {/* procedural 壁纸的真实纹理(canvas 绘制,与下载图同源) */}
              {WALLPAPERS[selectedWallpaper].bgType === 'procedural' && (
                <ProceduralBg bgKey={WALLPAPERS[selectedWallpaper].bg} />
              )}

              {/* 深色壁纸叠加半透明暗角,与下载图的处理保持一致,提升浅色文字可读性 */}
              {WALLPAPERS[selectedWallpaper].isDark && (
                <div aria-hidden="true" style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 1,
                  pointerEvents: 'none',
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.35) 100%)',
                }} />
              )}

              {/* Clock simulation */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: WALLPAPERS[selectedWallpaper].fontColor,
                opacity: 0.8,
                fontFamily: 'var(--font-sans)',
                zIndex: 2,
                textShadow: WALLPAPERS[selectedWallpaper].isDark
                  ? '0 1px 3px rgba(0,0,0,0.8)'
                  : '0 1px 2px rgba(0,0,0,0.1)'
              }}>
                <span style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', fontWeight: 'var(--weight-strong)', fontVariantNumeric: 'tabular-nums' }}>12:30</span>
                <span style={{ fontSize: 'var(--text-label)', lineHeight: 'var(--leading-label)' }}>{t('premium.wallpaperDate')}</span>
              </div>

              {/* Calligraphy Name in Wallpaper */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: WALLPAPERS[selectedWallpaper].fontColor,
                fontFamily: useCalligraphy ? 'var(--font-calligraphy)' : 'var(--font-serif-cn)',
                fontSize: 'var(--text-name-home)',
                fontWeight: 'var(--weight-regular)',
                lineHeight: 'var(--leading-name)',
                letterSpacing: 'var(--tracking-name)',
                writingMode: 'vertical-rl',
                textOrientation: 'upright',
                textShadow: WALLPAPERS[selectedWallpaper].isDark
                  ? '0 2px 8px rgba(0,0,0,0.6), 0 1px 2px rgba(0,0,0,0.4)'
                  : '0 1px 2px rgba(0,0,0,0.1)',
                margin: 'auto 0',
                zIndex: 2,
                position: 'relative'
              }}>
                {data.fullName}

                <span style={{
                  fontSize: 'var(--text-pinyin)',
                  lineHeight: 'var(--leading-pinyin)',
                  letterSpacing: 'var(--tracking-pinyin)',
                  fontFamily: 'var(--font-sans)',
                  opacity: 0.8,
                  marginTop: '8px',
                  textShadow: WALLPAPERS[selectedWallpaper].isDark
                    ? '0 1px 3px rgba(0,0,0,0.8)'
                    : '0 1px 2px rgba(0,0,0,0.1)'
                }}>
                  {pinyinList.join(' ')}
                </span>

                {/* "中国" 古篆朱砂印章 */}
                <div style={{
                  marginTop: '16px',
                  width: '18px',
                  height: '32px',
                  border: '1.5px solid #D32F2F',
                  borderRadius: '3px',
                  backgroundColor: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(211,47,47,0.08)',
                  boxSizing: 'border-box'
                }}>
                  <svg viewBox="0 0 40 80" width="12" height="24">
                    {/* 中 */}
                    <path d="M20 6v28" stroke="#D32F2F" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M12 13c0-4 4-5 8-5s8 1 8 5v12c0 4-4 5-8 5s-8-1-8-5V13z" stroke="#D32F2F" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

                    {/* 國 */}
                    <path d="M9 44c0-3 3-4 11-4s11 1 11 4v26c0 3-3 4-11 4S9 73 9 70V44z" stroke="#D32F2F" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M14 49h12" stroke="#D32F2F" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M14 57h12" stroke="#D32F2F" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M20 46v22" stroke="#D32F2F" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M14 65h12" stroke="#D32F2F" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
              </div>

              {/* Decorative Icon only */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                color: WALLPAPERS[selectedWallpaper].fontColor,
                opacity: 0.5,
                fontSize: 'var(--text-h3)',
                lineHeight: 'var(--leading-h3)',
                zIndex: 2,
                textShadow: WALLPAPERS[selectedWallpaper].isDark
                  ? '0 1px 3px rgba(0,0,0,0.8)'
                  : '0 1px 2px rgba(0,0,0,0.1)'
              }}>
                <span>{WALLPAPERS[selectedWallpaper].decoration}</span>
              </div>
            </div>

            {/* Background options */}
            <div className={styles.wpSwatches}>
              {WALLPAPERS.map((wp, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedWallpaper(i)}
                  className={selectedWallpaper === i ? styles.wpSwatchActive : styles.wpSwatch}
                  style={{ background: wp.previewGradient, color: wp.fontColor }}
                >
                  {wp.name}
                </button>
              ))}
            </div>

            {/* Download wallpaper button */}
            {isOwner ? (
              <>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleDownloadWallpaper(selectedWallpaper)}
                  isLoading={isDownloading}
                  aria-busy={isDownloading}
                >
                  {isDownloading
                    ? (t('premium.downloading') || 'Generating...')
                    : t('premium.downloadWallpaper')}
                </Button>
                {downloadStatus && (
                  <span
                    role="status"
                    aria-live="polite"
                    style={{
                      fontSize: 'var(--text-body)',
                      color: downloadStatus.includes('fail') || downloadStatus.includes('错误')
                        ? 'var(--primary-color)'
                        : 'var(--text-secondary)',
                      textAlign: 'center',
                      maxWidth: '100%',
                      lineHeight: 'var(--leading-body)',
                    }}
                  >
                    {downloadStatus}
                  </span>
                )}
              </>
            ) : (
              <Link href={locale === 'en' ? '/generate' : `/${locale}/generate`} style={{ textDecoration: 'none' }}>
                <Button variant="primary" size="sm" style={{ borderRadius: '0' }}>
                  ✨ Design Your Calligraphy Wallpaper · 制作专属壁纸
                </Button>
              </Link>
            )}
          </div>
        )}

        {/* =========================================
            TAB 3: WRITING GUIDE
            ========================================= */}
        {activeTab === 'strokes' && (
          <div style={{ position: 'relative' }}>
            <span className="ghost-character" aria-hidden="true" style={{ top: '-40px', right: '-20px' }}>笔</span>
            <span className="editorial-meta-tag" style={{ border: 'none', padding: 0, letterSpacing: 'var(--tracking-eyebrow)' }}>Stroke Guide · 笔顺指引</span>
            <h3 className={styles.sectionTitle} style={{ margin: '16px 0 8px 0' }}>{t('premium.strokeTitle')}</h3>
            <p className={styles.bodyText} style={{ marginBottom: '24px' }}>
              {t('premium.strokeDesc')}
            </p>

            <div className={styles.strokeGrid}>
              {[...data.fullName].map((char, index) => (
                <div key={index} className={styles.strokeCell}>
                  <div style={{ marginBottom: '16px' }}>
                    <HanziWriterComponent character={char} />
                  </div>
                  <div className={styles.strokeCellFooter}>
                    <div className={styles.strokeCellLabel}>
                      {t('premium.strokeCharPrefix')} {index + 1}
                    </div>
                    <div className={styles.strokeCellChar}>
                      &ldquo;{char}&rdquo;
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================
            TAB 4: WU XING REPORT (print/PDF-safe — keep hardcoded light colors)
            ========================================= */}
        {activeTab === 'report' && (() => {
          // 1. Calculate Dynamic Yin-Yang based on Name properties (Strokes / Tones)
          const charCodes = [...data.fullName].map(c => c.charCodeAt(0));
          const strokeSum = charCodes.reduce((acc, code) => acc + (code % 12 + 3), 0);

          let yangPercentage = 40 + (strokeSum % 5) * 10;
          if (yangPercentage > 70) yangPercentage = 70;
          if (yangPercentage < 30) yangPercentage = 30;
          const yinPercentage = 100 - yangPercentage;

          // Determine I Ching Hexagram based on Yin-Yang distribution
          let hexagramKey = 'qian';
          if (yangPercentage === 50) {
            hexagramKey = 'tai';
          } else if (yangPercentage < 50) {
            hexagramKey = 'kun';
          } else if (yangPercentage > 60) {
            hexagramKey = 'li';
          }
          const hexagramName = t(`premium.hexagrams.${hexagramKey}.name`);
          const hexagramText = t(`premium.hexagrams.${hexagramKey}.desc`);

          // 2. Identify Wu Xing Interactions (Generating/Overcoming cycle)
          const elements = data.givenName.map(c => c.element);
          let interactionAnalysis = "";

          if (elements.length === 2) {
            const [e1, e2] = elements;
            const transE1 = t(`elements.${e1}`) || e1;
            const transE2 = t(`elements.${e2}`) || e2;

            // Generating Cycle (相生)
            const isGenerating =
              (e1 === 'wood' && e2 === 'fire') || (e2 === 'wood' && e1 === 'fire') ||
              (e1 === 'fire' && e2 === 'earth') || (e2 === 'fire' && e1 === 'earth') ||
              (e1 === 'earth' && e2 === 'metal') || (e2 === 'earth' && e1 === 'metal') ||
              (e1 === 'metal' && e2 === 'water') || (e2 === 'metal' && e1 === 'water') ||
              (e1 === 'water' && e2 === 'wood') || (e2 === 'water' && e1 === 'wood');

            // Overcoming Cycle (相克)
            const isOvercoming =
              (e1 === 'wood' && e2 === 'earth') || (e2 === 'wood' && e1 === 'earth') ||
              (e1 === 'earth' && e2 === 'water') || (e2 === 'earth' && e1 === 'water') ||
              (e1 === 'water' && e2 === 'fire') || (e2 === 'water' && e1 === 'fire') ||
              (e1 === 'fire' && e2 === 'metal') || (e2 === 'fire' && e1 === 'metal') ||
              (e1 === 'metal' && e2 === 'wood') || (e2 === 'metal' && e1 === 'wood');

            if (isGenerating) {
              interactionAnalysis = t('premium.wuxingGenerating', { e1: transE1, e2: transE2 });
            } else if (isOvercoming) {
              interactionAnalysis = t('premium.wuxingControlling', { e1: transE1, e2: transE2 });
            } else {
              interactionAnalysis = t('premium.wuxingSame', { e: transE1 });
            }
          } else {
            const transE = t(`elements.${elements[0] || 'wood'}`) || (elements[0] || 'wood');
            interactionAnalysis = t('premium.wuxingSingle', { e: transE });
          }

          return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <div id="wuxing-report" className={styles.reportCard}>
                {/* Header */}
                <div className={styles.reportHead}>
                  <h3 className={styles.reportHeadTitle}>
                    {t('premium.reportTitle')}
                  </h3>
                  <span className={styles.reportHeadName}>{t('premium.reportNameLabel')}: {data.fullName}</span>
                </div>

                {/* Yin Yang Ratio */}
                <div className={styles.reportBlock}>
                  <h6 className={styles.reportBlockTitle}>{t('premium.yinYangBalanceTitle')}</h6>
                  <div className={styles.yinYangBar}>
                    <div className={styles.yinYangBarSeg} style={{ width: `${yinPercentage}%`, background: 'var(--text-strong)', color: 'var(--surface-color)' }}>
                      {t('premium.yinLabel')} ({yinPercentage}%)
                    </div>
                    <div className={styles.yinYangBarSeg} style={{ width: `${yangPercentage}%`, background: 'var(--surface-elevated)', color: 'var(--text-strong)' }}>
                      {t('premium.yangLabel')} ({yangPercentage}%)
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: 'var(--text-body)', color: 'var(--text-primary)', lineHeight: 'var(--leading-body)' }}>
                    {yangPercentage === 50 ? (
                      t('premium.yinYangEquilibrium')
                    ) : yangPercentage > 50 ? (
                      t('premium.yangDominant')
                    ) : (
                      t('premium.yinDominant')
                    )}
                  </p>
                </div>

                {/* I Ching Annotation */}
                <div className={styles.ichingCallout}>
                  {/* Bagua & Taiji & Trigrams Vector diagram */}
                  <div className={styles.ichingDiagram}>
                    <svg viewBox="0 0 120 120" width="168" height="168">
                      {/* Outer Bagua Octagon container */}
                      <polygon points="60,5 99,21 115,60 99,99 60,115 21,99 5,60 21,21" fill="none" stroke="#D32F2F" strokeWidth="1" opacity="0.4" />

                      {/* Inner Taiji Circle */}
                      <circle cx="60" cy="60" r="30" fill="none" stroke="#111" strokeWidth="1" />
                      {/* Dark half of Taiji */}
                      <path d="M60,30 A15,15 0 0,0 60,60 A15,15 0 0,1 60,90 A30,30 0 0,1 60,30 Z" fill="#111" />
                      {/* Small dots */}
                      <circle cx="60" cy="45" r="4" fill="#FFF" />
                      <circle cx="60" cy="75" r="4" fill="#111" />

                      {/* Trigram Lines (卦符六爻) based on name's Hexagram */}
                      <g stroke="#D32F2F" strokeWidth="2.5" strokeLinecap="round">
                        {hexagramKey === 'qian' && (
                          <g>
                            <line x1="20" y1="110" x2="100" y2="110" />
                            <line x1="20" y1="102" x2="100" y2="102" />
                            <line x1="20" y1="94" x2="100" y2="94" />
                          </g>
                        )}
                        {hexagramKey === 'kun' && (
                          <g opacity="0.8">
                            {/* Open Yin lines (gap in the middle) */}
                            <line x1="20" y1="110" x2="55" y2="110" /> <line x1="65" y1="110" x2="100" y2="110" />
                            <line x1="20" y1="102" x2="55" y2="102" /> <line x1="65" y1="102" x2="100" y2="102" />
                            <line x1="20" y1="94" x2="55" y2="94" /> <line x1="65" y1="94" x2="100" y2="94" />
                          </g>
                        )}
                        {hexagramKey === 'tai' && (
                          <g>
                            {/* Lower 3 Yang solid, Upper 3 Yin open */}
                            <line x1="20" y1="110" x2="100" y2="110" />
                            <line x1="20" y1="102" x2="100" y2="102" />
                            <line x1="20" y1="94" x2="100" y2="94" />
                          </g>
                        )}
                        {hexagramKey === 'li' && (
                          <g>
                            <line x1="20" y1="110" x2="100" y2="110" />
                            <line x1="20" y1="102" x2="55" y2="102" /> <line x1="65" y1="102" x2="100" y2="102" />
                            <line x1="20" y1="94" x2="100" y2="94" />
                          </g>
                        )}
                      </g>
                    </svg>
                    <span className={styles.ichingDiagramLabel}>{t('premium.trigramLabel')}</span>
                  </div>

                  <div className={styles.ichingBody}>
                    <h6 className={styles.ichingHeading}>
                      {t('premium.ichingReading')} {hexagramName}
                    </h6>
                    <p className={styles.ichingQuote}>
                      &ldquo;{hexagramText}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Wu Xing breakdown */}
                <div className={styles.reportBlock}>
                  <h6 className={styles.reportBlockTitle}>{t('premium.wuxingProfileTitle')}</h6>

                  <div className={styles.elementChips}>
                    {data.givenName.map((char, index) => (
                      <div key={index} className={styles.elementChip}>
                        <div className={styles.elementChipLabel}>{t('premium.charPrefix')} {index + 1}</div>
                        <div className={styles.elementChipChar}>{char.character}</div>
                        <span className={styles.elementChipBadge}>
                          {t(`elements.${char.element}`) || char.element}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* The interactive SVG Pentagram demonstrating generating (outer circle) and overcoming (inner star) relations */}
                  <div className={styles.pentagramWrap}>
                    <svg viewBox="-25 -5 250 210" width="100%" style={{ maxWidth: '260px', height: 'auto', display: 'block', margin: '0 auto' }}>
                      <defs>
                        {/* Shimmer animations and markers */}
                        <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                          <path d="M 0 2 L 10 5 L 0 8 z" fill="#D32F2F" />
                        </marker>
                      </defs>

                      {/* Pentagram Nodes coords: Wood(100,20), Fire(176,75), Earth(147,165), Metal(53,165), Water(24,75) */}
                      {/* Inner Overcoming Star lines (相克) — 虚线,冷灰色,加粗以清晰可见 */}
                      <g stroke="#7A8B9C" strokeWidth="1.6" strokeDasharray="5 3" fill="none" strokeLinecap="round">
                        <line x1="100" y1="30" x2="147" y2="155" /> {/* Wood -> Earth */}
                        <line x1="147" y1="155" x2="24" y2="75" />  {/* Earth -> Water */}
                        <line x1="24" y1="75" x2="176" y2="75" />   {/* Water -> Fire */}
                        <line x1="176" y1="75" x2="53" y2="155" />   {/* Fire -> Metal */}
                        <line x1="53" y1="155" x2="100" y2="30" />  {/* Metal -> Wood */}
                      </g>

                      {/* Outer Generating Circle (相生) — 实线,与相克虚线形成区分 */}
                      <circle cx="100" cy="100" r="72" stroke="#7A8B9C" strokeWidth="1.6" fill="none" />

                      {/* Active Connection highlight overlay if name elements match */}
                      {elements.length === 2 && (() => {
                        const coords: Record<string, { x: number, y: number }> = {
                          wood: { x: 100, y: 30 },
                          fire: { x: 176, y: 75 },
                          earth: { x: 147, y: 155 },
                          metal: { x: 53, y: 155 },
                          water: { x: 24, y: 75 }
                        };
                        const p1 = coords[elements[0]];
                        const p2 = coords[elements[1]];
                        if (p1 && p2) {
                          return (
                            <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#D32F2F" strokeWidth="2.5" markerEnd="url(#arrow)" />
                          );
                        }
                        return null;
                      })()}

                      {/* Five Element Nodes — 加大半径与描边,中文加粗放大 */}
                      {/* Wood */}
                      <circle cx="100" cy="30" r="15" fill={elements.includes('wood') ? 'var(--wuxing-wood)' : '#FFF'} stroke={elements.includes('wood') ? '#FFF' : '#5A6878'} strokeWidth="2" />
                      <text x="100" y="35" fontSize="14" fontWeight="600" textAnchor="middle" fill={elements.includes('wood') ? '#FFF' : '#1A1A1A'}>木</text>
                      <text x="100" y="10" fontSize="13" fontWeight="600" textAnchor="middle" fill="var(--text-secondary)">{t('elements.wood')}</text>

                      {/* Fire */}
                      <circle cx="176" cy="75" r="15" fill={elements.includes('fire') ? 'var(--wuxing-fire)' : '#FFF'} stroke={elements.includes('fire') ? '#FFF' : '#5A6878'} strokeWidth="2" />
                      <text x="176" y="80" fontSize="14" fontWeight="600" textAnchor="middle" fill={elements.includes('fire') ? '#FFF' : '#1A1A1A'}>火</text>
                      <text x="200" y="79" fontSize="13" fontWeight="600" textAnchor="middle" fill="var(--text-secondary)">{t('elements.fire')}</text>

                      {/* Earth */}
                      <circle cx="147" cy="155" r="15" fill={elements.includes('earth') ? 'var(--wuxing-earth)' : '#FFF'} stroke={elements.includes('earth') ? '#FFF' : '#5A6878'} strokeWidth="2" />
                      <text x="147" y="160" fontSize="14" fontWeight="600" textAnchor="middle" fill={elements.includes('earth') ? '#FFF' : '#1A1A1A'}>土</text>
                      <text x="167" y="178" fontSize="13" fontWeight="600" textAnchor="middle" fill="var(--text-secondary)">{t('elements.earth')}</text>

                      {/* Metal */}
                      <circle cx="53" cy="155" r="15" fill={elements.includes('metal') ? 'var(--wuxing-metal)' : '#FFF'} stroke={elements.includes('metal') ? '#FFF' : '#5A6878'} strokeWidth="2" />
                      <text x="53" y="160" fontSize="14" fontWeight="600" textAnchor="middle" fill={elements.includes('metal') ? '#FFF' : '#1A1A1A'}>金</text>
                      <text x="33" y="178" fontSize="13" fontWeight="600" textAnchor="middle" fill="var(--text-secondary)">{t('elements.metal')}</text>

                      {/* Water */}
                      <circle cx="24" cy="75" r="15" fill={elements.includes('water') ? 'var(--wuxing-water)' : '#FFF'} stroke={elements.includes('water') ? '#FFF' : '#5A6878'} strokeWidth="2" />
                      <text x="24" y="80" fontSize="14" fontWeight="600" textAnchor="middle" fill={elements.includes('water') ? '#FFF' : '#1A1A1A'}>水</text>
                      <text x="0" y="79" fontSize="13" fontWeight="600" textAnchor="middle" fill="var(--text-secondary)">{t('elements.water')}</text>
                    </svg>
                    <span className={styles.pentagramCaption}>{t('premium.wuxingChartCaption')}</span>
                  </div>

                  <p className={styles.energyFlow}>
                    <strong>{t('premium.energyFlowLabel')}</strong> {interactionAnalysis}
                  </p>
                </div>

                {/* Weekly Horoscope Forecast */}
                <div style={{ borderTop: '1px dashed #E0E0E0', paddingTop: '16px', marginBottom: '16px' }}>
                  <h6 className={styles.reportBlockTitle}>{t('premium.weeklyFortuneTitle')}</h6>

                  <div className={styles.weeklyGrid} data-swipe-exclude>
                    {[
                      t('premium.mon'),
                      t('premium.tue'),
                      t('premium.wed'),
                      t('premium.thu'),
                      t('premium.fri'),
                      t('premium.sat'),
                      t('premium.sun')
                    ].map((day, i) => {
                      // Generate a stable score (out of 5 stars) based on day index and element codes
                      const seed = (strokeSum + i) % 3;
                      const stars = seed === 0 ? "★★★★★" : seed === 1 ? "★★★★☆" : "★★★☆☆";
                      const statusColor = seed === 0 ? '#4CAF50' : seed === 1 ? '#FF9800' : '#2196F3';

                      return (
                        <div key={i} className={styles.weeklyCell}>
                          <div className={styles.weeklyDay}>{day}</div>
                          <div className={styles.weeklyStatus} style={{ color: statusColor }}>
                            {seed === 0 ? t('premium.weeklyStatusPeak') : seed === 1 ? t('premium.weeklyStatusSmooth') : t('premium.weeklyStatusStable')}
                          </div>
                          <div className={styles.weeklyStars}>{stars}</div>
                        </div>
                      );
                    })}
                  </div>

                  <p className={styles.weeklyGuidance}>
                    <strong>{t('premium.weeklyGuidanceLabel')}</strong> {t('premium.weeklyGuidanceDesc')}
                  </p>
                </div>

                {/* Cultural Advice */}
                <div style={{ borderTop: '1px dashed #E0E0E0', paddingTop: '16px' }}>
                  <h6 className={styles.sectionTitle} style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-h3)', lineHeight: 'var(--leading-h3)', fontWeight: 'var(--weight-strong)', margin: '0 0 8px 0', color: 'var(--text-strong)' }}>{t('premium.harmonizerAdviceTitle')}</h6>
                  <p style={{ margin: 0, fontSize: 'var(--text-body)', color: 'var(--text-primary)', lineHeight: 'var(--leading-body)' }}>
                    {t('premium.harmonizerAdviceDesc', { elements: data.givenName.map(c => t(`elements.${c.element}`) || c.element).join(' & ') })}
                  </p>
                </div>

                {/* Cultural Foundations Glossary (阴阳五行与易经八卦的国学文化科普) */}
                <div style={{ borderTop: '2px solid rgba(211,47,47,0.15)', marginTop: '24px', paddingTop: '20px' }}>
                  <h6 className={styles.sectionTitle} style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-h2)', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {t('premium.culturalFoundationsTitle')}
                  </h6>
                  <div className={styles.glossary}>
                    <div className={styles.glossaryItem}>
                      <strong className={styles.glossaryTitle}>{t('premium.whatIsYinyangTitle')}</strong>
                      <SplitParagraphs text={t('premium.whatIsYinyangDesc')} />
                    </div>

                    <div className={styles.glossaryItem}>
                      <strong className={styles.glossaryTitle}>{t('premium.whatIsWuxingTitle')}</strong>
                      <SplitParagraphs text={t('premium.whatIsWuxingDesc')} />
                    </div>

                    <div className={styles.glossaryItem}>
                      <strong className={styles.glossaryTitle}>{t('premium.originIchingTitle')}</strong>
                      <SplitParagraphs text={t('premium.originIchingDesc')} />
                    </div>
                  </div>
                </div>
                {/* PDF 下载报告按钮 */}
                <div className={`${styles.reportActions} no-print`}>
                  <Button onClick={handlePrint} variant="primary" size="md" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    {t('premium.downloadReportPdf')}
                  </Button>
                </div>
              </div>

            </div>
          );
        })()}

        {/* =========================================
            TAB 5: ZODIAC CALCULATOR (keep light for consistency with report)
            ========================================= */}
        {activeTab === 'zodiac' && (() => {
          const calculateZodiac = () => {
            const yearNum = parseInt(birthYear, 10);
            const monthNum = parseInt(birthMonth, 10);
            const dayNum = parseInt(birthDay, 10);
            if (isNaN(yearNum) || yearNum < 1900) return;
            if (isNaN(monthNum) || isNaN(dayNum)) return;

            // 用完整日期算农历年：生肖在春节切换，不是 1 月 1 日
            const lunarYear = getLunarYear(
              new Date(Date.UTC(yearNum, monthNum - 1, dayNum))
            );
            const index = (lunarYear - 1900) % 12;
            const idx = index >= 0 ? index : index + 12;
            const key = ZODIAC_KEYS[idx];
            const chineseNames = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];
            setZodiacResult({
              zodiac: chineseNames[idx],
              key: key
            });
          };

          return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <div className={styles.zodiacCard}>
                <h3 className={styles.zodiacTitle}>
                  {t('premium.zodiacTitle')}
                </h3>
                <p className={styles.zodiacDesc}>
                  {t('premium.zodiacDesc')}
                </p>

                {/* Date Input selectors */}
                <div className={styles.zodiacDateRow}>
                  <div className={styles.zodiacDateField}>
                    <label htmlFor="zodiac-year" className={styles.zodiacDateLabel}>{t('premium.yearLabel')}</label>
                    <select
                      id="zodiac-year"
                      value={birthYear}
                      onChange={e => setBirthYear(e.target.value)}
                      className={styles.zodiacSelect}
                    >
                      {Array.from({ length: 130 }, (_, i) => 2026 - i).map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.zodiacDateField}>
                    <label htmlFor="zodiac-month" className={styles.zodiacDateLabel}>{t('premium.monthLabel')}</label>
                    <select
                      id="zodiac-month"
                      value={birthMonth}
                      onChange={e => setBirthMonth(e.target.value)}
                      className={styles.zodiacSelect}
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.zodiacDateField}>
                    <label htmlFor="zodiac-day" className={styles.zodiacDateLabel}>{t('premium.dayLabel')}</label>
                    <select
                      id="zodiac-day"
                      value={birthDay}
                      onChange={e => setBirthDay(e.target.value)}
                      className={styles.zodiacSelect}
                    >
                      {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.zodiacCalcRow}>
                  <Button onClick={calculateZodiac} variant="primary" size="md">
                    {t('premium.calculateZodiac')}
                  </Button>
                </div>

                {zodiacResult && (
                  <div className={styles.zodiacResult}>
                    <div className={styles.zodiacResultHead}>
                      {/* Big circle showing zodiac glyph */}
                      <div className={styles.zodiacGlyph}>
                        {zodiacResult.zodiac}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span className={styles.zodiacResultName}>
                          {t('premium.zodiacResultHeader')} {t(`premium.zodiacs.${zodiacResult.key}.name`)}
                        </span>
                        <span className={styles.zodiacResultElement}>
                          {t('premium.zodiacElementHeader')} <strong>{t(`premium.zodiacs.${zodiacResult.key}.element`)}</strong>
                        </span>
                      </div>
                    </div>

                    <div className={styles.zodiacProfile}>
                      <div style={{ marginBottom: '8px' }}>
                        <strong>{t('premium.zodiacProfileHeader')}</strong> {t(`premium.zodiacs.${zodiacResult.key}.desc`)}
                      </div>
                      <div>
                        <strong>{t('premium.zodiacCompatibilityHeader')}</strong> {t(`premium.zodiacs.${zodiacResult.key}.compatibility`)}
                      </div>
                    </div>

                    {/* Zodiac relationship with Name */}
                    <div className={styles.zodiacCompatNote}>
                      <strong>{t('premium.zodiacCompatIndexHeader')}</strong> {t('premium.zodiacCompatIndexDesc', { name: data.fullName, zodiac: t(`premium.zodiacs.${zodiacResult.key}.name`) })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}

      </div>
    </section>
  );
}
