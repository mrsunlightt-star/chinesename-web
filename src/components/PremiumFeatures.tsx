import React, { useState } from 'react';
import { GeneratedName } from '../lib/name-generator';
import { Button } from './ui/Button';
import { HanziWriterComponent } from './HanziWriterComponent';

interface PremiumFeaturesProps {
  data: GeneratedName;
  t: (key: string, values?: any) => string;
}

type TabType = 'seal' | 'wallpaper' | 'strokes' | 'report' | 'zodiac';

export function PremiumFeatures({ data, t }: PremiumFeaturesProps) {
  const [activeTab, setActiveTab] = useState<TabType>('seal');
  const [selectedWallpaper, setSelectedWallpaper] = useState<number>(0);
  const [isPrinting, setIsPrinting] = useState<boolean>(false);
  const [birthYear, setBirthYear] = useState<string>('2000');
  const [birthMonth, setBirthMonth] = useState<string>('1');
  const [birthDay, setBirthDay] = useState<string>('1');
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

  // Helper to trigger printing of report
  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 500);
  };
  
  // Clientside canvas rendering to generate 1080x1920 HD calligraphy wallpaper
  const handleDownloadWallpaper = (styleIndex: number) => {
    const wp = wallpapers[styleIndex];
    // Strip bg url('...') structure to get raw path
    const bgPath = wp.bg.replace(/^url\(['"]?/, '').replace(/['"]?\)$/, '');
    
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous'; // Prevent canvas tainted security errors
    img.src = bgPath;
    
    img.onload = () => {
      // 1. Draw Background Image
      ctx.drawImage(img, 0, 0, 1080, 1920);

      // 2. Draw Calligraphy Name (Vertical)
      ctx.fillStyle = wp.fontColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Load 'Zhi Mang Xing' font, fall back to serif if it is still loading
      ctx.font = "160px 'Zhi Mang Xing', serif";
      
      const chars = [...data.fullName];
      const startY = 960 - ((chars.length - 1) * 190) / 2 - 100; // Centered but shifted up slightly

      // Apply photorealistic drop shadow
      ctx.shadowColor = wp.isDark ? 'rgba(0,0,0,0.65)' : 'rgba(255,255,255,0.95)';
      ctx.shadowBlur = wp.isDark ? 20 : 8;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = wp.isDark ? 6 : 3;

      chars.forEach((char, index) => {
        const y = startY + index * 190;
        ctx.fillText(char, 540, y);
      });

      // 3. Draw Pinyin text
      ctx.shadowColor = wp.isDark ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.95)';
      ctx.shadowBlur = wp.isDark ? 10 : 5;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = wp.isDark ? 3 : 2;
      ctx.fillStyle = wp.isDark ? '#FAF9F6' : '#333333';
      ctx.font = "bold 42px sans-serif";
      
      const pinyinY = startY + chars.length * 190;
      ctx.fillText(pinyinList.join(' '), 540, pinyinY);

      // 4. Draw Traditional Square 朱砂印章 (Zhongguo Stamp)
      ctx.shadowBlur = 24;
      ctx.shadowColor = 'rgba(0,0,0,0.25)';
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = '#D32F2F';

      const sealX = 670;
      const sealY = startY + (chars.length - 1) * 190 - 60; // Dynamic placement next to name bottom

      // Draw rounded rectangle for seal base
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(sealX, sealY, 68, 120, 8);
      } else {
        ctx.rect(sealX, sealY, 68, 120);
      }
      ctx.fill();

      // Draw vector seal script inside seal base (Zhongguo curve path)
      const sealSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 80" width="68" height="120">
        <path d="M20 6v28" stroke="white" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <path d="M12 13c0-4 4-5 8-5s8 1 8 5v12c0 4-4 5-8 5s-8-1-8-5V13z" stroke="white" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <path d="M9 44c0-3 3-4 11-4s11 1 11 4v26c0 3-3 4-11 4S9 73 9 70V44z" stroke="white" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <path d="M14 49h12" stroke="white" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <path d="M14 57h12" stroke="white" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <path d="M20 46v22" stroke="white" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <path d="M14 65h12" stroke="white" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      </svg>`;

      const sealBlob = new Blob([sealSvg], { type: 'image/svg+xml;charset=utf-8' });
      const sealUrl = URL.createObjectURL(sealBlob);
      const sealImg = new Image();
      sealImg.src = sealUrl;
      
      sealImg.onload = () => {
        // Reset drop shadow for the white inner paths of seal
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        ctx.drawImage(sealImg, sealX, sealY, 68, 120);
        
        // 5. Export to PNG blob and trigger automatic browser file download
        canvas.toBlob((blob) => {
          if (!blob) return;
          const downloadUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = downloadUrl;
          a.download = `${data.fullName}_Wallpaper.png`;
          a.click();
          
          // Free memory
          URL.revokeObjectURL(downloadUrl);
          URL.revokeObjectURL(sealUrl);
        }, 'image/png');
      };
    };
  };


  // SVG Paths for seal characters (Zhongguo style seal script curves)
  // These represent simplified Qin dynasty seal script aesthetics
  const getSealScriptCharPath = (char: string): React.ReactNode => {
    switch (char) {
      // Common characters mapped to unique seal script geometric paths
      default:
        return (
          <g stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Fallback elegant seal-like shape */}
            <rect x="6" y="6" width="18" height="18" rx="2" />
            <path d="M15 6v18M6 15h18" />
          </g>
        );
    }
  };

  // Render 2x2 Traditional Chinese square seal with realistic 3D views
  const renderSquareSeal = () => {
    const char1 = data.fullName[0] || ''; // Surname (Top Right)
    const char2 = data.fullName[1] || ''; // Given 1 (Bottom Right or Top Left)
    const char3 = data.fullName[2] || '印'; // Given 2 or '印' (Bottom Left)

    // For 2-character names (e.g., 许梓), we add '之' and '印' to make it '许梓之印'
    // Right column: char1, char2. Left column: '之', '印'
    // Grid: [Top-Left, Top-Right, Bottom-Left, Bottom-Right]
    const sealChars = data.fullName.length === 2 
      ? ['之', char1, '印', char2] 
      : [data.fullName[2], char1, '印', char2]; 

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px', width: '100%' }}>
        
        {/* Three Views Container */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'row', 
          justifyContent: 'center', 
          alignItems: 'center', 
          gap: '40px',
          flexWrap: 'wrap',
          width: '100%'
        }}>
          
          {/* View 1: The Stamped Impression (Front) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div id="personal-seal" style={{
              width: '140px',
              height: '140px',
              border: '8px solid var(--primary-color)',
              borderRadius: '6px',
              padding: '6px',
              backgroundColor: '#FAF9F6',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gridTemplateRows: '1fr 1fr',
              gap: '6px',
              color: 'var(--primary-color)',
              boxShadow: '0 8px 24px rgba(211,47,47,0.15)',
            }}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                  <svg viewBox="0 0 32 32" width="48" height="48">
                    <text 
                      x="16" 
                      y="26" 
                      fontSize="26" 
                      textAnchor="middle" 
                      fill="currentColor"
                      style={{ fontFamily: 'var(--font-calligraphy)' }}
                    >
                      {sealChars[i]}
                    </text>
                  </svg>
                </div>
              ))}
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{t('premium.sealStamped')}</span>
          </div>

          {/* View 2: Upright Jade Seal (Photorealistic) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '160px', height: '160px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <img 
                src="/images/jade_seal_upright.png" 
                alt="Upright Jade Seal" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'contain', 
                  mixBlendMode: 'multiply',
                  filter: 'drop-shadow(0px 10px 15px rgba(0,0,0,0.1))'
                }} 
              />
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{t('premium.sealUpright')}</span>
          </div>

          {/* View 3: Seal on its side (Raw bottom view) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '160px', height: '160px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <img 
                src="/images/jade_seal_side.png" 
                alt="Jade Seal Bottom" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'contain', 
                  mixBlendMode: 'multiply',
                  filter: 'drop-shadow(0px 10px 15px rgba(0,0,0,0.15))'
                }} 
              />
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{t('premium.sealBottom')}</span>
          </div>

        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', maxWidth: '600px', marginTop: '10px' }}>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', textAlign: 'justify', lineHeight: 1.6, margin: 0 }}>
            {t('premium.sealDesc1')}
          </p>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', textAlign: 'justify', lineHeight: 1.6, margin: 0 }}>
            {t('premium.sealDesc2')}
          </p>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', textAlign: 'justify', lineHeight: 1.6, margin: 0 }}>
            {t('premium.sealDesc3')}
          </p>
        </div>

        <Button onClick={() => {
          const char1 = data.fullName[0] || '';
          const char2 = data.fullName[1] || '';
          const char3 = data.fullName[2] || '印';
          const sealChars = data.fullName.length === 2 
            ? ['之', char1, '印', char2] 
            : [data.fullName[2], char1, '印', char2];

          const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Zhi+Mang+Xing&amp;display=swap');
    </style>
  </defs>
  <!-- Outer border -->
  <rect x="5" y="5" width="170" height="170" fill="#FAF9F6" stroke="#D32F2F" stroke-width="10" rx="8" />
  <!-- Characters -->
  <text x="50" y="70" font-family="'Zhi Mang Xing', cursive" font-size="44" text-anchor="middle" fill="#D32F2F">${sealChars[0]}</text>
  <text x="130" y="70" font-family="'Zhi Mang Xing', cursive" font-size="44" text-anchor="middle" fill="#D32F2F">${sealChars[1]}</text>
  <text x="50" y="150" font-family="'Zhi Mang Xing', cursive" font-size="44" text-anchor="middle" fill="#D32F2F">${sealChars[2]}</text>
  <text x="130" y="150" font-family="'Zhi Mang Xing', cursive" font-size="44" text-anchor="middle" fill="#D32F2F">${sealChars[3]}</text>
</svg>`;

          const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${data.fullName}_Seal.svg`;
          a.click();
          URL.revokeObjectURL(url);
        }} size="sm">
          {t('premium.downloadSeal')}
        </Button>
      </div>
    );
  };

  // Wallpapers data
  const wallpapers = [
    { name: 'Road Mist (松林雪山)', bg: "url('/images/wallpapers/wp_road.jpg')", fontColor: '#FFFFFF', decoration: '🏔️', isDark: true },
    { name: 'Watercolor Blue (蓝色水彩)', bg: "url('/images/wallpapers/wp_watercolor.jpg')", fontColor: '#000000', decoration: '💧', isDark: false },
    { name: 'Boat in Mist (晨雾小舟)', bg: "url('/images/wallpapers/wp_boat.jpg')", fontColor: '#000000', decoration: '⛵', isDark: false },
    { name: 'Panda Forest (大熊猫)', bg: "url('/images/wallpapers/wp_panda.jpg')", fontColor: '#FFFFFF', decoration: '🐼', isDark: true },
    { name: 'Lake & Mountain (草屋翠山)', bg: "url('/images/wallpapers/wp_lake.jpg')", fontColor: '#000000', decoration: '🏡', isDark: false },
  ];

  return (
    <div style={{ marginTop: '40px', background: 'var(--glass-bg)', borderRadius: 'var(--radius-md)', padding: '32px', boxShadow: 'var(--shadow-md)' }}>
      {/* Tabs Header */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '24px', gap: '8px', overflowX: 'auto', paddingBottom: '8px' }}>
        <button 
          onClick={() => setActiveTab('seal')}
          style={{
            padding: '10px 16px',
            background: activeTab === 'seal' ? 'rgba(211,47,47,0.08)' : 'transparent',
            color: activeTab === 'seal' ? 'var(--primary-color)' : 'var(--text-secondary)',
            border: 'none',
            borderBottom: activeTab === 'seal' ? '2px solid var(--primary-color)' : 'none',
            fontWeight: 600,
            cursor: 'pointer',
            borderRadius: '4px 4px 0 0',
            whiteSpace: 'nowrap'
          }}
        >
          {t('premium.tabSeal')}
        </button>
        <button 
          onClick={() => setActiveTab('wallpaper')}
          style={{
            padding: '10px 16px',
            background: activeTab === 'wallpaper' ? 'rgba(211,47,47,0.08)' : 'transparent',
            color: activeTab === 'wallpaper' ? 'var(--primary-color)' : 'var(--text-secondary)',
            border: 'none',
            borderBottom: activeTab === 'wallpaper' ? '2px solid var(--primary-color)' : 'none',
            fontWeight: 600,
            cursor: 'pointer',
            borderRadius: '4px 4px 0 0',
            whiteSpace: 'nowrap'
          }}
        >
          {t('premium.tabWallpaper')}
        </button>
        <button 
          onClick={() => setActiveTab('strokes')}
          style={{
            padding: '10px 16px',
            background: activeTab === 'strokes' ? 'rgba(211,47,47,0.08)' : 'transparent',
            color: activeTab === 'strokes' ? 'var(--primary-color)' : 'var(--text-secondary)',
            border: 'none',
            borderBottom: activeTab === 'strokes' ? '2px solid var(--primary-color)' : 'none',
            fontWeight: 600,
            cursor: 'pointer',
            borderRadius: '4px 4px 0 0',
            whiteSpace: 'nowrap'
          }}
        >
          {t('premium.tabStrokes')}
        </button>
        <button 
          onClick={() => setActiveTab('report')}
          style={{
            padding: '10px 16px',
            background: activeTab === 'report' ? 'rgba(211,47,47,0.08)' : 'transparent',
            color: activeTab === 'report' ? 'var(--primary-color)' : 'var(--text-secondary)',
            border: 'none',
            borderBottom: activeTab === 'report' ? '2px solid var(--primary-color)' : 'none',
            fontWeight: 600,
            cursor: 'pointer',
            borderRadius: '4px 4px 0 0',
            whiteSpace: 'nowrap'
          }}
        >
          {t('premium.tabReport')}
        </button>
        <button 
          onClick={() => setActiveTab('zodiac')}
          style={{
            padding: '10px 16px',
            background: activeTab === 'zodiac' ? 'rgba(211,47,47,0.08)' : 'transparent',
            color: activeTab === 'zodiac' ? 'var(--primary-color)' : 'var(--text-secondary)',
            border: 'none',
            borderBottom: activeTab === 'zodiac' ? '2px solid var(--primary-color)' : 'none',
            fontWeight: 600,
            cursor: 'pointer',
            borderRadius: '4px 4px 0 0',
            whiteSpace: 'nowrap'
          }}
        >
          {t('premium.tabZodiac')}
        </button>
      </div>

      {/* Tab Content */}
      <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        {/* TAB 1: PERSONAL SEAL */}
        {activeTab === 'seal' && (
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '16px' }}>{t('premium.sealTitle')}</h4>
            {renderSquareSeal()}
          </div>
        )}

        {/* TAB 2: WALLPAPERS */}
        {activeTab === 'wallpaper' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>{t('premium.wallpaperTitle')}</h4>
            
            {/* Phone simulator preview */}
            <div style={{
              width: '240px',
              height: '420px',
              borderRadius: '24px',
              border: '8px solid #333',
              background: wallpapers[selectedWallpaper].bg,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '40px 20px',
              boxShadow: '0 12px 36px rgba(0,0,0,0.15)',
              overflow: 'hidden',
              transition: 'background 0.3s'
            }}>
              {/* Clock simulation */}
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                color: wallpapers[selectedWallpaper].fontColor, 
                opacity: 0.8, 
                fontFamily: 'sans-serif', 
                zIndex: 2,
                textShadow: wallpapers[selectedWallpaper].isDark 
                  ? '0 1px 3px rgba(0,0,0,0.8)' 
                  : '0 1px 2px rgba(255,255,255,0.8)'
              }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 600 }}>12:30</span>
                <span style={{ fontSize: '0.75rem' }}>{t('premium.wallpaperDate')}</span>
              </div>

              {/* Calligraphy Name in Wallpaper */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: wallpapers[selectedWallpaper].fontColor,
                fontFamily: "'Zhi Mang Xing', cursive",
                fontSize: '3.5rem',
                lineHeight: 1.1,
                letterSpacing: '6px',
                textShadow: wallpapers[selectedWallpaper].isDark 
                  ? '0 2px 8px rgba(0,0,0,0.6), 0 1px 2px rgba(0,0,0,0.4)' 
                  : '0 1px 3px rgba(255,255,255,0.9), 0 1px 1px rgba(255,255,255,0.7)',
                margin: 'auto 0',
                zIndex: 2,
                position: 'relative'
              }}>
                {data.fullName}
                
                {/* "中国" 古篆朱砂印章 */}
                <div style={{
                  position: 'absolute',
                  bottom: '14px',
                  right: '-28px',
                  width: '18px',
                  height: '32px',
                  backgroundColor: '#D32F2F',
                  borderRadius: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                  padding: '2px',
                  boxSizing: 'border-box'
                }}>
                  <svg viewBox="0 0 40 80" width="12" height="24">
                    {/* 中 */}
                    <path d="M20 6v28" stroke="white" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M12 13c0-4 4-5 8-5s8 1 8 5v12c0 4-4 5-8 5s-8-1-8-5V13z" stroke="white" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    
                    {/* 國 */}
                    <path d="M9 44c0-3 3-4 11-4s11 1 11 4v26c0 3-3 4-11 4S9 73 9 70V44z" stroke="white" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M14 49h12" stroke="white" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M14 57h12" stroke="white" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M20 46v22" stroke="white" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M14 65h12" stroke="white" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>

                <span style={{ 
                  fontSize: '1rem', 
                  fontFamily: 'sans-serif', 
                  opacity: 0.8, 
                  letterSpacing: '2px', 
                  marginTop: '8px',
                  textShadow: wallpapers[selectedWallpaper].isDark 
                    ? '0 1px 3px rgba(0,0,0,0.8)' 
                    : '0 1px 2px rgba(255,255,255,0.8)'
                }}>
                  {pinyinList.join(' ')}
                </span>
              </div>

              {/* Decorative Icon only */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                color: wallpapers[selectedWallpaper].fontColor, 
                opacity: 0.5, 
                fontSize: '1.25rem', 
                zIndex: 2,
                textShadow: wallpapers[selectedWallpaper].isDark 
                  ? '0 1px 3px rgba(0,0,0,0.8)' 
                  : '0 1px 2px rgba(255,255,255,0.8)'
              }}>
                <span>{wallpapers[selectedWallpaper].decoration}</span>
              </div>
            </div>

            {/* Background options */}
            <div style={{ display: 'flex', gap: '12px' }}>
              {wallpapers.map((wp, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedWallpaper(i)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    border: selectedWallpaper === i ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                    background: wp.bg,
                    color: wp.fontColor,
                    cursor: 'pointer',
                    fontWeight: 500,
                    fontSize: '0.85rem'
                  }}
                >
                  {wp.name}
                </button>
              ))}
            </div>

            {/* Download wallpaper button */}
            <Button size="sm" onClick={() => handleDownloadWallpaper(selectedWallpaper)}>
              {t('premium.downloadWallpaper')}
            </Button>
          </div>
        )}

        {/* TAB 3: WRITING GUIDE */}
        {activeTab === 'strokes' && (
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '8px' }}>{t('premium.strokeTitle')}</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {t('premium.strokeDesc')}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' }}>
              {[...data.fullName].map((char, index) => (
                <div key={index} style={{
                  background: 'var(--surface-color)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '20px',
                  width: '160px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ marginBottom: '16px' }}>
                    <HanziWriterComponent character={char} />
                  </div>
                  
                  {/* Step by step stroke indicators */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '100%', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary-color)', textAlign: 'center' }}>
                      {t('premium.strokeCharPrefix')} {index + 1}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                      "{char}"
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: WU XING REPORT */}
        {activeTab === 'report' && (() => {
          // 1. Calculate Dynamic Yin-Yang based on Name properties (Strokes / Tones)
          // Tones count: 1, 2 = Yang (Ping/Rising), 3, 4 = Yin (Entering/Falling)
          // Stroke sum: Odd = Yang, Even = Yin
          // Use nameId or character values to build stable mock calculation
          const totalLength = data.fullName.length;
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
              <div id="wuxing-report" style={{
                width: '100%',
                maxWidth: '620px',
                padding: '28px',
                background: '#FAF9F6',
                border: '2px solid rgba(211,47,47,0.12)',
                borderRadius: 'var(--radius-md)',
                color: '#333',
                boxShadow: '0 8px 24px rgba(0,0,0,0.02)'
              }}>
                {/* Header */}
                <div style={{ borderBottom: '2px solid #D32F2F', paddingBottom: '16px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h5 style={{ fontSize: '1.35rem', margin: 0, color: '#D32F2F', fontWeight: 700 }}>
                    {t('premium.reportTitle')}
                  </h5>
                  <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: 600 }}>{t('premium.reportNameLabel')}: {data.fullName}</span>
                </div>

                {/* Yin Yang Ratio */}
                <div style={{ marginBottom: '24px' }}>
                  <h6 style={{ fontSize: '1.05rem', margin: '0 0 10px 0', fontWeight: 700, color: '#111' }}>{t('premium.yinYangBalanceTitle')}</h6>
                  <div style={{ display: 'flex', height: '26px', borderRadius: '13px', overflow: 'hidden', border: '1px solid #ccc', marginBottom: '12px' }}>
                    <div style={{ width: `${yinPercentage}%`, background: '#111', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
                      {t('premium.yinLabel')} ({yinPercentage}%)
                    </div>
                    <div style={{ width: `${yangPercentage}%`, background: '#FAF9F6', color: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
                      {t('premium.yangLabel')} ({yangPercentage}%)
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#555', lineHeight: 1.5 }}>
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
                <div style={{ 
                  background: 'rgba(211,47,47,0.03)', 
                  borderLeft: '4px solid #D32F2F', 
                  padding: '20px', 
                  borderRadius: '6px',
                  marginBottom: '24px',
                  display: 'flex',
                  gap: '20px',
                  alignItems: 'center',
                  flexWrap: 'wrap'
                }}>
                  {/* Bagua & Taiji & Trigrams Vector diagram */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'white', padding: '12px', borderRadius: '6px', border: '1px solid rgba(211,47,47,0.1)' }}>
                    <svg viewBox="0 0 120 120" width="80" height="80">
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
                    <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#D32F2F', marginTop: '6px' }}>{t('premium.trigramLabel')}</span>
                  </div>

                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <h6 style={{ fontSize: '1rem', margin: '0 0 6px 0', fontWeight: 700, color: '#D32F2F' }}>
                      {t('premium.ichingReading')} {hexagramName}
                    </h6>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#444', lineHeight: 1.5, fontStyle: 'italic' }}>
                      "{hexagramText}"
                    </p>
                  </div>
                </div>

                {/* Wu Xing breakdown */}
                <div style={{ marginBottom: '24px' }}>
                  <h6 style={{ fontSize: '1.05rem', margin: '0 0 12px 0', fontWeight: 700, color: '#111' }}>{t('premium.wuxingProfileTitle')}</h6>
                  
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    {data.givenName.map((char, index) => (
                      <div key={index} style={{ 
                        flex: 1, 
                        minWidth: '120px', 
                        background: '#FFF', 
                        border: '1px solid #E0E0E0', 
                        borderRadius: '6px', 
                        padding: '12px', 
                        textAlign: 'center' 
                      }}>
                        <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '4px' }}>{t('premium.charPrefix')} {index + 1}</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111', marginBottom: '6px' }}>{char.character}</div>
                        <span style={{ 
                          fontSize: '0.75rem', 
                          padding: '3px 10px', 
                          borderRadius: '10px',
                          background: `var(--element-${char.element})`,
                          color: 'white',
                          fontWeight: 700,
                          textTransform: 'uppercase'
                        }}>
                          {t(`elements.${char.element}`) || char.element}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* The interactive SVG Pentagram demonstrating generating (outer circle) and overcoming (inner star) relations */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '20px 0', background: 'rgba(0,0,0,0.01)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.03)' }}>
                    <svg viewBox="0 0 200 200" width="180" height="180" style={{ overflow: 'visible' }}>
                      <defs>
                        {/* Shimmer animations and markers */}
                        <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                          <path d="M 0 2 L 10 5 L 0 8 z" fill="#D32F2F" />
                        </marker>
                      </defs>
                      
                      {/* Pentagram Nodes coords: Wood(100,20), Fire(176,75), Earth(147,165), Metal(53,165), Water(24,75) */}
                      {/* Inner Overcoming Star lines (相克) */}
                      <g stroke="#E0E0E0" strokeWidth="1" strokeDasharray="3" fill="none">
                        <line x1="100" y1="30" x2="147" y2="155" /> {/* Wood -> Earth */}
                        <line x1="147" y1="155" x2="24" y2="75" />  {/* Earth -> Water */}
                        <line x1="24" y1="75" x2="176" y2="75" />   {/* Water -> Fire */}
                        <line x1="176" y1="75" x2="53" y2="155" />   {/* Fire -> Metal */}
                        <line x1="53" y1="155" x2="100" y2="30" />  {/* Metal -> Wood */}
                      </g>

                      {/* Outer Generating Circle lines (相生) */}
                      <circle cx="100" cy="100" r="72" stroke="#E0E0E0" strokeWidth="1.5" fill="none" strokeDasharray="2" />

                      {/* Active Connection highlight overlay if name elements match */}
                      {elements.length === 2 && (() => {
                        const coords: Record<string, {x: number, y: number}> = {
                          wood: {x: 100, y: 30},
                          fire: {x: 176, y: 75},
                          earth: {x: 147, y: 155},
                          metal: {x: 53, y: 155},
                          water: {x: 24, y: 75}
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

                      {/* Five Element Nodes */}
                      {/* Wood */}
                      <circle cx="100" cy="30" r="14" fill={elements.includes('wood') ? 'var(--element-wood)' : '#FFF'} stroke={elements.includes('wood') ? '#FFF' : '#8E8D8A'} strokeWidth="2" />
                      <text x="100" y="34" fontSize="10" fontWeight="bold" textAnchor="middle" fill={elements.includes('wood') ? '#FFF' : '#333'}>木</text>
                      <text x="100" y="12" fontSize="8" textAnchor="middle" fill="#888">{t('elements.wood')}</text>

                      {/* Fire */}
                      <circle cx="176" cy="75" r="14" fill={elements.includes('fire') ? 'var(--element-fire)' : '#FFF'} stroke={elements.includes('fire') ? '#FFF' : '#8E8D8A'} strokeWidth="2" />
                      <text x="176" y="79" fontSize="10" fontWeight="bold" textAnchor="middle" fill={elements.includes('fire') ? '#FFF' : '#333'}>火</text>
                      <text x="202" y="78" fontSize="8" textAnchor="middle" fill="#888">{t('elements.fire')}</text>

                      {/* Earth */}
                      <circle cx="147" cy="155" r="14" fill={elements.includes('earth') ? 'var(--element-earth)' : '#FFF'} stroke={elements.includes('earth') ? '#FFF' : '#8E8D8A'} strokeWidth="2" />
                      <text x="147" y="159" fontSize="10" fontWeight="bold" textAnchor="middle" fill={elements.includes('earth') ? '#FFF' : '#333'}>土</text>
                      <text x="165" y="172" fontSize="8" textAnchor="middle" fill="#888">{t('elements.earth')}</text>

                      {/* Metal */}
                      <circle cx="53" cy="155" r="14" fill={elements.includes('metal') ? 'var(--element-metal)' : '#FFF'} stroke={elements.includes('metal') ? '#FFF' : '#8E8D8A'} strokeWidth="2" />
                      <text x="53" y="159" fontSize="10" fontWeight="bold" textAnchor="middle" fill={elements.includes('metal') ? '#FFF' : '#333'}>金</text>
                      <text x="35" y="172" fontSize="8" textAnchor="middle" fill="#888">{t('elements.metal')}</text>

                      {/* Water */}
                      <circle cx="24" cy="75" r="14" fill={elements.includes('water') ? 'var(--element-water)' : '#FFF'} stroke={elements.includes('water') ? '#FFF' : '#8E8D8A'} strokeWidth="2" />
                      <text x="24" y="79" fontSize="10" fontWeight="bold" textAnchor="middle" fill={elements.includes('water') ? '#FFF' : '#333'}>水</text>
                      <text x="-2" y="78" fontSize="8" textAnchor="middle" fill="#888">{t('elements.water')}</text>
                    </svg>
                    <span style={{ fontSize: '0.75rem', color: '#888', marginTop: '12px' }}>{t('premium.wuxingChartCaption')}</span>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#555', lineHeight: 1.5 }}>
                    <strong>{t('premium.energyFlowLabel')}</strong> {interactionAnalysis}
                  </p>
                </div>

                {/* Weekly Horoscope Forecast */}
                <div style={{ borderTop: '1px dashed #E0E0E0', paddingTop: '16px', marginBottom: '16px' }}>
                  <h6 style={{ fontSize: '1.05rem', margin: '0 0 12px 0', fontWeight: 700, color: '#111' }}>{t('premium.weeklyFortuneTitle')}</h6>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', textAlign: 'center', marginBottom: '12px' }}>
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
                        <div key={i} style={{ padding: '8px 4px', background: '#FFF', border: '1px solid #EAEAEA', borderRadius: '4px' }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#555', marginBottom: '4px' }}>{day}</div>
                          <div style={{ fontSize: '0.7rem', color: statusColor, fontWeight: 700 }}>
                            {seed === 0 ? t('premium.weeklyStatusPeak') : seed === 1 ? t('premium.weeklyStatusSmooth') : t('premium.weeklyStatusStable')}
                          </div>
                          <div style={{ fontSize: '0.55rem', color: '#FFD700', marginTop: '2px', letterSpacing: '-0.5px' }}>{stars}</div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#555', lineHeight: 1.5 }}>
                    <strong>{t('premium.weeklyGuidanceLabel')}</strong> {t('premium.weeklyGuidanceDesc')}
                  </p>
                </div>

                {/* Cultural Advice */}
                <div style={{ borderTop: '1px dashed #E0E0E0', paddingTop: '16px' }}>
                  <h6 style={{ fontSize: '1rem', margin: '0 0 6px 0', fontWeight: 700, color: '#111' }}>{t('premium.harmonizerAdviceTitle')}</h6>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#666', lineHeight: 1.5 }}>
                    {t('premium.harmonizerAdviceDesc', { elements: data.givenName.map(c => t(`elements.${c.element}`) || c.element).join(' & ') })}
                  </p>
                </div>

                {/* Cultural Foundations Glossary (阴阳五行与易经八卦的国学文化科普) */}
                <div style={{ borderTop: '2px solid rgba(211,47,47,0.15)', marginTop: '24px', paddingTop: '20px' }}>
                  <h6 style={{ fontSize: '1.05rem', margin: '0 0 12px 0', fontWeight: 700, color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {t('premium.culturalFoundationsTitle')}
                  </h6>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.82rem', color: '#666', lineHeight: 1.6 }}>
                    <div style={{ padding: '10px 14px', background: 'rgba(0,0,0,0.01)', borderRadius: '6px', borderLeft: '3px solid #111' }}>
                      <strong style={{ color: '#111', fontSize: '0.88rem', display: 'block', marginBottom: '4px' }}>{t('premium.whatIsYinyangTitle')}</strong>
                      {t('premium.whatIsYinyangDesc')}
                    </div>
                    
                    <div style={{ padding: '10px 14px', background: 'rgba(0,0,0,0.01)', borderRadius: '6px', borderLeft: '3px solid var(--primary-color)' }}>
                      <strong style={{ color: '#111', fontSize: '0.88rem', display: 'block', marginBottom: '4px' }}>{t('premium.whatIsWuxingTitle')}</strong>
                      {t('premium.whatIsWuxingDesc')}
                    </div>
                    
                    <div style={{ padding: '10px 14px', background: 'rgba(0,0,0,0.01)', borderRadius: '6px', borderLeft: '3px solid var(--secondary-color)' }}>
                      <strong style={{ color: '#111', fontSize: '0.88rem', display: 'block', marginBottom: '4px' }}>{t('premium.originIchingTitle')}</strong>
                      {t('premium.originIchingDesc')}
                    </div>
                  </div>
                </div>
                {/* PDF 下载报告按钮 */}
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '28px' }} className="no-print">
                  <Button onClick={handlePrint} size="md" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--primary-color)', color: 'white' }}>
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

        {/* TAB 5: ZODIAC CALCULATOR */}
        {activeTab === 'zodiac' && (() => {
          const zodiacKeys = [
            "rat", "ox", "tiger", "rabbit", "dragon", "snake", 
            "horse", "goat", "monkey", "rooster", "dog", "pig"
          ];

          const calculateZodiac = () => {
            const yearNum = parseInt(birthYear, 10);
            if (isNaN(yearNum) || yearNum < 1900) return;
            const index = (yearNum - 1900) % 12;
            const idx = index >= 0 ? index : index + 12;
            const key = zodiacKeys[idx];
            const chineseNames = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];
            setZodiacResult({
              zodiac: chineseNames[idx],
              key: key
            });
          };

          return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <div style={{
                width: '100%',
                maxWidth: '620px',
                padding: '28px',
                background: '#FAF9F6',
                border: '2px solid rgba(211,47,47,0.12)',
                borderRadius: 'var(--radius-md)',
                color: '#333',
                boxShadow: '0 8px 24px rgba(0,0,0,0.02)'
              }}>
                <h5 style={{ fontSize: '1.25rem', margin: '0 0 16px 0', color: '#D32F2F', fontWeight: 700, textAlign: 'center' }}>
                  {t('premium.zodiacTitle')}
                </h5>
                <p style={{ fontSize: '0.9rem', color: '#666', textAlign: 'center', marginBottom: '24px', lineHeight: 1.5 }}>
                  {t('premium.zodiacDesc')}
                </p>

                {/* Date Input selectors */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#555' }}>{t('premium.yearLabel')}</label>
                    <select 
                      value={birthYear} 
                      onChange={e => setBirthYear(e.target.value)}
                      style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #ccc', background: 'white', outline: 'none' }}
                    >
                      {Array.from({ length: 130 }, (_, i) => 2026 - i).map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#555' }}>{t('premium.monthLabel')}</label>
                    <select 
                      value={birthMonth} 
                      onChange={e => setBirthMonth(e.target.value)}
                      style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #ccc', background: 'white', outline: 'none' }}
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#555' }}>{t('premium.dayLabel')}</label>
                    <select 
                      value={birthDay} 
                      onChange={e => setBirthDay(e.target.value)}
                      style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #ccc', background: 'white', outline: 'none' }}
                    >
                      {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                  <Button onClick={calculateZodiac} style={{ background: '#D32F2F', color: 'white', padding: '10px 24px' }}>
                    {t('premium.calculateZodiac')}
                  </Button>
                </div>

                {zodiacResult && (
                  <div style={{
                    borderTop: '2px dashed rgba(211,47,47,0.2)',
                    paddingTop: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '16px',
                    animation: 'fadeIn 0.3s ease-out'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      {/* Big circle showing zodiac glyph */}
                      <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: '#D32F2F',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        fontWeight: 'bold',
                        boxShadow: '0 4px 12px rgba(211,47,47,0.2)'
                      }}>
                        {zodiacResult.zodiac}
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#111' }}>
                          {t('premium.zodiacResultHeader')} {t(`premium.zodiacs.${zodiacResult.key}.name`)}
                        </span>
                        <span style={{ fontSize: '0.9rem', color: '#666' }}>
                          {t('premium.zodiacElementHeader')} <strong>{t(`premium.zodiacs.${zodiacResult.key}.element`)}</strong>
                        </span>
                      </div>
                    </div>

                    <div style={{ width: '100%', background: 'rgba(0,0,0,0.02)', padding: '16px', borderRadius: '6px', fontSize: '0.9rem', lineHeight: 1.5 }}>
                      <div style={{ marginBottom: '8px' }}>
                        <strong>{t('premium.zodiacProfileHeader')}</strong> {t(`premium.zodiacs.${zodiacResult.key}.desc`)}
                      </div>
                      <div>
                        <strong>{t('premium.zodiacCompatibilityHeader')}</strong> {t(`premium.zodiacs.${zodiacResult.key}.compatibility`)}
                      </div>
                    </div>

                    {/* Zodiac relationship with Name */}
                    <div style={{
                      width: '100%',
                      background: 'rgba(211,47,47,0.03)',
                      borderLeft: '4px solid #D32F2F',
                      padding: '12px 16px',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      lineHeight: 1.4,
                      color: '#555'
                    }}>
                      <strong>{t('premium.zodiacCompatIndexHeader')}</strong> {t('premium.zodiacCompatIndexDesc', { name: data.fullName, zodiac: t(`premium.zodiacs.${zodiacResult.key}.name`) })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
}
