import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';

export default function PricingPage() {
  const t = useTranslations('pricing');

  return (
    <div className="container" style={{ padding: '60px 24px', maxWidth: '1000px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '12px' }}>
          {t('title')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
          {t('subtitle')}
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '24px',
        alignItems: 'start'
      }}>
        {/* Free Tier */}
        <div className="glass-panel" style={{ padding: '32px 24px', minHeight: '520px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '12px' }}>{t('free.name')}</h2>
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{t('free.price')}</span>
              <span style={{ color: 'var(--text-secondary)' }}> / {t('free.period')}</span>
            </div>
            
            <ul style={{ listStyle: 'none', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0 }}>
              {t.raw('free.features').map((feature: string, i: number) => (
                <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.95rem' }}>
                  <span style={{ color: 'var(--element-wood)' }}>✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <Button variant="outline" size="lg" style={{ width: '100%' }}>
            {t('free.cta')}
          </Button>
        </div>

        {/* 24-Hour Day Pass Tier */}
        <div className="glass-panel" style={{ padding: '32px 24px', minHeight: '520px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '2px solid var(--primary-color)', position: 'relative' }}>
          <div style={{ 
            position: 'absolute', 
            top: '-14px', 
            left: '50%', 
            transform: 'translateX(-50%)',
            background: 'var(--primary-color)',
            color: 'white',
            padding: '2px 12px',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.8rem',
            fontWeight: 600,
            whiteSpace: 'nowrap'
          }}>
            {t('dayPass.badge')}
          </div>
          
          <div>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '12px', color: 'var(--primary-color)' }}>{t('dayPass.name')}</h2>
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{t('dayPass.price')}</span>
              <span style={{ color: 'var(--text-secondary)' }}> / {t('dayPass.period')}</span>
            </div>
            
            <ul style={{ listStyle: 'none', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0 }}>
              {t.raw('dayPass.features').map((feature: string, i: number) => (
                <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.95rem' }}>
                  <span style={{ color: 'var(--primary-color)' }}>✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <Button variant="primary" size="lg" style={{ width: '100%' }}>
              {t('dayPass.cta')}
            </Button>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '8px 0 0 0' }}>
              * One-time payment, no subscription
            </p>
          </div>
        </div>

        {/* Monthly Premium Tier */}
        <div className="glass-panel" style={{ padding: '32px 24px', minHeight: '520px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '1px solid var(--border-color)', position: 'relative' }}>
          <div style={{ 
            position: 'absolute', 
            top: '-14px', 
            left: '50%', 
            transform: 'translateX(-50%)',
            background: 'var(--text-primary)',
            color: 'var(--surface-color)',
            padding: '2px 12px',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.8rem',
            fontWeight: 600,
            whiteSpace: 'nowrap'
          }}>
            {t('premium.badge')}
          </div>
          
          <div>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '12px', color: 'var(--text-primary)' }}>{t('premium.name')}</h2>
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{t('premium.price')}</span>
              <span style={{ color: 'var(--text-secondary)' }}> / {t('premium.period')}</span>
            </div>
            
            <ul style={{ listStyle: 'none', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0 }}>
              {t.raw('premium.features').map((feature: string, i: number) => (
                <li key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.95rem' }}>
                  <span style={{ color: 'var(--text-primary)' }}>✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <Button variant="outline" size="lg" style={{ width: '100%', borderColor: 'var(--text-primary)', color: 'var(--text-primary)' }}>
              {t('premium.cta')}
            </Button>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '8px 0 0 0' }}>
              * Subject to Terms of Service
            </p>
          </div>
        </div>
      </div>

      {/* Premium Features Preview Showcase Section */}
      <div style={{ marginTop: '80px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.8rem', color: 'var(--primary-color)', marginBottom: '16px' }}>
          ✨ Preview Premium Membership Benefits
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto 40px' }}>
          Here is a sneak peek at the authentic cultural tools and high-resolution assets you unlock with our Day Pass or Premium plan.
        </p>

        <div style={{ 
          display: 'flex',
          flexDirection: 'column',
          gap: '32px', 
          textAlign: 'left' 
        }}>
          {/* Row 1: Wu Xing & I Ching */}
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: '2', minWidth: '280px' }}>
              <h4 style={{ fontSize: '1.35rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                ☯️ I Ching & Five Elements Analysis (阴阳五行与易经卦象)
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                Unlock a personalized deep-dive report that analyzes the Yin-Yang balance and the Generating/Overcoming energy interactions of your name's characters. 
                Our system calculates your unique energy ratio based on stroke counts and tones, matches your name to one of the ancient I Ching hexagrams, 
                and provides a dynamic weekly horoscope forecast tailored to your elemental profile.
              </p>
            </div>
            {/* Visual simulation box */}
            <div style={{ flex: '1', minWidth: '240px', background: '#FAF9F6', borderRadius: '8px', padding: '20px', border: '1px solid rgba(211,47,47,0.1)', display: 'flex', justifyContent: 'space-around', alignItems: 'center', minHeight: '140px', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
              {/* Bagua */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', scale: '0.95' }}>
                <svg viewBox="0 0 120 120" width="80" height="80">
                  <polygon points="60,5 99,21 115,60 99,99 60,115 21,99 5,60 21,21" fill="none" stroke="#D32F2F" strokeWidth="1" opacity="0.4" />
                  <circle cx="60" cy="60" r="30" fill="none" stroke="#111" strokeWidth="1" />
                  <path d="M60,30 A15,15 0 0,0 60,60 A15,15 0 0,1 60,90 A30,30 0 0,1 60,30 Z" fill="#111" />
                  <circle cx="60" cy="45" r="3" fill="#FFF" />
                  <circle cx="60" cy="75" r="3" fill="#111" />
                  <g stroke="#D32F2F" strokeWidth="2.5">
                    <line x1="20" y1="110" x2="100" y2="110" />
                    <line x1="20" y1="102" x2="55" y2="102" /> <line x1="65" y1="102" x2="100" y2="102" />
                    <line x1="20" y1="94" x2="100" y2="94" />
                  </g>
                </svg>
                <span style={{ fontSize: '0.65rem', color: '#D32F2F', fontWeight: 'bold', marginTop: '4px' }}>卦象 Trigram</span>
              </div>
              {/* Pentagram */}
              <div style={{ display: 'flex', scale: '0.95' }}>
                <svg viewBox="0 0 200 200" width="100" height="100" style={{ overflow: 'visible' }}>
                  <g stroke="#E0E0E0" strokeWidth="1" strokeDasharray="3" fill="none">
                    <line x1="100" y1="30" x2="147" y2="155" /><line x1="147" y1="155" x2="24" y2="75" /><line x1="24" y1="75" x2="176" y2="75" /><line x1="176" y1="75" x2="53" y2="155" /><line x1="53" y1="155" x2="100" y2="30" />
                  </g>
                  <circle cx="100" cy="100" r="72" stroke="#E0E0E0" strokeWidth="1" fill="none" strokeDasharray="2" />
                  <line x1="53" y1="155" x2="176" y2="75" stroke="#D32F2F" strokeWidth="2.5" />
                  <circle cx="100" cy="30" r="12" fill="#FAF9F6" stroke="#8E8D8A" strokeWidth="2" /><text x="100" y="34" fontSize="9" fontWeight="bold" textAnchor="middle">木</text>
                  <circle cx="176" cy="75" r="12" fill="var(--element-fire)" stroke="#FFF" strokeWidth="2" /><text x="176" y="79" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#FFF">火</text>
                  <circle cx="147" cy="155" r="12" fill="#FAF9F6" stroke="#8E8D8A" strokeWidth="2" /><text x="147" y="159" fontSize="9" fontWeight="bold" textAnchor="middle">土</text>
                  <circle cx="53" cy="155" r="12" fill="var(--element-metal)" stroke="#FFF" strokeWidth="2" /><text x="53" y="159" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#FFF">金</text>
                  <circle cx="24" cy="75" r="12" fill="#FAF9F6" stroke="#8E8D8A" strokeWidth="2" /><text x="24" y="79" fontSize="9" fontWeight="bold" textAnchor="middle">水</text>
                </svg>
              </div>
            </div>
          </div>

          {/* Row 2: Exquisite Seal & Wallpapers */}
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap', flexDirection: 'row-reverse' }}>
            <div style={{ flex: '2', minWidth: '280px' }}>
              <h4 style={{ fontSize: '1.35rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                🖼️ Vector Seals & Calligraphy Wallpapers (专属印章与壁纸)
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                Bring your Chinese name into your physical and digital life. Export your personal name stamp as a transparent vector SVG file, perfect for print or digital signatures.
                You also gain access to high-resolution phone wallpapers custom-rendered with elegant vertical calligraphy and three traditional themes: 
                misty Ink Mountains (featuring mountains, flying birds, and a cinnabar sun), Imperial Cinnabar (gold dust accents), and Scholarly Silk (bamboo motifs) — with zero ads or watermarks.
              </p>
            </div>
            {/* Visual simulation box */}
            <div style={{ flex: '1', minWidth: '240px', background: '#FAF9F6', borderRadius: '8px', padding: '20px', border: '1px solid rgba(211,47,47,0.1)', display: 'flex', justifyContent: 'space-around', alignItems: 'center', minHeight: '140px', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
              {/* Seal */}
              <div style={{ width: '80px', height: '80px', border: '5px solid #D32F2F', borderRadius: '4px', padding: '4px', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '4px', color: '#D32F2F', fontFamily: 'serif', fontWeight: 'bold', fontSize: '1.25rem', textAlign: 'center', lineHeight: '32px', background: '#FAF9F6' }}>
                <div style={{ border: '0.5px dashed rgba(211,47,47,0.15)' }}>雅</div>
                <div style={{ border: '0.5px dashed rgba(211,47,47,0.15)' }}>王</div>
                <div style={{ border: '0.5px dashed rgba(211,47,47,0.15)' }}>印</div>
                <div style={{ border: '0.5px dashed rgba(211,47,47,0.15)' }}>信</div>
              </div>
              {/* Phone Wallpaper Simulation */}
              <div style={{ width: '90px', height: '135px', borderRadius: '10px', border: '3.5px solid #333', background: 'linear-gradient(180deg, #E2ECF5 0%, #FAF9F6 100%)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                {/* Sun and mountains */}
                <circle cx="72" cy="35" r="7" fill="#D32F2F" opacity="0.6" style={{ position: 'absolute' }} />
                <path d="M-10,110 C15,90 35,100 60,85 C75,95 90,85 110,105 L110,140 L-10,140 Z" fill="#A8C3D8" opacity="0.7" style={{ position: 'absolute', bottom: 0 }} />
                <span style={{ fontSize: '1.4rem', fontFamily: 'serif', color: '#1A2A3A', letterSpacing: '2px', writingMode: 'vertical-rl', transform: 'scale(0.8)', zIndex: 2 }}>王雅</span>
              </div>
            </div>
          </div>

          {/* Row 3: Interactive Stroke Writing */}
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: '2', minWidth: '280px' }}>
              <h4 style={{ fontSize: '1.35rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                ✍️ Calligraphy Stroke Guide (互动笔顺书写教学)
              </h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                Learn how to write your new Chinese name properly with stroke-by-stroke precision. 
                Instead of confusing static guides, you gain access to smooth vector brush stroke animations. 
                You can pause and resume the writing at any millisecond to study the exact stroke shape and balance, loop the drawing automatically, or control it step-by-step.
              </p>
            </div>
            {/* Visual simulation box */}
            <div style={{ flex: '1', minWidth: '240px', background: '#FAF9F6', borderRadius: '8px', padding: '20px', border: '1px solid rgba(211,47,47,0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', minHeight: '140px', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
              <div style={{ fontSize: '2.8rem', fontFamily: 'serif', color: '#D32F2F', border: '1px dashed #E0E0E0', padding: '4px 24px', background: '#FFF', position: 'relative', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                书
                {/* Simulated stroke arrow */}
                <div style={{ position: 'absolute', top: 4, left: 10, width: 8, height: 8, borderLeft: '2px solid #D32F2F', borderTop: '2px solid #D32F2F', transform: 'rotate(-45deg)' }} />
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ padding: '3px 10px', fontSize: '0.7rem', background: '#D32F2F', color: 'white', borderRadius: '4px', fontWeight: 'bold' }}>▶ Play</span>
                <span style={{ padding: '3px 10px', fontSize: '0.7rem', background: '#E0E0E0', color: '#333', borderRadius: '4px', fontWeight: 'bold' }}>⏸ Pause</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '80px', width: '100%' }}>
        <h3 style={{ fontSize: '1.8rem', textAlign: 'center', marginBottom: '40px', color: 'var(--primary-color)' }}>
          {t('faq.title')}
        </h3>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '24px',
          width: '100%'
        }}>
          {t.raw('faq.items').map((item: { question: string, answer: string }, i: number) => (
            <div key={i} className="glass-panel" style={{ padding: '28px', borderLeft: '4px solid var(--primary-color)', width: '100%' }}>
              <h4 style={{ fontSize: '1.15rem', marginBottom: '10px', color: 'var(--text-primary)', fontWeight: 700 }}>{item.question}</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
