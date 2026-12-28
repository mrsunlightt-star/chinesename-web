"use client";

import { useLocale } from 'next-intl';
import Link from 'next/link';
import ProtectedEmail, { EMAIL_LOCAL_SUPPORT, EMAIL_LOCAL_PRIVACY } from '@/components/ProtectedEmail';
import { localePath } from '@/lib/seo';

export default function PrivacyPage() {
  const locale = useLocale();
  const isEn = true; // 项目不支持 zh 路由，统一使用英文合规文件

  return (
    <div className="container" style={{ padding: '0 24px', maxWidth: '720px' }}>
      <div style={{ padding: '60px 0 36px' }}>
        <Link href={localePath(locale, '') || '/'} style={{ fontSize: 'var(--text-label)', lineHeight: 'var(--leading-label)', color: 'var(--primary-color)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
          ← {isEn ? 'Back to Home' : '返回首页'}
        </Link>
        <h1 style={{ fontSize: 'var(--text-h1)', lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)', color: 'var(--text-strong)', marginTop: '16px', marginBottom: '8px' }}>
          {isEn ? 'Privacy Policy' : '隐私政策'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', lineHeight: 'var(--leading-body)' }}>
          {isEn ? 'Last updated: June 12, 2026' : '最近更新日期：2026年6月12日'}
        </p>
      </div>

      {/* 每个 <section> 由 .legalProse 做成暖纸 / 暖白交替的通栏带 */}
      <div className="prose legalProse">
        
        {isEn ? (
          <>
            <p>
              Welcome to <strong>ChineseName</strong>. We respect your privacy and are committed to protecting your personal data in accordance with the <strong>General Data Protection Regulation (GDPR)</strong> and the <strong>California Consumer Privacy Act (CCPA)</strong>. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
            </p>

            <section>
              <h2>
                1. Information We Collect
              </h2>
              <p>
                We only collect minimal data necessary to provide and improve our name-generation service:
              </p>
              <ul>
                <li><strong>User Inputs:</strong> Your gender, birth date, and zodiac sign (if provided) which are processed to customize name recommendations.</li>
                <li><strong>Account & Payment Data:</strong> If you upgrade to a Premium plan, transactions are processed securely via PayPal. We do NOT store or see your credit card credentials.</li>
                <li><strong>Technical Data:</strong> Your IP address, browser type, and operating system collected for security and traffic analytics.</li>
              </ul>
            </section>

            <section>
              <h2>
                1a. Public Name Pages
              </h2>
              <p>
                Every name you generate gets its own page so you can share it with friends and family. Those pages are <strong>public</strong>: anyone with the link can open them, and we list them in our sitemap so search engines may index them.
              </p>
              <p>
                A public name page shows only the generated Chinese name, its pinyin, and the cultural analysis. Your <strong>birth date is never published</strong> — it is stored separately and returned only to the signed-in owner of the record. Your email address, IP address and payment details are never included.
              </p>
              <p>
                Signed-in users can delete any name they own from its result page (&ldquo;Delete this name&rdquo;); deletion removes the public page, the stored birth date, and any favorites pointing at it. Deleting your account removes all of your name pages.
              </p>
            </section>

            <section>
              <h2>
                2. How We Use Your Information
              </h2>
              <p>
                We use your data solely to generate and analyze names, process payment transactions, maintain website security, and monitor server traffic. We will never sell or share your data with advertisers.
              </p>
            </section>

            <section>
              <h2>
                3. Third-Party Services
              </h2>
              <p>
                We rely on verified third parties to guarantee secure operations: PayPal (PCI-DSS compliant checkout), Clerk (authentication services), Cloudflare (edge hosting and data storage), and Google Fonts (typography assets). These platforms process technical details strictly under secure compliance guidelines.
              </p>
            </section>

            <section>
              <h2>
                4. Your Rights (GDPR & CCPA Compliance)
              </h2>
              <p>
                If you are a resident of the European Union or California, you are entitled to the following rights:
              </p>
              <ul>
                <li><strong>Right of Access & Portability:</strong> You can request a summary of the personal data we hold about you.</li>
                <li><strong>Right to Erasure (Right to be Forgotten):</strong> You have the right to request that we delete your personal information and transaction logs from our systems.</li>
                <li><strong>Right to Opt-Out:</strong> We do not sell user data, but you can opt out of any analytical tracking.</li>
              </ul>
              <p>
                To exercise any of these rights, please email us directly at <ProtectedEmail local={EMAIL_LOCAL_SUPPORT} buttonLabel="Click to reveal email" strong />. We respond to all requests within 30 days.
              </p>
            </section>

            <section>
              <h2>
                5. Contact Us
              </h2>
              <p>
                For any privacy queries, please write to us at: <ProtectedEmail local={EMAIL_LOCAL_PRIVACY} buttonLabel="Click to reveal email" strong />.
              </p>
            </section>
          </>
        ) : (
          <>
            <p>
              欢迎来到 <strong>ChineseName</strong>。我们非常尊重您的隐私，并致力于按照<strong>欧盟通用数据保护条例 (GDPR)</strong> 和 <strong>加州消费者隐私法案 (CCPA)</strong> 的标准保护您的个人数据。本隐私政策旨在向您说明在您访问和使用我们网站时，我们如何收集、使用和保护您的个人信息。
            </p>

            <section>
              <h2>
                一、 我们收集的信息
              </h2>
              <p>
                我们仅收集为您提供和优化中文取名服务所必需的最小化数据：
              </p>
              <ul>
                <li><strong>用户输入：</strong> 您输入的性别、出生日期及生肖，这些数据将仅用于算法为您生成和匹配契合的名字。</li>
                <li><strong>账户与支付信息：</strong> 当您选择升级为 Premium 会员时，交易由 PayPal 付款通道处理，我们绝不会接触或存储您的信用卡敏感数据。</li>
                <li><strong>技术数据：</strong> 为了保障网站安全和统计服务器流量，我们会记录您的 IP 地址、浏览器类型及操作系统。</li>
              </ul>
            </section>

            <section>
              <h2>
                一之二、 公开的名字页面
              </h2>
              <p>
                您生成的每个名字都有一个独立页面，方便分享给亲友。这些页面是<strong>公开</strong>的：任何拿到链接的人都能打开，我们也会把它们列入 sitemap 供搜索引擎收录。
              </p>
              <p>
                公开页面只展示生成的中文名、拼音与文化解析。您的<strong>出生日期永远不会公开</strong>——它单独存放，且只返回给该记录的登录归属者。邮箱、IP 与支付信息同样不会出现在页面上。
              </p>
              <p>
                登录用户可以在结果页随时删除自己名下的名字（“删除此名字”）：公开页面、存放的生日、以及指向它的收藏会一并清除。注销账号会删除您全部的名字页面。
              </p>
            </section>

            <section>
              <h2>
                二、 我们如何使用信息
              </h2>
              <p>
                我们收集的信息将严格限制用于生成名字、解析阴阳五行、维护网站服务器的安全以及处理会员付款，我们承诺绝不将您的数据出售或共享给任何第三方广告商。
              </p>
            </section>

            <section>
              <h2>
                三、 第三方服务商
              </h2>
              <p>
                我们使用安全可信的第三方服务提供商协助我们运营：PayPal（符合 PCI-DSS 标准的收银台）、Clerk（用户身份认证服务）、Cloudflare（边缘服务器托管与数据存储）和 Google Fonts（网页字体服务）。这些提供商仅在满足数据合规的框架下处理必要的技术信息。
              </p>
            </section>

            <section>
              <h2>
                四、 您的数据权利 (GDPR & CCPA 合规)
              </h2>
              <p>
                根据欧盟及美国加州法律，您对您的个人信息享有以下法定权利：
              </p>
              <ul>
                <li><strong>数据访问与导出权：</strong> 您有权要求获取我们保存关于您的数据汇总。</li>
                <li><strong>数据擦除权（被遗忘权）：</strong> 您可以随时向我们申请从系统及备份中彻底删除您的账号信息和付款记录。</li>
                <li><strong>选择退出权：</strong> 我们绝不兜售用户数据，您也可以在浏览器中拒绝我们的流量统计分析。</li>
              </ul>
              <p>
                如需行使上述任何权利，请直接发送邮件至：<ProtectedEmail local={EMAIL_LOCAL_SUPPORT} buttonLabel="点击显示邮箱" strong />。我们将在 30 天内答复您的申请。
              </p>
            </section>

            <section>
              <h2>
                五、 联系方式
              </h2>
              <p>
                若有关于本隐私政策的任何疑问，请联系我们：<ProtectedEmail local={EMAIL_LOCAL_PRIVACY} buttonLabel="点击显示邮箱" strong />。
              </p>
            </section>
          </>
        )}
        
      </div>
    </div>
  );
}
