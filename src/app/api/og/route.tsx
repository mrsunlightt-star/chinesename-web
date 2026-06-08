import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    
    // Get details from URL params
    const name = searchParams.get('name') || '姓名';
    const pinyin = searchParams.get('pinyin') || 'xìng míng';
    const meaning = searchParams.get('meaning') || 'A beautiful Chinese name';
    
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

    // 2. Fetch standard Sans-serif Font (Inter) for logo, pinyin, meaning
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

    const imageOptions: any = {
      width: 1200,
      height: 630,
    };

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
    
    if (fontsList.length > 0) {
      imageOptions.fonts = fontsList;
    }

    const sansFontFamily = sansFontData ? 'Inter' : 'sans-serif';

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
            backgroundColor: '#FAF9F6', // Off-white premium paper background
            backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(211, 47, 47, 0.02) 2%, transparent 0%)',
            backgroundSize: '100px 100px',
            border: '20px solid #D32F2F', // Traditional double frame
            position: 'relative',
            fontFamily: sansFontFamily,
          }}
        >
          {/* Top-Left Logo with "中国" Seal Script */}
          <div style={{ position: 'absolute', top: 40, left: 40, display: 'flex', alignItems: 'center' }}>
            <div style={{
              width: '18px',
              height: '32px',
              border: '1.5px solid #D32F2F',
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '8px',
              backgroundColor: 'transparent',
            }}>
              <svg viewBox="0 0 40 80" width="12" height="24" fill="none" stroke="#D32F2F" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
                {/* 中 */}
                <path d="M20 6v28" />
                <path d="M12 13c0-4 4-5 8-5s8 1 8 5v12c0 4-4 5-8 5s-8-1-8-5V13z" />
                
                {/* 國 */}
                <path d="M9 44c0-3 3-4 11-4s11 1 11 4v26c0 3-3 4-11 4S9 73 9 70V44z" />
                <path d="M14 49h12" />
                <path d="M14 57h12" />
                <path d="M20 46v22" />
                <path d="M14 65h12" />
              </svg>
            </div>
            <span style={{ fontSize: 24, color: '#D32F2F', fontWeight: 'bold', fontFamily: sansFontFamily }}>ChineseName</span>
          </div>

          {/* Bottom-Right Stamp with "中国" Seal Script */}
          <div style={{
            position: 'absolute',
            bottom: 40,
            right: 40,
            width: '32px',
            height: '58px',
            border: '2.5px solid #D32F2F',
            borderRadius: '3px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'transparent',
          }}>
            <svg viewBox="0 0 40 80" width="24" height="48" fill="none" stroke="#D32F2F" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
              {/* 中 */}
              <path d="M20 6v28" />
              <path d="M12 13c0-4 4-5 8-5s8 1 8 5v12c0 4-4 5-8 5s-8-1-8-5V13z" />
              
              {/* 國 */}
              <path d="M9 44c0-3 3-4 11-4s11 1 11 4v26c0 3-3 4-11 4S9 73 9 70V44z" />
              <path d="M14 49h12" />
              <path d="M14 57h12" />
              <path d="M20 46v22" />
              <path d="M14 65h12" />
            </svg>
          </div>
          
          {/* Main Name & Meaning Content */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: 50 }}>
            {/* The Calligraphy Name - ONLY element using Zhi Mang Xing */}
            <div style={{
              fontSize: 130,
              color: '#111111',
              marginBottom: 20,
              lineHeight: 1.1,
              letterSpacing: '10px',
              fontFamily: fontData ? 'Zhi Mang Xing' : 'serif',
            }}>
              {name}
            </div>
            
            {/* Pinyin (Sans-serif) */}
            <div style={{
              fontSize: 38,
              color: '#D32F2F',
              marginBottom: 24,
              fontFamily: sansFontFamily,
              fontWeight: 700,
            }}>
              {pinyin}
            </div>
            
            {/* Meaning Story (Sans-serif) */}
            <div style={{
              fontSize: 24,
              color: '#424242',
              maxWidth: '75%',
              textAlign: 'center',
              lineHeight: 1.6,
              fontFamily: sansFontFamily,
            }}>
              {meaning}
            </div>
          </div>
        </div>
      ),
      imageOptions
    );
  } catch (e: any) {
    console.log(`${e.message}`);
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
