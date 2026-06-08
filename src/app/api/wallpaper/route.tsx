import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    
    const name = searchParams.get('name') || '';
    const pinyin = searchParams.get('pinyin') || '';
    const styleIndex = parseInt(searchParams.get('style') || '0', 10);
    
    // 1. Fetch Calligraphy Font (Zhi Mang Xing)
    let fontData: ArrayBuffer | null = null;
    try {
      const fontResponse = await fetch(
        'https://fonts.googleapis.com/css2?family=Zhi+Mang+Xing&display=swap',
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 8_0 like Mac OS X) AppleWebKit/600.1.4 (KHTML, like Gecko) Version/8.0 Mobile/12A4345d Safari/600.1.4',
          },
        }
      );
      const css = await fontResponse.text();
      const fontUrlMatch = css.match(/url\((https:\/\/fonts\.gstatic\.com\/.*?)\)/);
      if (fontUrlMatch && fontUrlMatch[1]) {
        const fontFileResponse = await fetch(fontUrlMatch[1]);
        fontData = await fontFileResponse.arrayBuffer();
      }
    } catch (fontError) {
      console.error('Failed to load calligraphy font:', fontError);
    }

    // 2. Fetch standard Sans-serif Font (Inter) for logo, pinyin
    let sansFontData: ArrayBuffer | null = null;
    try {
      const sansFontResponse = await fetch(
        'https://fonts.googleapis.com/css2?family=Inter:wght@500;700&display=swap',
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 8_0 like Mac OS X) AppleWebKit/600.1.4 (KHTML, like Gecko) Version/8.0 Mobile/12A4345d Safari/600.1.4',
          },
        }
      );
      const css = await sansFontResponse.text();
      const fontUrlMatch = css.match(/url\((https:\/\/fonts\.gstatic\.com\/.*?)\)/);
      if (fontUrlMatch && fontUrlMatch[1]) {
        const fontFileResponse = await fetch(fontUrlMatch[1]);
        sansFontData = await fontFileResponse.arrayBuffer();
      }
    } catch (sansError) {
      console.error('Failed to load sans-serif font:', sansError);
    }

    const fontsList: any[] = [];
    if (fontData) {
      fontsList.push({
        name: 'Zhi Mang Xing',
        data: fontData,
        style: 'normal',
      });
    }
    if (sansFontData) {
      fontsList.push({
        name: 'Inter',
        data: sansFontData,
        style: 'normal',
      });
    }

    const imageOptions: any = {
      width: 1080,
      height: 1920,
    };
    if (fontsList.length > 0) {
      imageOptions.fonts = fontsList;
    }

    const sansFontFamily = sansFontData ? 'Inter' : 'sans-serif';

    // Style configs matching public wallpaper preview themes
    const styles = [
      {
        // Style 0: Ink Landscape (水墨山水)
        bg: '#F0F4F8',
        bgGradient: 'linear-gradient(180deg, #FAF9F6 0%, #E2ECF5 50%, #FAF9F6 100%)',
        fontColor: '#1A2A3A',
        pinyinColor: '#3A506B',
        // High-fidelity vector recreation of the provided mist-shrouded landscape
        decorations: (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%', position: 'absolute', top: 0, left: 0 }}>
            {/* Flying birds and misty sun in the upper half */}
            <div style={{ display: 'flex', position: 'absolute', top: 400, left: '20%', right: '20%', height: 180, opacity: 0.85 }}>
              <svg viewBox="0 0 500 150" width="100%" height="100%">
                {/* Soft cinnabar sun */}
                <circle cx="340" cy="50" r="28" fill="#D32F2F" opacity="0.65" style={{ filter: 'blur(3px)' }} />
                
                {/* Flocks of flying birds (V-shaped traditional silhouettes) */}
                <g fill="none" stroke="#3A506B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
                  {/* Left flock */}
                  <path d="M50,80 Q55,75 60,82 Q65,75 70,80" />
                  <path d="M80,72 Q84,68 88,74 Q92,68 96,72" />
                  <path d="M110,65 Q113,62 116,67 Q119,62 122,65" strokeWidth="1.5" />
                  <path d="M135,70 Q138,67 141,72 Q144,67 147,70" strokeWidth="1.5" />
                  
                  {/* Right flock extending towards the sun */}
                  <path d="M170,85 Q174,80 178,86 Q182,80 186,85" strokeWidth="1.5" />
                  <path d="M200,90 Q203,86 206,91 Q209,86 212,90" strokeWidth="1.2" />
                  <path d="M230,95 Q232,92 234,96 Q236,92 238,95" strokeWidth="1" />
                  <path d="M255,102 Q257,99 259,103 Q261,99 263,102" strokeWidth="0.8" />
                  <path d="M280,105 Q282,102 284,106 Q286,102 288,105" strokeWidth="0.8" />
                </g>
              </svg>
            </div>

            {/* Misty Ink Mountains & Water reflection in the lower half */}
            <div style={{ display: 'flex', position: 'absolute', bottom: 0, left: 0, right: 0, height: 950, opacity: 0.8 }}>
              <svg viewBox="0 0 1080 950" width="100%" height="100%" preserveAspectRatio="none">
                <defs>
                  {/* Soft gradients for misty depth */}
                  <linearGradient id="mountain1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A8C3D8" stopOpacity="0.4" />
                    <stop offset="60%" stopColor="#E2ECF5" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#FAF9F6" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="mountain2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7DA2C0" stopOpacity="0.6" />
                    <stop offset="70%" stopColor="#A8C3D8" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#FAF9F6" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="mountain3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F799F" stopOpacity="0.75" />
                    <stop offset="80%" stopColor="#7DA2C0" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#E2ECF5" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="reflection" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E2ECF5" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FAF9F6" stopOpacity="1" />
                  </linearGradient>
                </defs>

                {/* Layer 1: Distant Misty Mountain Peak */}
                <path d="M-50,450 C200,320 400,280 750,390 C900,440 1050,490 1150,540 L1150,700 L-50,700 Z" fill="url(#mountain1)" />

                {/* Layer 2: Mid-distance Ridges with tree silhouette suggestion */}
                <path d="M-50,500 C150,420 300,430 500,480 C680,520 850,450 1150,560 L1150,700 L-50,700 Z" fill="url(#mountain2)" />

                {/* Layer 3: Near Mountain & Foreshore */}
                <path d="M-50,580 C100,530 250,550 420,600 C600,640 800,580 1150,650 L1150,700 L-50,700 Z" fill="url(#mountain3)" />

                {/* Water Line Boundary (Shoreline) */}
                <line x1="-50" y1="700" x2="1150" y2="700" stroke="#7DA2C0" strokeWidth="1.5" opacity="0.5" />

                {/* Water Reflection Zone */}
                <rect x="-50" y="701" width="1200" height="260" fill="url(#reflection)" />

                {/* Subtle inverted reflections of the mountains */}
                <path d="M-50,820 C100,870 250,850 420,800 C600,760 800,820 1150,750 L1150,701 L-50,701 Z" fill="#7DA2C0" opacity="0.08" />
                <path d="M-50,900 C150,980 300,970 500,920 C680,880 850,950 1150,840 L1150,701 L-50,701 Z" fill="#A8C3D8" opacity="0.05" />

                {/* Soft horizontal ripples across the lake */}
                <ellipse cx="300" cy="740" rx="200" ry="1.5" fill="#FAF9F6" opacity="0.6" />
                <ellipse cx="750" cy="770" rx="140" ry="1" fill="#FAF9F6" opacity="0.5" />
                <ellipse cx="500" cy="820" rx="280" ry="2" fill="#FAF9F6" opacity="0.4" />
                <ellipse cx="200" cy="860" rx="90" ry="1" fill="#FAF9F6" opacity="0.5" />
              </svg>
            </div>
          </div>
        )
      },
      {
        // Style 1: Red Cinnabar (金砂朱砂)
        bg: '#D32F2F',
        bgGradient: 'linear-gradient(135deg, #D32F2F 0%, #8E1B1B 100%)',
        fontColor: '#FAF9F6',
        pinyinColor: '#FFD700', // Imperial Gold pinyin
        // Elegant golden cloud vectors or frame lines
        decorations: (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%', position: 'absolute', top: 0, left: 0, padding: 50, boxSizing: 'border-box' }}>
            {/* Double golden border frame */}
            <div style={{ display: 'flex', height: '100%', width: '100%', border: '4px double rgba(255,215,0,0.3)', borderRadius: 12 }} />
            {/* Subtle cinnabar golden dust spots */}
            <div style={{ display: 'flex', position: 'absolute', top: 100, left: 100, width: 6, height: 6, borderRadius: '50%', backgroundColor: 'rgba(255,215,0,0.4)' }} />
            <div style={{ display: 'flex', position: 'absolute', top: 250, right: 150, width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(255,215,0,0.3)' }} />
            <div style={{ display: 'flex', position: 'absolute', bottom: 300, left: 200, width: 5, height: 5, borderRadius: '50%', backgroundColor: 'rgba(255,215,0,0.4)' }} />
          </div>
        )
      },
      {
        // Style 2: Scholarly Silk (宣本竹叶)
        bg: '#FCFAF2',
        bgGradient: 'linear-gradient(180deg, #FCFAF2 0%, #EFEBE0 100%)',
        fontColor: '#2C3E2B',
        pinyinColor: '#556B2F',
        // Bamboo leaves silhouette or vector branch
        decorations: (
          <div style={{ display: 'flex', position: 'absolute', top: 0, right: 0, width: 350, height: 450, opacity: 0.15 }}>
            <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="#2C3E2B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {/* Simplified Bamboo Branch and Leaves */}
              <path d="M90,10 C70,25 50,45 40,75" />
              <path d="M75,20 C60,25 45,35 30,50" />
              {/* Leaves */}
              <path d="M40,75 C30,70 15,72 5,80 C15,76 30,76 40,75 Z" fill="#2C3E2B" />
              <path d="M30,50 C20,44 10,48 2,55 C10,51 22,51 30,50 Z" fill="#2C3E2B" />
              <path d="M55,35 C42,28 35,32 25,40 C35,36 48,36 55,35 Z" fill="#2C3E2B" />
            </svg>
          </div>
        )
      }
    ];

    const currentStyle = styles[styleIndex] || styles[0];

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: currentStyle.bg,
            backgroundImage: currentStyle.bgGradient,
            position: 'relative',
          }}
        >
          {/* Theme decorations */}
          {currentStyle.decorations}


          
          {/* Main vertical Calligraphy Name */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            zIndex: 10
          }}>
            <div style={{
              fontSize: 160,
              color: currentStyle.fontColor,
              marginBottom: 40,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              lineHeight: 1.25,
              letterSpacing: '8px',
              fontFamily: fontData ? 'Zhi Mang Xing' : 'serif',
            }}>
              {name.split('').map((char, index) => (
                <span key={index}>{char}</span>
              ))}
            </div>
            
            {/* Pinyin */}
            <div style={{
              fontSize: 42,
              color: currentStyle.pinyinColor,
              fontFamily: sansFontFamily,
              fontWeight: 700,
              letterSpacing: '3px',
              textTransform: 'capitalize'
            }}>
              {pinyin}
            </div>
          </div>
        </div>
      ),
      imageOptions
    );
  } catch (e: any) {
    console.log(`${e.message}`);
    return new Response(`Failed to generate the wallpaper`, {
      status: 500,
    });
  }
}
