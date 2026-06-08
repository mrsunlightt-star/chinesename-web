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
      </div>
    </div>
  );
}
