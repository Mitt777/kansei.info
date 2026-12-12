'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Script from 'next/script'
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
    agreeBefore: '', agreeLink: 'プライバシーポリシー', agreeAfter: 'に同意する *',
    submit: '送信する →', sending: '送信中…', required: '* は必須項目です',
    sentTitle: '送信しました',
    sentBody: 'お問い合わせありがとうございます。確認のメールをお送りしました。通常2〜3営業日以内にご返信します。届かない場合は迷惑メールフォルダもご確認ください。',
    back: 'フォームに戻る',
    errors: {
      invalid: 'お名前・メールアドレス・お問い合わせ内容と、プライバシーポリシーへの同意をご確認ください。',
      verification: '確認が完了しませんでした。少し待ってから、もう一度「送信する」を押してください。',
      unavailable: 'ただいまフォームを準備中です。お手数ですが、少し時間をおいてお試しください。',
      send: '送信できませんでした。お手数ですが、少し時間をおいてもう一度お試しください。',
    },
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
    agreeBefore: 'I agree to the ', agreeLink: 'privacy policy', agreeAfter: ' *',
    submit: 'Send inquiry →', sending: 'Sending…', required: '* Required fields',
    sentTitle: 'Your inquiry has been sent',
    sentBody: 'Thank you for contacting us. A confirmation email is on its way. We usually reply within two to three business days; if it does not arrive, please check your spam folder.',
    back: 'Return to the form',
    errors: {
      invalid: 'Please check your name, email address and message, and agree to the privacy policy.',
      verification: 'The spam check did not finish. Please wait a moment and press Send again.',
      unavailable: 'The form is being set up. Please try again a little later.',
      send: 'Your inquiry could not be sent. Please try again a little later.',
    },
    diagnosisTitle: 'Looking for the Japanese self-diagnosis tool?',
    diagnosisBody: 'The current seven-layer self-diagnosis is available in Japanese.',
    diagnosisLink: 'Open the diagnosis →',
  },
} as const

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string
  reset: (widgetId?: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window { turnstile?: TurnstileApi }
}

type ErrorKey = keyof (typeof copy)['ja']['errors']

export default function ContactPage() {
  const [language, setLanguage] = useState<PageLanguage>('ja')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [type, setType] = useState('')
  const [message, setMessage] = useState('')
  const [agree, setAgree] = useState(false)
  const [website, setWebsite] = useState('')
  const [token, setToken] = useState('')
  const [scriptReady, setScriptReady] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<ErrorKey | ''>('')
  const [sent, setSent] = useState(false)
  const widgetRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const t = copy[language]

  const renderWidget = useCallback(() => {
    if (!window.turnstile || !widgetRef.current || widgetId.current || !TURNSTILE_SITE_KEY) return
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      language: language === 'ja' ? 'ja' : 'en',
      callback: (value: string) => setToken(value),
      'expired-callback': () => setToken(''),
      'error-callback': () => setToken(''),
    })
  }, [language])

  // The widget is drawn once per visit to the form; switching language or
  // returning from the sent screen draws it again.
  useEffect(() => {
    if (sent || !scriptReady) return
    renderWidget()
    return () => {
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current)
      widgetId.current = null
      setToken('')
    }
  }, [sent, scriptReady, renderWidget])

  const canSubmit = Boolean(name && email && message && agree && token && !sending)

  const handleSubmit = async () => {
    if (!canSubmit) return
    setSending(true)
    setError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language, type, name, email, company, message, agree, website, token }),
      })
      if (response.ok) {
        setSent(true)
        setName(''); setEmail(''); setCompany(''); setType(''); setMessage(''); setAgree(false)
        return
      }
      const result = await response.json().catch(() => ({})) as { error?: string }
      const key = (result.error && result.error in t.errors ? result.error : 'send') as ErrorKey
      setError(key)
      if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current)
      setToken('')
    } catch {
      setError('send')
    } finally {
      setSending(false)
    }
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
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />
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

              <div><label className="contact-field-label" htmlFor="contact-name">{t.name}</label><input id="contact-name" type="text" value={name} onChange={event => setName(event.target.value)} placeholder={t.namePlaceholder} maxLength={100} autoComplete="name" /></div>
              <div><label className="contact-field-label" htmlFor="contact-email">{t.email}</label><input id="contact-email" type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="example@email.com" maxLength={200} autoComplete="email" /></div>
              <div><label className="contact-field-label" htmlFor="contact-company">{t.company}</label><input id="contact-company" type="text" value={company} onChange={event => setCompany(event.target.value)} placeholder={t.companyPlaceholder} maxLength={200} autoComplete="organization" /></div>
              <div><label className="contact-field-label" htmlFor="contact-message">{t.message}</label><textarea id="contact-message" value={message} onChange={event => setMessage(event.target.value)} placeholder={t.messagePlaceholder} rows={5} maxLength={5000} /></div>
              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} />
              </div>
              <label className="contact-agree">
                <input type="checkbox" checked={agree} onChange={event => setAgree(event.target.checked)} />
                <span>{t.agreeBefore}<Link href="/privacy" target="_blank">{t.agreeLink}</Link>{t.agreeAfter}</span>
              </label>
              <div ref={widgetRef} className="contact-turnstile" />
            </div>

            {error && <p className="contact-error" role="alert">{t.errors[error]}</p>}

            <div className="contact-submit-row">
              <button type="button" onClick={handleSubmit} disabled={!canSubmit}>{sending ? t.sending : t.submit}</button>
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
