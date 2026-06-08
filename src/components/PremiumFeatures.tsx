import React, { useState } from 'react';
import { GeneratedName } from '../lib/name-generator';
import { Button } from './ui/Button';
import { HanziWriterComponent } from './HanziWriterComponent';

interface PremiumFeaturesProps {
  data: GeneratedName;
  t: (key: string) => string;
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
    english: string;
    element: string;
    personality: string;
    compatibility: string;
  } | null>(null);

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

  // Render 2x2 Traditional Chinese square seal
  const renderSquareSeal = () => {
    const char1 = data.fullName[0] || ''; // Surname (Top Right)
    const char2 = data.fullName[1] || ''; // Given 1 (Bottom Right or Top Left)
    const char3 = data.fullName[2] || '印'; // Given 2 or '印' (Bottom Left)
    const char4 = data.fullName[2] ? '印' : '章'; // '印' or '章'

    // Seal layout grid (Right to Left, Top to Bottom reading order)
    // Slot 1 (Top Right): Surname
    // Slot 2 (Bottom Right): Given 1
    // Slot 3 (Top Left): Given 2 (or '印' if single given name)
    // Slot 4 (Bottom Left): '印' (or '章' if single given name)
    const sealChars = data.fullName.length === 2 
      ? [char2, char1, '印', char2] 
      : [data.fullName[2], char1, '印', char2]; // arranged [Top-Left, Top-Right, Bottom-Left, Bottom-Right]

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <div id="personal-seal" style={{
          width: '180px',
          height: '180px',
          border: '10px solid var(--primary-color)',
          borderRadius: '8px',
          padding: '8px',
          backgroundColor: '#FAF9F6',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: '1fr 1fr',
          gap: '8px',
          color: 'var(--primary-color)',
          boxShadow: '0 8px 24px rgba(211,47,47,0.15)',
        }}>
          {/* Top Left character */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed rgba(211,47,47,0.2)' }}>
            <svg viewBox="0 0 32 32" width="60" height="60">
              <text x="16" y="24" fontFamily="serif" fontSize="24" fontWeight="bold" textAnchor="middle" fill="currentColor">
                {sealChars[0]}
              </text>
            </svg>
          </div>
          {/* Top Right character */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed rgba(211,47,47,0.2)' }}>
            <svg viewBox="0 0 32 32" width="60" height="60">
              <text x="16" y="24" fontFamily="serif" fontSize="24" fontWeight="bold" textAnchor="middle" fill="currentColor">
                {sealChars[1]}
              </text>
            </svg>
          </div>
          {/* Bottom Left character */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed rgba(211,47,47,0.2)' }}>
            <svg viewBox="0 0 32 32" width="60" height="60">
              <text x="16" y="24" fontFamily="serif" fontSize="24" fontWeight="bold" textAnchor="middle" fill="currentColor">
                {sealChars[2]}
              </text>
            </svg>
          </div>
          {/* Bottom Right character */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed rgba(211,47,47,0.2)' }}>
            <svg viewBox="0 0 32 32" width="60" height="60">
              <text x="16" y="24" fontFamily="serif" fontSize="24" fontWeight="bold" textAnchor="middle" fill="currentColor">
                {sealChars[3]}
              </text>
            </svg>
          </div>
        </div>
        
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '300px' }}>
          This is your personal seal (印章). In Chinese tradition, a seal is a formal mark of identity, combining family lineage and given name.
        </p>

        <Button onClick={() => {
          // Download SVG of seal
          const sealEl = document.getElementById('personal-seal');
          if (sealEl) {
            // Find characters and build a standalone, standard SVG file representing the seal stamp
            const char1 = data.fullName[0] || '';
            const char2 = data.fullName[1] || '';
            const char3 = data.fullName[2] || '印';
            const char4 = data.fullName[2] ? '印' : '章';
            const sealChars = data.fullName.length === 2 
              ? [char2, char1, '印', char2] 
              : [data.fullName[2], char1, '印', char2];

            const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
  <!-- Outer border -->
  <rect x="5" y="5" width="170" height="170" fill="#FAF9F6" stroke="#D32F2F" stroke-width="10" rx="8" />
  
  <!-- Dashed Grid lines -->
  <line x1="90" y1="10" x2="90" y2="170" stroke="rgba(211, 47, 47, 0.2)" stroke-dasharray="4" />
  <line x1="10" y1="90" x2="170" y2="90" stroke="rgba(211, 47, 47, 0.2)" stroke-dasharray="4" />
  
  <!-- Characters -->
  <!-- Top Left: Given 2 / Special -->
  <text x="50" y="62" font-family="serif" font-size="36" font-weight="bold" text-anchor="middle" fill="#D32F2F">${sealChars[0]}</text>
  <!-- Top Right: Surname -->
  <text x="130" y="62" font-family="serif" font-size="36" font-weight="bold" text-anchor="middle" fill="#D32F2F">${sealChars[1]}</text>
  <!-- Bottom Left: '印' -->
  <text x="50" y="142" font-family="serif" font-size="36" font-weight="bold" text-anchor="middle" fill="#D32F2F">${sealChars[2]}</text>
  <!-- Bottom Right: Given 1 -->
  <text x="130" y="142" font-family="serif" font-size="36" font-weight="bold" text-anchor="middle" fill="#D32F2F">${sealChars[3]}</text>
</svg>`;

            const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${data.fullName}_Seal.svg`;
            a.click();
            URL.revokeObjectURL(url);
          }
        }} size="sm">
          Download Transparent Seal (SVG)
        </Button>
      </div>
    );
  };

  // Wallpapers data
  const wallpapers = [
    { name: 'Ink Landscape (水墨山水)', bg: 'linear-gradient(180deg, #F0F4F8 0%, #FAF9F6 100%)', decoration: '🏔️', fontColor: '#1A2A3A' },
    { name: 'Red Cinnabar (金砂朱砂)', bg: 'linear-gradient(135deg, #D32F2F 0%, #8E1B1B 100%)', decoration: '🏮', fontColor: '#FAF9F6' },
    { name: 'Scholarly Silk (宣本竹叶)', bg: 'linear-gradient(180deg, #FCFAF2 0%, #EFEBE0 100%)', decoration: '🎋', fontColor: '#2C3E2B' },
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
          🏷️ Personal Seal (专属印章)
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
          📱 Wallpapers (手机壁纸)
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
          ✍️ Writing Guide (笔顺书写)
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
          📊 Wu Xing Report (深度五行报告)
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
          🐉 Zodiac Match (生肖查询)
        </button>
      </div>

      {/* Tab Content */}
      <div style={{ minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        
        {/* TAB 1: PERSONAL SEAL */}
        {activeTab === 'seal' && (
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '16px' }}>Your Custom Seal Stamp</h4>
            {renderSquareSeal()}
          </div>
        )}

        {/* TAB 2: WALLPAPERS */}
        {activeTab === 'wallpaper' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>High-Res Calligraphy Wallpaper</h4>
            
            {/* Phone simulator preview */}
            <div style={{
              width: '240px',
              height: '420px',
              borderRadius: '24px',
              border: '8px solid #333',
              background: wallpapers[selectedWallpaper].bg,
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
              {/* Background Theme Graphics in Simulator */}
              {selectedWallpaper === 0 && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.8, pointerEvents: 'none', display: 'flex', flexDirection: 'column', width: '100%', height: '100%' }}>
                  {/* Sun and birds */}
                  <div style={{ position: 'absolute', top: 120, left: 20, right: 20, height: 60 }}>
                    <svg viewBox="0 0 200 60" width="100%" height="100%">
                      <circle cx="150" cy="20" r="10" fill="#D32F2F" opacity="0.65" />
                      <g fill="none" stroke="#3A506B" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
                        <path d="M10,32 Q12,30 14,33 Q16,30 18,32" />
                        <path d="M22,28 Q24,26 26,29 Q28,26 30,28" />
                        <path d="M35,25 Q37,23 39,26 Q41,23 43,25" strokeWidth="0.8" />
                        <path d="M48,27 Q49,25 51,28 Q53,25 54,27" strokeWidth="0.8" />
                      </g>
                    </svg>
                  </div>
                  {/* Misty mountains and reflections at bottom */}
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 180 }}>
                    <svg viewBox="0 0 240 180" width="100%" height="100%" preserveAspectRatio="none">
                      <path d="M-10,90 C40,60 90,50 160,70 C200,80 230,90 260,105 L260,140 L-10,140 Z" fill="#A8C3D8" opacity="0.4" />
                      <path d="M-10,100 C40,85 70,88 110,100 C150,110 190,95 260,115 L260,140 L-10,140 Z" fill="#7DA2C0" opacity="0.6" />
                      <path d="M-10,115 C20,105 50,110 90,120 C130,128 170,115 260,130 L260,140 L-10,140 Z" fill="#4F799F" opacity="0.8" />
                      {/* Water boundary */}
                      <line x1="-10" y1="140" x2="250" y2="140" stroke="#7DA2C0" strokeWidth="1" opacity="0.5" />
                      {/* Reflection */}
                      <rect x="-10" y="141" width="270" height="40" fill="linear-gradient(180deg, #E2ECF5 0%, #FAF9F6 100%)" />
                      <ellipse cx="70" cy="150" rx="40" ry="0.5" fill="#FAF9F6" opacity="0.6" />
                      <ellipse cx="160" cy="160" rx="30" ry="0.5" fill="#FAF9F6" opacity="0.5" />
                    </svg>
                  </div>
                </div>
              )}
              {selectedWallpaper === 1 && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, border: '8px double rgba(255,215,0,0.15)', borderRadius: 12, margin: 10, pointerEvents: 'none' }} />
              )}
              {selectedWallpaper === 2 && (
                <div style={{ position: 'absolute', top: 0, right: 0, width: 100, height: 150, opacity: 0.12, pointerEvents: 'none' }}>
                  <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="#2C3E2B" strokeWidth="2.5">
                    <path d="M90,10 C70,25 50,45 40,75 M75,20 C60,25 45,35 30,50" />
                    <path d="M40,75 C30,70 15,72 5,80 C15,76 30,76 40,75 Z" fill="#2C3E2B" />
                    <path d="M30,50 C20,44 10,48 2,55 C10,51 22,51 30,50 Z" fill="#2C3E2B" />
                  </svg>
                </div>
              )}

              {/* Clock simulation */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: wallpapers[selectedWallpaper].fontColor, opacity: 0.8, fontFamily: 'sans-serif', zIndex: 2 }}>
                <span style={{ fontSize: '1.8rem', fontWeight: 600 }}>12:30</span>
                <span style={{ fontSize: '0.75rem' }}>Friday, June 5</span>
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
                textShadow: '1px 1px 4px rgba(0,0,0,0.05)',
                margin: 'auto 0',
                zIndex: 2
              }}>
                {data.fullName}
                <span style={{ fontSize: '1rem', fontFamily: 'sans-serif', opacity: 0.8, letterSpacing: '2px', marginTop: '8px' }}>
                  {pinyinList.join(' ')}
                </span>
              </div>

              {/* Decorative Icon only, no promotion text */}
              <div style={{ display: 'flex', alignItems: 'center', color: wallpapers[selectedWallpaper].fontColor, opacity: 0.5, fontSize: '1.25rem', zIndex: 2 }}>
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
            <a 
              href={`/api/wallpaper?name=${encodeURIComponent(data.fullName)}&pinyin=${encodeURIComponent(pinyinList.join(' '))}&style=${selectedWallpaper}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button size="sm">Download High-Res Mobile Wallpaper (PNG)</Button>
            </a>
          </div>
        )}

        {/* TAB 3: WRITING GUIDE */}
        {activeTab === 'strokes' && (
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '8px' }}>Interactive Writing & Stroke Order</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Click Play or Loop below each character to learn how to write your name stroke-by-stroke.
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
                      Character {index + 1}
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
          let hexagramName = "Qian (乾卦) - The Creative / Sky";
          let hexagramText = "Representing strong initiative, leadership, and steady progress. A noble person continuously strives for self-improvement.";
          if (yangPercentage === 50) {
            hexagramName = "Tai (泰卦) - Peace / Harmony";
            hexagramText = "The small departs and the great arrives. Heaven and Earth interact smoothly, symbolizing peace, prosperity, and spiritual balance.";
          } else if (yangPercentage < 50) {
            hexagramName = "Kun (坤卦) - The Receptive / Earth";
            hexagramText = "Representing tolerance, deep contemplation, and quiet strength. Earth's condition is receptive devotion.";
          } else if (yangPercentage > 60) {
            hexagramName = "Li (离卦) - The Clinging / Fire";
            hexagramText = "Representing radiance, passion, and rapid expansion. Intelligence shines through clarity and adaptation.";
          }

          // 2. Identify Wu Xing Interactions (Generating/Overcoming cycle)
          const elements = data.givenName.map(c => c.element);
          let interactionAnalysis = "";
          
          if (elements.length === 2) {
            const [e1, e2] = elements;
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
              interactionAnalysis = `The elements ${e1} and ${e2} share a Generating Relation (相生). This creates a harmonious flow where energy naturally feeds and multiplies, symbolizing continuous growth and smooth life pathways.`;
            } else if (isOvercoming) {
              interactionAnalysis = `The elements ${e1} and ${e2} form a Controlling Relation (相克). In traditional Chinese philosophy, this represents check-and-balance, signifying strong resilience, analytical focus, and the ability to overcome obstacles.`;
            } else {
              interactionAnalysis = `Both characters carry the '${e1}' element, concentrating the energy of this element. This provides exceptional depth, specialization, and stability in the corresponding aspects of life.`;
            }
          } else {
            interactionAnalysis = `Carrying the single element of '${elements[0] || 'wood'}', this name offers highly concentrated energy, granting clean direction, unwavering focus, and a direct path to personal goals.`;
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
                    ☯️ Yin-Yang & Five Elements (五行) Analysis
                  </h5>
                  <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: 600 }}>Name: {data.fullName}</span>
                </div>

                {/* Yin Yang Ratio */}
                <div style={{ marginBottom: '24px' }}>
                  <h6 style={{ fontSize: '1.05rem', margin: '0 0 10px 0', fontWeight: 700, color: '#111' }}>1. Yin & Yang Balance (阴阳平衡):</h6>
                  <div style={{ display: 'flex', height: '26px', borderRadius: '13px', overflow: 'hidden', border: '1px solid #ccc', marginBottom: '12px' }}>
                    <div style={{ width: `${yinPercentage}%`, background: '#111', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
                      Yin ({yinPercentage}%)
                    </div>
                    <div style={{ width: `${yangPercentage}%`, background: '#FAF9F6', color: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
                      Yang ({yangPercentage}%)
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#555', lineHeight: 1.5 }}>
                    {yangPercentage === 50 ? (
                      "Perfect Equilibrium: The active (Yang) and receptive (Yin) energy structures are flawlessly balanced, offering great adaptability and inner tranquility."
                    ) : yangPercentage > 50 ? (
                      "Active Radiance (Yang Dominant): The layout shows vibrant, outward-looking energetic patterns, representing optimism, communication, and clear ambition."
                    ) : (
                      "Quiet Introspection (Yin Dominant): The energy pattern favors depth, intellect, and profound inner strength, representing strategic focus and thoughtful wisdom."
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
                      {/* Qian (乾 - 6 solid lines), Kun (坤 - 6 open lines), Tai (泰 - 3 open, 3 solid), Li (离 - solid, open, solid x2) */}
                      <g stroke="#D32F2F" strokeWidth="2.5" strokeLinecap="round">
                        {hexagramName.includes("Qian") && (
                          <g>
                            <line x1="20" y1="110" x2="100" y2="110" />
                            <line x1="20" y1="102" x2="100" y2="102" />
                            <line x1="20" y1="94" x2="100" y2="94" />
                          </g>
                        )}
                        {hexagramName.includes("Kun") && (
                          <g opacity="0.8">
                            {/* Open Yin lines (gap in the middle) */}
                            <line x1="20" y1="110" x2="55" y2="110" /> <line x1="65" y1="110" x2="100" y2="110" />
                            <line x1="20" y1="102" x2="55" y2="102" /> <line x1="65" y1="102" x2="100" y2="102" />
                            <line x1="20" y1="94" x2="55" y2="94" /> <line x1="65" y1="94" x2="100" y2="94" />
                          </g>
                        )}
                        {hexagramName.includes("Tai") && (
                          <g>
                            {/* Lower 3 Yang solid, Upper 3 Yin open */}
                            <line x1="20" y1="110" x2="100" y2="110" />
                            <line x1="20" y1="102" x2="100" y2="102" />
                            <line x1="20" y1="94" x2="100" y2="94" />
                          </g>
                        )}
                        {hexagramName.includes("Li") && (
                          <g>
                            <line x1="20" y1="110" x2="100" y2="110" />
                            <line x1="20" y1="102" x2="55" y2="102" /> <line x1="65" y1="102" x2="100" y2="102" />
                            <line x1="20" y1="94" x2="100" y2="94" />
                          </g>
                        )}
                      </g>
                    </svg>
                    <span style={{ fontSize: '0.65rem', fontWeight: 'bold', color: '#D32F2F', marginTop: '6px' }}>卦象 Trigram</span>
                  </div>

                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <h6 style={{ fontSize: '1rem', margin: '0 0 6px 0', fontWeight: 700, color: '#D32F2F' }}>
                      📖 I Ching Reading (易经卦象): {hexagramName}
                    </h6>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#444', lineHeight: 1.5, fontStyle: 'italic' }}>
                      "{hexagramText}"
                    </p>
                  </div>
                </div>

                {/* Wu Xing breakdown */}
                <div style={{ marginBottom: '24px' }}>
                  <h6 style={{ fontSize: '1.05rem', margin: '0 0 12px 0', fontWeight: 700, color: '#111' }}>2. Five Elements Profile (五行属性):</h6>
                  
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
                        <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '4px' }}>Character {index + 1}</div>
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
                          {char.element}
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
                      <text x="100" y="12" fontSize="8" textAnchor="middle" fill="#888">Wood</text>

                      {/* Fire */}
                      <circle cx="176" cy="75" r="14" fill={elements.includes('fire') ? 'var(--element-fire)' : '#FFF'} stroke={elements.includes('fire') ? '#FFF' : '#8E8D8A'} strokeWidth="2" />
                      <text x="176" y="79" fontSize="10" fontWeight="bold" textAnchor="middle" fill={elements.includes('fire') ? '#FFF' : '#333'}>火</text>
                      <text x="202" y="78" fontSize="8" textAnchor="middle" fill="#888">Fire</text>

                      {/* Earth */}
                      <circle cx="147" cy="155" r="14" fill={elements.includes('earth') ? 'var(--element-earth)' : '#FFF'} stroke={elements.includes('earth') ? '#FFF' : '#8E8D8A'} strokeWidth="2" />
                      <text x="147" y="159" fontSize="10" fontWeight="bold" textAnchor="middle" fill={elements.includes('earth') ? '#FFF' : '#333'}>土</text>
                      <text x="165" y="172" fontSize="8" textAnchor="middle" fill="#888">Earth</text>

                      {/* Metal */}
                      <circle cx="53" cy="155" r="14" fill={elements.includes('metal') ? 'var(--element-metal)' : '#FFF'} stroke={elements.includes('metal') ? '#FFF' : '#8E8D8A'} strokeWidth="2" />
                      <text x="53" y="159" fontSize="10" fontWeight="bold" textAnchor="middle" fill={elements.includes('metal') ? '#FFF' : '#333'}>金</text>
                      <text x="35" y="172" fontSize="8" textAnchor="middle" fill="#888">Metal</text>

                      {/* Water */}
                      <circle cx="24" cy="75" r="14" fill={elements.includes('water') ? 'var(--element-water)' : '#FFF'} stroke={elements.includes('water') ? '#FFF' : '#8E8D8A'} strokeWidth="2" />
                      <text x="24" y="79" fontSize="10" fontWeight="bold" textAnchor="middle" fill={elements.includes('water') ? '#FFF' : '#333'}>水</text>
                      <text x="-2" y="78" fontSize="8" textAnchor="middle" fill="#888">Water</text>
                    </svg>
                    <span style={{ fontSize: '0.75rem', color: '#888', marginTop: '12px' }}>* Red line indicates the unique energy connection in your name</span>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#555', lineHeight: 1.5 }}>
                    <strong>Energy Flow:</strong> {interactionAnalysis}
                  </p>
                </div>

                {/* Weekly Horoscope Forecast */}
                <div style={{ borderTop: '1px dashed #E0E0E0', paddingTop: '16px', marginBottom: '16px' }}>
                  <h6 style={{ fontSize: '1.05rem', margin: '0 0 12px 0', fontWeight: 700, color: '#111' }}>🔮 Weekly Fortune Forecast (未来一周运势):</h6>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', textAlign: 'center', marginBottom: '12px' }}>
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
                      // Generate a stable score (out of 5 stars) based on day index and element codes
                      const seed = (strokeSum + i) % 3;
                      const stars = seed === 0 ? "★★★★★" : seed === 1 ? "★★★★☆" : "★★★☆☆";
                      const statusColor = seed === 0 ? '#4CAF50' : seed === 1 ? '#FF9800' : '#2196F3';
                      
                      return (
                        <div key={i} style={{ padding: '8px 4px', background: '#FFF', border: '1px solid #EAEAEA', borderRadius: '4px' }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#555', marginBottom: '4px' }}>{day}</div>
                          <div style={{ fontSize: '0.7rem', color: statusColor, fontWeight: 700 }}>
                            {seed === 0 ? "Peak" : seed === 1 ? "Smooth" : "Stable"}
                          </div>
                          <div style={{ fontSize: '0.55rem', color: '#FFD700', marginTop: '2px', letterSpacing: '-0.5px' }}>{stars}</div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#555', lineHeight: 1.5 }}>
                    <strong>Weekly Guidance:</strong> This week, your name elements indicate a highly harmonious transition on **Monday and Thursday**. Focus on launching creative plans on these peak energy days. Keep your emotions grounded during the weekend to balance out the dynamic flows.
                  </p>
                </div>

                {/* Cultural Advice */}
                <div style={{ borderTop: '1px dashed #E0E0E0', paddingTop: '16px' }}>
                  <h6 style={{ fontSize: '1rem', margin: '0 0 6px 0', fontWeight: 700, color: '#111' }}>💡 Character Harmonizer Advice (运势调节):</h6>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#666', lineHeight: 1.5 }}>
                    To enhance the auspicious flow of this name, wearing accessories reflecting the elements or cultivating attributes of **{data.givenName.map(c => c.element).join(' & ')}** (such as mindfulness for Water, action for Fire, or patience for Earth) is highly recommended.
                  </p>
                </div>
              </div>

            </div>
          );
        })()}

        {/* TAB 5: ZODIAC CALCULATOR */}
        {activeTab === 'zodiac' && (() => {
          const zodiacs = [
            { name: "鼠", eng: "Rat", element: "Water", desc: "Resourceful, versatile, kind, and smart.", compatibility: "Ox, Dragon, Monkey" },
            { name: "牛", eng: "Ox", element: "Earth", desc: "Diligent, dependable, strong, and determined.", compatibility: "Rat, Snake, Rooster" },
            { name: "虎", eng: "Tiger", element: "Wood", desc: "Brave, confident, competitive, and charming.", compatibility: "Horse, Dog, Pig" },
            { name: "兔", eng: "Rabbit", element: "Wood", desc: "Quiet, elegant, kind, and responsible.", compatibility: "Sheep, Monkey, Dog, Pig" },
            { name: "龙", eng: "Dragon", element: "Earth", desc: "Confident, intelligent, enthusiastic, and powerful.", compatibility: "Rat, Monkey, Rooster" },
            { name: "蛇", eng: "Snake", element: "Fire", desc: "Enigmatic, intelligent, wise, and intuitive.", compatibility: "Ox, Rooster" },
            { name: "马", eng: "Horse", element: "Fire", desc: "Animated, active, energetic, and optimistic.", compatibility: "Tiger, Goat, Dog" },
            { name: "羊", eng: "Goat", element: "Earth", desc: "Gentle, calm, empathetic, and creative.", compatibility: "Rabbit, Horse, Pig" },
            { name: "猴", eng: "Monkey", element: "Metal", desc: "Sharp, smart, curious, and mischievous.", compatibility: "Rat, Dragon, Snake" },
            { name: "鸡", eng: "Rooster", element: "Metal", desc: "Observant, hardworking, courageous, and talented.", compatibility: "Ox, Dragon, Snake" },
            { name: "狗", eng: "Dog", element: "Earth", desc: "Loyal, honest, amiable, and prudent.", compatibility: "Tiger, Rabbit, Horse" },
            { name: "猪", eng: "Pig", element: "Water", desc: "Compassionate, generous, diligent, and noble.", compatibility: "Tiger, Rabbit, Goat" }
          ];

          const calculateZodiac = () => {
            const yearNum = parseInt(birthYear, 10);
            if (isNaN(yearNum) || yearNum < 1900) return;
            // The Chinese Zodiac cycle corresponds to: (Year - 4) % 12
            // 1900 is the Year of the Rat (index 0 in our list if mapped correctly)
            // Rat is at index 0, Ox 1, etc.
            // 1900 % 12 = 4. Index of Rat = (1900 - 1900 + 12 * X) % 12
            const index = (yearNum - 1900) % 12;
            const res = zodiacs[index >= 0 ? index : index + 12];
            setZodiacResult({
              zodiac: res.name,
              english: res.eng,
              element: res.element,
              personality: res.desc,
              compatibility: res.compatibility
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
                  🐉 Personal Zodiac (生肖) Matcher
                </h5>
                <p style={{ fontSize: '0.9rem', color: '#666', textAlign: 'center', marginBottom: '24px', lineHeight: 1.5 }}>
                  Enter your birth date to unlock your Chinese Zodiac animal, natural element, and find name compatibility.
                </p>

                {/* Date Input selectors */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#555' }}>Year</label>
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
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#555' }}>Month</label>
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
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#555' }}>Day</label>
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
                    Calculate Zodiac Profile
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
                          Zodiac: {zodiacResult.english} ({zodiacResult.zodiac})
                        </span>
                        <span style={{ fontSize: '0.9rem', color: '#666' }}>
                          Natural Element: <strong>{zodiacResult.element}</strong>
                        </span>
                      </div>
                    </div>

                    <div style={{ width: '100%', background: 'rgba(0,0,0,0.02)', padding: '16px', borderRadius: '6px', fontSize: '0.9rem', lineHeight: 1.5 }}>
                      <div style={{ marginBottom: '8px' }}>
                        <strong>Character Profile:</strong> {zodiacResult.personality}
                      </div>
                      <div>
                        <strong>Harmonious Matches:</strong> {zodiacResult.compatibility}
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
                      <strong>Name Compatibility Index:</strong> High. Your Chinese name "{data.fullName}" elements and virtues align gracefully with the attributes of the {zodiacResult.english}, fostering balance and auspicious pathways.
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
