'use client'

import { useState } from 'react'
import Link from 'next/link'
import LanguageSwitch, { type PageLanguage } from '@/components/LanguageSwitch'

const copy = {
  ja: {
    label: 'Contact — お問い合わせ',
    title: '相談・依頼・連携',
    description: '世界観マーケティングの導入支援・講演・取材・共同研究など、お気軽にご連絡ください。通常2〜3営業日以内にご返信します。',
    helpLabel: 'What We Can Help',
    help: [
      ['🏪', '店舗・施設の世界観診断', '7層モデルで現状を分析し、改善の優先順位を提示します。'],
      ['🎤', '講演・研修', '世界観マーケティング・AI時代の感性設計・地域DXをテーマとした講演。'],
      ['🌏', '地域・観光地のブランディング', '共鳴型経済圏の設計と地域OS戦略の策定をサポートします。'],
      ['📝', '取材・メディア出演', '世界観マーケティング・AI×感性・地域DXに関する取材対応。'],
      ['🎓', '共同研究・学術連携', 'HCI・UX・地域研究者との共同研究・論文執筆の連携。'],
    ],
    formLabel: 'お問い合わせフォーム',
    typeLabel: 'お問い合わせ種別',
    types: [
      ['consulting', '世界観診断・コンサルティング'],
      ['speaking', '講演・研修'],
      ['media', '取材・メディア'],
      ['research', '共同研究'],
      ['other', 'その他'],
    ],
    name: 'お名前 *', namePlaceholder: '山田 太郎',
    email: 'メールアドレス *',
    company: '会社・店舗名（任意）', companyPlaceholder: '株式会社〇〇 / △△カフェ',
    message: 'お問い合わせ内容 *', messagePlaceholder: 'ご相談内容・ご質問をご記入ください',
    submit: '送信する →', required: '* は必須項目です',
    sentTitle: 'メールアプリが開きました',
    sentBody: 'お問い合わせ内容が本文に入った状態でメールアプリが開いています。そのまま送信してください。',
    back: 'フォームに戻る',
    diagnosisTitle: 'まず7層診断を試してみませんか？',
    diagnosisBody: '診断結果をお問い合わせに添付すると、より具体的なアドバイスができます。',
    diagnosisLink: '無料診断を試す →',
  },
  en: {
    label: 'Contact — International Inquiries',
    title: 'Research, Media & Collaboration',
    description: 'We welcome inquiries regarding research collaboration, media interviews, speaking engagements, regional tourism, HCI, and human-centered AI. We usually reply within two to three business days.',
    helpLabel: 'How We Can Collaborate',
    help: [
      ['🎓', 'Research Collaboration', 'Joint research, academic exchange, and discussions related to HCI, tourism, and human decision-making.'],
      ['📝', 'Media Interviews', 'Interviews and background discussions on social media behavior, regional tourism, AI, and Kansei research.'],
      ['🎤', 'Speaking Engagements', 'Talks and workshops for universities, conferences, local governments, tourism bodies, and businesses.'],
      ['🌏', 'Regional Tourism & Digital Strategy', 'Field-based collaboration for communicating the value of places, businesses, and regional experiences.'],
      ['🤝', 'Business & Organization Collaboration', 'Projects connecting research findings with practical tools, communication, and digital implementation.'],
    ],
    formLabel: 'INQUIRY FORM',
    typeLabel: 'Type of inquiry',
    types: [
      ['research', 'Research Collaboration'],
      ['media', 'Media Interview'],
      ['speaking', 'Speaking Engagement'],
      ['consulting', 'Business / Regional Project'],
      ['other', 'Other'],
    ],
    name: 'Name *', namePlaceholder: 'Your name',
    email: 'Email address *',
    company: 'Organization / Affiliation (optional)', companyPlaceholder: 'University, company, media, or organization',
    message: 'Message *', messagePlaceholder: 'Please tell us about your inquiry, project, or proposed collaboration.',
    submit: 'Open email draft →', required: '* Required fields',
    sentTitle: 'Your email application has opened',
    sentBody: 'Your inquiry has been placed in a new email draft. Please review it and send the email from your application.',
    back: 'Return to the form',
    diagnosisTitle: 'Looking for the Japanese self-diagnosis tool?',
    diagnosisBody: 'The current seven-layer self-diagnosis is available in Japanese.',
    diagnosisLink: 'Open the diagnosis →',
  },
} as const

export default function ContactPage() {
  const [language, setLanguage] = useState<PageLanguage>('ja')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [type, setType] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const t = copy[language]

  const handleSubmit = () => {
    if (!name || !email || !message) return
    const selectedType = t.types.find(([key]) => key === type)?.[1] || (language === 'ja' ? '未選択' : 'Not selected')
    const body = language === 'ja'
      ? `【お名前】${name}\n【メール】${email}\n【会社・店舗名】${company || '未入力'}\n【お問い合わせ種別】${selectedType}\n\n【お問い合わせ内容】\n${message}\n\n---\nkansei.info お問い合わせフォームより`
      : `Name: ${name}\nEmail: ${email}\nOrganization / Affiliation: ${company || 'Not provided'}\nType of inquiry: ${selectedType}\n\nMessage:\n${message}\n\n---\nSent from the kansei.info international inquiry form`
    const subject = language === 'ja'
      ? `【kansei.info】${name}様よりお問い合わせ`
      : `[kansei.info] International inquiry from ${name}`
    window.location.href = `mailto:mitfujii@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  if (sent) {
    return (
      <>
        <LanguageSwitch onLanguageChange={setLanguage} />
        <div lang={language} style={{ maxWidth: '600px', margin: '0 auto', padding: '64px 24px 80px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>✓</div>
          <h2 style={{ fontSize: '22px', fontWeight: '300', marginBottom: '12px' }}>{t.sentTitle}</h2>
          <p style={{ fontSize: '14px', color: 'var(--color-text-sub)', lineHeight: '1.85', marginBottom: '24px' }}>{t.sentBody}</p>
          <button onClick={() => setSent(false)} className="btn-secondary">{t.back}</button>
        </div>
      </>
    )
  }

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

        <div className="page-body" style={{ maxWidth: '720px' }}>
          <section className="contact-help">
            <div className="contact-section-label">{t.helpLabel}</div>
            <div className="contact-help-list">
              {t.help.map(([icon, title, description]) => (
                <div key={title} className="contact-help-item">
                  <span aria-hidden="true">{icon}</span>
                  <div><h2>{title}</h2><p>{description}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section className={`contact-form ${language === 'en' ? 'contact-form-en' : ''}`}>
            <div className="contact-form-label">{t.formLabel}</div>
            <div className="contact-fields">
              <div>
                <label className="contact-field-label">{t.typeLabel}</label>
                <div className="contact-type-options">
                  {t.types.map(([key, label]) => (
                    <button key={key} type="button" onClick={() => setType(key)} className={type === key ? 'selected' : ''}>{label}</button>
                  ))}
                </div>
              </div>

              <div><label className="contact-field-label" htmlFor="contact-name">{t.name}</label><input id="contact-name" type="text" value={name} onChange={event => setName(event.target.value)} placeholder={t.namePlaceholder} /></div>
              <div><label className="contact-field-label" htmlFor="contact-email">{t.email}</label><input id="contact-email" type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="example@email.com" /></div>
              <div><label className="contact-field-label" htmlFor="contact-company">{t.company}</label><input id="contact-company" type="text" value={company} onChange={event => setCompany(event.target.value)} placeholder={t.companyPlaceholder} /></div>
              <div><label className="contact-field-label" htmlFor="contact-message">{t.message}</label><textarea id="contact-message" value={message} onChange={event => setMessage(event.target.value)} placeholder={t.messagePlaceholder} rows={5} /></div>
            </div>

            <div className="contact-submit-row">
              <button type="button" onClick={handleSubmit} disabled={!name || !email || !message}>{t.submit}</button>
              <span>{t.required}</span>
            </div>
          </section>

          <aside className="contact-diagnosis">
            <div><h2>{t.diagnosisTitle}</h2><p>{t.diagnosisBody}</p></div>
            <Link href="/diagnosis" className="btn-secondary">{t.diagnosisLink}</Link>
          </aside>
        </div>
      </div>
    </>
  )
}
