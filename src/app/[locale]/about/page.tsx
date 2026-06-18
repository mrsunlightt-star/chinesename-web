import { useTranslations } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('about');

  return (
    <div className="container" style={{ padding: '60px 24px', maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '12px' }}>
          {t('title')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
          {t('subtitle')}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <section>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '16px', color: 'var(--primary-color)' }}>
            {t('sections.tradition.title')}
          </h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-primary)' }}>
            {t('sections.tradition.content')}
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '16px', color: 'var(--primary-color)' }}>
            {t('sections.structure.title')}
          </h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-primary)' }}>
            {t('sections.structure.content')}
          </p>
          <div style={{ display: 'flex', gap: '16px', marginTop: '24px', justifyContent: 'center' }}>
            <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', flex: 1 }}>
              <div style={{ fontSize: '3rem', fontFamily: 'var(--font-kaiti)', marginBottom: '8px' }}>姓</div>
              <div style={{ fontWeight: 600 }}>Family Name</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Inherited from ancestors</div>
            </div>
            <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', flex: 2, borderColor: 'var(--primary-color)' }}>
              <div style={{ fontSize: '3rem', fontFamily: 'var(--font-kaiti)', marginBottom: '8px', color: 'var(--primary-color)' }}>名</div>
              <div style={{ fontWeight: 600 }}>Given Name</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Carefully chosen for meaning</div>
            </div>
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '16px', color: 'var(--primary-color)' }}>
            {t('sections.surnameOrigin.title')}
          </h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-primary)', marginBottom: '24px' }}>
            {t('sections.surnameOrigin.content')}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '16px' }}>
            <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid var(--primary-color)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--primary-color)' }}>姓 (Xing) · Maternal Origin</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Represented the mother's clan bloodline. Ancient surnames like 姬 (Ji), 姜 (Jiang), and 姚 (Yao) all carry the 女 (woman) radical, reflecting their matriarchal origins.
              </p>
            </div>
            <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid var(--secondary-color)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--secondary-color)' }}>氏 (Shi) · Paternal Branches</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Represented social class, fiefdoms, official titles, or occupations. They merged with "Xing" during the Qin-Han era, forming modern surnames.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '16px', color: 'var(--primary-color)' }}>
            {t('sections.yinyangOrigin.title')}
          </h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-primary)', marginBottom: '24px' }}>
            {t('sections.yinyangOrigin.content')}
          </p>
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
            <svg width="64" height="64" viewBox="0 0 100 100" style={{ color: 'var(--text-primary)', flexShrink: 0, margin: '0 auto' }}>
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="4"/>
              <path d="M 50,2 A 24,24 0 0,0 50,50 A 24,24 0 0,1 50,98 A 48,48 0 0,0 50,2" fill="currentColor"/>
              <circle cx="50" cy="26" r="6" fill="var(--surface-color)" />
              <circle cx="50" cy="74" r="6" fill="currentColor" />
            </svg>
            <div style={{ flex: 1, minWidth: '250px' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '8px', color: 'var(--primary-color)' }}>Complementary Universe</h3>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Yin (dark, passive, soft) and Yang (bright, active, strong) are not in conflict, but generate one another. This cosmic flow is the foundation of traditional Chinese philosophy and is embedded directly into name structures.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '16px', color: 'var(--primary-color)' }}>
            {t('sections.fiveElements.title')}
          </h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-primary)', marginBottom: '24px' }}>
            {t('sections.fiveElements.content')}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
            {['wood', 'fire', 'earth', 'metal', 'water'].map(el => (
              <div key={el} style={{ 
                width: '80px', height: '80px', 
                borderRadius: '50%', 
                background: `var(--element-${el})`,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                boxShadow: 'var(--shadow-md)'
              }}>
                {el.charAt(0).toUpperCase() + el.slice(1)}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '16px', color: 'var(--primary-color)' }}>
            {t('sections.namingAssociation.title')}
          </h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-primary)', marginBottom: '24px' }}>
            {t('sections.namingAssociation.content')}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary-color)', marginBottom: '12px' }}><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Stroke Count & Yin-Yang</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Odd numbers of strokes represent Yang energy, while even numbers represent Yin energy. A name's stroke balance influences its overall cosmic flow.
              </p>
            </div>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--element-wood)', marginBottom: '12px' }}><path d="M12 2v20"/><path d="m17 12-5-5-5 5"/></svg>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Radicals & Five Elements</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Characters containing radicals like 木 (wood), 火 (fire), 土 (earth), 金 (metal), or 氵 (water) directly channel those elemental forces.
              </p>
            </div>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--secondary-color)', marginBottom: '12px' }}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Phonetics & Tones</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Pronunciation tones correspond to five ancient musical scales (Gong, Shang, Jue, Zhi, Yu), each vibrationally linked to one of the Five Elements.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
