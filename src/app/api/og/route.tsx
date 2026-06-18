import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    
    // 从 URL 参数中提取数据
    const name = searchParams.get('name') || '姓名';
    const pinyin = searchParams.get('pinyin') || 'xìng míng';
    const meaning = searchParams.get('meaning') || 'A beautiful Chinese name';
    
    // 1. 加载书法字体 (Zhi Mang Xing) - 优先从本地加载
    let fontData: ArrayBuffer | null = null;
    try {
      const localFontUrl = new URL('./fonts/zhi-mang-xing.woff', import.meta.url);
      const localFontResponse = await fetch(localFontUrl);
      if (localFontResponse.ok) {
        fontData = await localFontResponse.arrayBuffer();
      } else {
        throw new Error('Local font status: ' + localFontResponse.status);
      }
    } catch (localFontError) {
      console.warn('Failed to load local calligraphy font:', localFontError);
    }

    // 2. 加载西文主字体 Inter (Latin) - 与网站保持一致
    let interLatinData: ArrayBuffer | null = null;
    try {
      const localUrl = new URL('./fonts/inter-latin.woff', import.meta.url);
      const resp = await fetch(localUrl);
      if (resp.ok) {
        interLatinData = await resp.arrayBuffer();
      }
    } catch (e) {
      console.warn('Failed to load local Inter-Latin:', e);
    }

    // 3. 加载西文扩展字体 Inter (Latin-Ext) - 支持拼音声调符号
    let interLatinExtData: ArrayBuffer | null = null;
    try {
      const localUrl = new URL('./fonts/inter-latin-ext.woff', import.meta.url);
      const resp = await fetch(localUrl);
      if (resp.ok) {
        interLatinExtData = await resp.arrayBuffer();
      }
    } catch (e) {
      console.warn('Failed to load local Inter-Latin-Ext:', e);
    }

    const imageOptions: any = {
      width: 800,
      height: 420,
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
        'CDN-Cache-Control': 'max-age=31536000',
      }
    };

    const fontsList: any[] = [];
    if (fontData) {
      fontsList.push({ name: 'Zhi Mang Xing', data: fontData, style: 'normal' });
    }
    if (interLatinData) {
      fontsList.push({ name: 'Inter', data: interLatinData, style: 'normal' });
    }
    if (interLatinExtData) {
      // 注册为独立名称，避免 Satori 无法合并多子集
      fontsList.push({ name: 'InterExt', data: interLatinExtData, style: 'normal' });
    }
    
    if (fontsList.length > 0) {
      imageOptions.fonts = fontsList;
    }

    // 拼音使用 InterExt（支持声调），其他文字使用 Inter
    const sansFontFamily = interLatinData ? 'Inter' : 'sans-serif';
    const pinyinFontFamily = interLatinExtData ? 'InterExt' : sansFontFamily;

    // 卷轴轴杆公用样式
    const rodStyle: any = {
      width: '16px',
      alignSelf: 'stretch',
      background: 'linear-gradient(to right, #3d1b18, #5a2520 25%, #8c3b32 50%, #5a2520 75%, #3d1b18)',
      borderRadius: '3px',
      boxShadow: '2px 0 8px rgba(0,0,0,0.35), -2px 0 8px rgba(0,0,0,0.35)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexShrink: 0,
    };

    // 轴头金色旋钮公用样式
    const knobStyle: any = {
      width: '22px',
      height: '12px',
      borderRadius: '4px',
      background: 'linear-gradient(to bottom, #ffd700, #b8860b 50%, #ffd700)',
      boxShadow: '0 2px 4px rgba(0,0,0,0.4)',
      flexShrink: 0,
    };

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#e3ded5',
            backgroundImage: 'radial-gradient(circle, #f5f2eb 0%, #d8d3c5 100%)',
            padding: '30px 20px',
            position: 'relative',
            fontFamily: sansFontFamily,
          }}
        >
          {/* 卷轴整体容器 - 使用 flex row 确保左右轴杆完全对称 */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '760px',
              height: '330px',
              alignItems: 'stretch',
              position: 'relative',
            }}
          >
            {/* 左侧卷轴轴杆 */}
            <div style={rodStyle}>
              <div style={knobStyle} />
              <div style={knobStyle} />
            </div>

            {/* 卷轴纸张 */}
            <div
              style={{
                flex: 1,
                margin: '8px 0',
                backgroundColor: '#faf7f0',
                backgroundImage: 'radial-gradient(circle at 50% 50%, #fdfcf9 0%, #f5f0e1 100%)',
                borderTop: '12px solid #8e2a2a',
                borderBottom: '12px solid #8e2a2a',
                boxShadow: '0 8px 20px rgba(0,0,0,0.18)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* 顶部金色边线 */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  backgroundColor: '#d4af37',
                }}
              />
              {/* 底部金色边线 */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  backgroundColor: '#d4af37',
                }}
              />

              {/* 祥云水印背景 */}
              <svg
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '130px',
                  height: '130px',
                  opacity: 0.03,
                  color: '#8e2a2a',
                }}
                viewBox="0 0 100 100"
                fill="currentColor"
              >
                <path d="M 50,20 C 58.3,20 65,26.7 65,35 C 65,41.2 61.2,46.5 55.8,48.7 C 58,50 59.5,52.3 59.5,55 C 59.5,59.1 56.1,62.5 52,62.5 C 51.1,62.5 50.3,62.3 49.5,62 C 48.7,62.3 47.9,62.5 47,62.5 C 42.9,62.5 39.5,59.1 39.5,55 C 39.5,52.3 41,50 43.2,48.7 C 37.8,46.5 34,41.2 34,35 C 34,26.7 40.7,20 50,20 Z" />
              </svg>

              {/* 主体内容 */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                  paddingTop: '8px',
                }}
              >
                {/* 书法名字 */}
                <div
                  style={{
                    fontSize: 68,
                    color: '#1c1c1c',
                    marginBottom: 6,
                    lineHeight: 1.1,
                    letterSpacing: '10px',
                    fontFamily: fontData ? 'Zhi Mang Xing' : 'serif',
                  }}
                >
                  {name}
                </div>

                {/* 拼音 - 使用 InterExt 支持声调 */}
                <div
                  style={{
                    fontSize: 20,
                    color: '#D32F2F',
                    marginBottom: 10,
                    fontFamily: pinyinFontFamily,
                    fontWeight: 600,
                    letterSpacing: '1px',
                  }}
                >
                  {pinyin}
                </div>

                {/* 含义 */}
                <div
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    maxWidth: '82%',
                    textAlign: 'center',
                    lineHeight: 1.5,
                    fontFamily: sansFontFamily,
                  }}
                >
                  {meaning}
                </div>
              </div>

              {/* 右下角印章 "中国" 古篆字 */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  right: '16px',
                  width: '28px',
                  height: '54px',
                  border: '2px solid #c92a2a',
                  borderRadius: '3px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#c92a2a',
                  backgroundColor: 'rgba(201, 42, 42, 0.04)',
                  opacity: 0.9,
                }}
              >
                <svg viewBox="0 0 40 80" width="18" height="36" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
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
            </div>

            {/* 右侧卷轴轴杆 */}
            <div style={rodStyle}>
              <div style={knobStyle} />
              <div style={knobStyle} />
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
