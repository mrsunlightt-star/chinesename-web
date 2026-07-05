"use client";
/* eslint-disable react/no-unescaped-entities */

import { useLocale } from 'next-intl';
import Link from 'next/link';

export default function TermsPage() {
  const locale = useLocale();
  const isEn = true; // 项目不支持 zh 路由，统一使用英文合规文件

  return (
    <div className="container" style={{ padding: '60px 24px', maxWidth: '800px' }}>
      <div style={{ marginBottom: '40px' }}>
        <Link href={`/${locale}`} style={{ fontSize: '0.9rem', color: 'var(--primary-color)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
          ← {isEn ? 'Back to Home' : '返回首页'}
        </Link>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--text-primary)', marginTop: '16px', marginBottom: '8px', fontWeight: 800 }}>
          {isEn ? 'Terms of Service' : '服务条款'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          {isEn ? 'Last updated: June 12, 2026' : '最近更新日期：2026年6月12日'}
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '36px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {isEn ? (
          <>
            <p style={{ lineHeight: 1.6, color: 'var(--text-primary)', margin: 0 }}>
              Welcome to <strong>ChineseName</strong>. These Terms of Service ("Terms") govern your access to and use of our name generation service, personalized seals, and high-resolution mobile wallpapers. By using our website, you agree to follow and be bound by these Terms.
            </p>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                1. Acceptance of Terms
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
                By accessing ChineseName, you confirm that you have read, understood, and agreed to these Terms, including our Privacy Policy. If you do not agree, please cease using our platform immediately.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                2. Licenses and Intellectual Property Rights
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 8px 0' }}>
                All generated names, analysis documents, downloadable mobile wallpapers, and SVG vector personal seal stamps are digital assets processed dynamically:
              </p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <li><strong>Personal License:</strong> When you unlock digital wallpapers and seals, you are granted a worldwide, non-exclusive, perpetual, royalty-free license to use, display, print, and share the assets for non-commercial personal usage.</li>
                <li><strong>Commercial License:</strong> You may use the generated names and vector stamps as logos or digital signatures for your business branding, but you may not resell, distribute, or sub-license the raw wallpaper/seal template files themselves.</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                3. Payments and Refund Policy
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 8px 0' }}>
                We charge one-time fees to unlock special cultural analysis features and high-resolution assets. Both plans below are <strong>one-time, non-recurring payments</strong> — we do not offer auto-renewing subscriptions:
              </p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <li><strong>24-Hour Day Pass ($1.99):</strong> Unlocks all premium features for 24 hours from the time of purchase.</li>
                <li><strong>30-Day Pass ($4.99):</strong> Unlocks all premium features for 30 days from the time of purchase. This is a one-time payment and will <strong>not</strong> auto-renew. To continue using premium features after expiration, a new pass must be purchased.</li>
                <li><strong>No-Refund Policy:</strong> Due to the digital nature of our assets (wallpapers and vector stamps are instantly generated and downloadable), all purchases are final. Once an asset is unlocked or downloaded, we do not issue refunds under standard circumstances.</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                4. Professional Disclaimer (Entertainment Purpose Only)
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
                All analyses regarding Yin-Yang balance, the Five Elements (Wu Xing), the I Ching, and Eight Trigrams are generated dynamically based on traditional folk practices and algorithmic approximations. These interpretations are provided strictly for cultural research, self-exploration, and entertainment purposes. They do not constitute scientific, psychological, health, or financial advice.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                5. Limitation of Liability
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
                ChineseName and its operators shall not be liable for any direct, indirect, incidental, or consequential damages resulting from your use or inability to use the generated names, digital seals, or the interpretations provided on the platform.
              </p>
            </section>
          </>
        ) : (
          <>
            <p style={{ lineHeight: 1.6, color: 'var(--text-primary)', margin: 0 }}>
              欢迎来到 <strong>ChineseName</strong>。本服务条款（“条款”）适用于您对我们提供的取名服务、专属印章及高清手机壁纸的访问和使用。通过访问或使用我们的网站，即表示您同意遵守这些条款并受其法律约束。
            </p>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                一、 条款的接受
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
                通过访问 ChineseName，即表示您确认已阅读、理解并同意受本服务条款（包括隐私政策）的约束。如果您不同意这些条款，请立即停止使用我们的服务。
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                二、 授权许可与知识产权
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 8px 0' }}>
                系统生成的所有中文名字、五行报告、艺术壁纸及矢量 SVG 格式的专属印章均属于数字资产：
              </p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <li><strong>个人许可：</strong> 购买或解锁后，您将获得一项全球性、非独占、永久且免版税的许可，允许您将生成的壁纸及印章用于非商业的个人展示、打印和分享。</li>
                <li><strong>商业许可：</strong> 您有权将生成的中文名字及印章图案用于您的企业 Logo、签名或个人品牌宣传。但是，您不得将原始的壁纸源图、印章矢量模板文件用于二次销售、分发或转授授权。</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                三、 付费与退款规则
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 8px 0' }}>
                我们通过收取单次费用来为您解锁高阶的五行分析报告及高清数字资产下载。以下两种套餐均为<strong>一次性付款，不会自动续费</strong>：
              </p>
              <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <li><strong>24小时日卡（$1.99）：</strong> 自购买时刻起 24 小时内享受全部会员功能。</li>
                <li><strong>30天通行证（$4.99）：</strong> 自购买时刻起 30 天内享受全部会员功能。这是一次性付款，<strong>不会</strong>自动续费。到期后如需继续使用会员功能，需重新购买。</li>
                <li><strong>虚拟数字商品不予退款政策：</strong> 由于我们交付的是即时生成并可供下载的虚拟数字商品（壁纸、SVG 印章），所有交易一经付款即为最终决定。一旦资产被解锁或下载，在法律允许的范围内我们不接受退款申请。</li>
              </ul>
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                四、 免责声明 (仅限文化娱乐用途)
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
                系统生成的关于阴阳平衡、五行生克、易经卦象及每周运势的解析，均基于传统民俗研究与算法计算得出。这些解读仅供文化探讨、自我探索及娱乐参考之用，不构成任何学术、心理、医学或财务层面的决策建议。
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--primary-color)', margin: '0 0 12px 0', fontWeight: 700 }}>
                五、 责任限制
              </h2>
              <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
                在法律允许的最大范围内，ChineseName 及其运营人员对您因使用或无法使用本网站的名字、数字印章、壁纸或本站解读所造成的任何直接、间接、附带或因果性损失，概不承担任何民事赔偿责任。
              </p>
            </section>
          </>
        )}
        
      </div>
    </div>
  );
}
