'use client'

import { useState } from 'react'
import Link from 'next/link'
import LanguageSwitch, { type PageLanguage } from '@/components/LanguageSwitch'

type Section = { heading: string; paragraphs?: string[]; items?: string[] }

const copy: Record<PageLanguage, { label: string; title: string; description: string; sections: Section[]; contactLead: string; contactLink: string; updated: string }> = {
  ja: {
    label: 'Privacy Policy — プライバシーポリシー',
    title: 'プライバシーポリシー',
    description: 'kansei.info（運営：株式会社エックスブレーンズ）は、お問い合わせなどでお預かりする個人情報を、以下のとおり取り扱います。',
    sections: [
      {
        heading: '1. お預かりする情報',
        items: [
          'お問い合わせフォームにご入力いただいた、お名前・メールアドレス・会社や所属・お問い合わせ種別・お問い合わせ内容',
          'スパム防止のために、送信時のIPアドレスなどの技術的な情報',
        ],
      },
      {
        heading: '2. 利用の目的',
        paragraphs: ['お預かりした情報は、お問い合わせへの返信と、ご相談・ご依頼への対応のためだけに使います。ご本人の同意なく、広告やメールマガジンの配信には使いません。'],
      },
      {
        heading: '3. 外部サービスの利用',
        paragraphs: ['フォームの運用のため、次のサービスを利用しています。各サービスの取り扱いは、それぞれのプライバシーポリシーに従います。'],
        items: [
          'Cloudflare Turnstile（スパム送信の防止）',
          'Resend（お問い合わせ内容と確認メールの送信）',
          'Vercel（本サイトの配信）',
        ],
      },
      {
        heading: '4. 第三者への提供',
        paragraphs: ['法令に基づく場合を除き、ご本人の同意なく、お預かりした情報を第三者に提供することはありません。'],
      },
      {
        heading: '5. 保管と管理',
        paragraphs: ['お問い合わせの内容はメールとして保管し、対応に必要な期間を過ぎたものは適切に削除します。不正なアクセスや漏えいを防ぐよう、管理に努めます。'],
      },
      {
        heading: '6. 開示・訂正・削除のご依頼',
        paragraphs: ['ご自身の情報の確認・訂正・削除をご希望の場合は、お問い合わせフォームからご連絡ください。ご本人であることを確認のうえ、対応いたします。'],
      },
      {
        heading: '7. このポリシーの変更',
        paragraphs: ['内容を変更する場合は、このページでお知らせします。'],
      },
    ],
    contactLead: '運営者：株式会社エックスブレーンズ　藤井 実彦',
    contactLink: 'お問い合わせフォーム →',
    updated: '制定日：2026年12月13日',
  },
  en: {
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    description: 'kansei.info, operated by X-Brains Co., Ltd., handles the personal information you provide, such as through the inquiry form, as described below.',
    sections: [
      {
        heading: '1. Information we collect',
        items: [
          'What you enter in the inquiry form: your name, email address, organization, type of inquiry and message',
          'Technical information such as your IP address at the time of sending, used to prevent spam',
        ],
      },
      {
        heading: '2. How we use it',
        paragraphs: ['We use this information only to reply to your inquiry and to respond to your request. We do not use it for advertising or newsletters without your consent.'],
      },
      {
        heading: '3. Services we use',
        paragraphs: ['The form relies on the following services, each of which handles data under its own privacy policy.'],
        items: [
          'Cloudflare Turnstile (spam prevention)',
          'Resend (delivery of your inquiry and the confirmation email)',
          'Vercel (hosting of this website)',
        ],
      },
      {
        heading: '4. Sharing with third parties',
        paragraphs: ['We do not share your information with third parties without your consent, except where required by law.'],
      },
      {
        heading: '5. Storage and security',
        paragraphs: ['Inquiries are kept as email and deleted once they are no longer needed. We take care to protect them from unauthorized access and leaks.'],
      },
      {
        heading: '6. Access, correction and deletion',
        paragraphs: ['To see, correct or delete your information, please contact us through the inquiry form. We will respond after confirming your identity.'],
      },
      {
        heading: '7. Changes to this policy',
        paragraphs: ['Any changes will be posted on this page.'],
      },
    ],
    contactLead: 'Operator: X-Brains Co., Ltd. — Mitsuhiko Fujii',
    contactLink: 'Inquiry form →',
    updated: 'Effective: December 13, 2026',
  },
}

export default function PrivacyPage() {
  const [language, setLanguage] = useState<PageLanguage>('ja')
  const t = copy[language]

  return (
    <>
      <LanguageSwitch onLanguageChange={setLanguage} />
      <div lang={language}>
        <div className="page-hero contact-hero">
          <div className="page-hero-inner">
            <div className="page-label" style={{ color: language === 'en' ? 'var(--color-en)' : 'var(--color-gold)' }}>{t.label}</div>
            <h1 className="page-title">{t.title}</h1>
            <p className="page-desc">{t.description}</p>
          </div>
        </div>

        <div className="page-body privacy-body" style={{ maxWidth: '720px' }}>
          {t.sections.map(section => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          <section>
            <h2>{language === 'ja' ? 'お問い合わせ窓口' : 'Contact'}</h2>
            <p>{t.contactLead}</p>
            <p><Link href="/contact">{t.contactLink}</Link></p>
          </section>
          <p className="privacy-updated">{t.updated}</p>
        </div>
      </div>
    </>
  )
}
