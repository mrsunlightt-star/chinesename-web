import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    
    const name = searchParams.get('name') || '';
    const pinyin = searchParams.get('pinyin') || '';
    const styleIndex = parseInt(searchParams.get('style') || '0', 10);
    
    // 1. Fetch Local Calligraphy Font (Zhi Mang Xing)
    let fontData: ArrayBuffer | null = null;
    try {
      const fontUrl = new URL('../../../../public/fonts/zhi-mang-xing.woff', import.meta.url);
      const fontResponse = await fetch(fontUrl);
      fontData = await fontResponse.arrayBuffer();
    } catch (fontError) {
      console.error('Failed to load local calligraphy font:', fontError);
    }

    // 2. Fetch Local standard Sans-serif Font (Roboto Latin) for logo, pinyin
    let sansFontData: ArrayBuffer | null = null;
    try {
      const sansFontUrl = new URL('../../../../public/fonts/roboto-latin.woff', import.meta.url);
      const sansFontResponse = await fetch(sansFontUrl);
      sansFontData = await sansFontResponse.arrayBuffer();
    } catch (sansError) {
      console.error('Failed to load local sans-serif font:', sansError);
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
        name: 'Inter', // Maintain the same name mapping used down in CSS fontFamily references
        data: sansFontData,
        style: 'normal',
      });
    }

    const imageOptions: any = {
      width: 1080,
      height: 1920,
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
        'CDN-Cache-Control': 'max-age=31536000',
      }
    };
    if (fontsList.length > 0) {
      imageOptions.fonts = fontsList;
    }

    const sansFontFamily = sansFontData ? 'Inter' : 'sans-serif';

    // Style configs matching public wallpaper preview themes
    const styles = [
      {
        name: 'Road Mist (松林雪山)',
        bgImage: '/images/wallpapers/wp_road.jpg',
        fontColor: '#FFFFFF',
        pinyinColor: '#FAF9F6',
        isDark: true
      },
      {
        name: 'Watercolor Blue (蓝色水彩)',
        bgImage: '/images/wallpapers/wp_watercolor.jpg',
        fontColor: '#000000',
        pinyinColor: '#333333',
        isDark: false
      },
      {
        name: 'Boat in Mist (晨雾小舟)',
        bgImage: '/images/wallpapers/wp_boat.jpg',
        fontColor: '#000000',
        pinyinColor: '#333333',
        isDark: false
      },
      {
        name: 'Panda Forest (大熊猫)',
        bgImage: '/images/wallpapers/wp_panda.jpg',
        fontColor: '#FFFFFF',
        pinyinColor: '#FAF9F6',
        isDark: true
      },
      {
        name: 'Lake & Mountain (草屋翠山)',
        bgImage: '/images/wallpapers/wp_lake.jpg',
        fontColor: '#000000',
        pinyinColor: '#333333',
        isDark: false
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
            background: '#FAF9F6',
            position: 'relative',
          }}
        >
          {/* Background Image */}
          <img
            src={`${req.nextUrl.origin}${currentStyle.bgImage}`}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '1080px',
              height: '1920px',
              objectFit: 'cover',
            }}
          />

          {/* Main vertical Calligraphy Name */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            zIndex: 10,
            position: 'relative'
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
              position: 'relative',
              textShadow: currentStyle.isDark 
                ? '0 6px 20px rgba(0,0,0,0.65), 0 3px 6px rgba(0,0,0,0.45)' 
                : '0 3px 8px rgba(255,255,255,0.95), 0 2px 2px rgba(255,255,255,0.85)',
            }}>
              {name.split('').map((char, index) => (
                <span key={index}>{char}</span>
              ))}

              {/* "中国" 古篆朱砂印章 */}
              <div style={{
                position: 'absolute',
                bottom: -20,
                right: -95,
                width: 68,
                height: 120,
                backgroundColor: '#D32F2F',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                padding: '6px',
                boxSizing: 'border-box'
              }}>
                <svg viewBox="0 0 40 80" width="46" height="92">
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
            </div>
            
            {/* Pinyin */}
            <div style={{
              fontSize: 42,
              color: currentStyle.pinyinColor,
              fontFamily: sansFontFamily,
              fontWeight: 700,
              letterSpacing: '3px',
              textTransform: 'capitalize',
              textShadow: currentStyle.isDark 
                ? '0 3px 10px rgba(0,0,0,0.7)' 
                : '0 2px 5px rgba(255,255,255,0.95)',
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
