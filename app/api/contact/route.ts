import { NextResponse } from 'next/server'

// Contact form: checks Cloudflare Turnstile, then sends two mails through Resend:
// the inquiry to the owner, and an automatic reply to the sender.
// Settings (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY        Resend API key
//   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret key
//   NEXT_PUBLIC_TURNSTILE_SITE_KEY  Turnstile site key (used by the page)
//   CONTACT_TO            where inquiries go (default below)
//   CONTACT_FROM          verified sender, e.g. "kansei.info <contact@kansei.info>"

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const CONTACT_TO = process.env.CONTACT_TO || 'mitfujii@gmail.com'
const CONTACT_FROM = process.env.CONTACT_FROM || 'kansei.info <contact@kansei.info>'

const TYPE_LABELS: Record<string, { ja: string; en: string }> = {
  consulting: { ja: '世界観診断・コンサルティング', en: 'Business / Regional Project' },
  speaking: { ja: '講演・研修', en: 'Speaking Engagement' },
  media: { ja: '取材・メディア', en: 'Media Interview' },
  research: { ja: '共同研究', en: 'Research Collaboration' },
  other: { ja: 'その他', en: 'Other' },
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Payload = {
  language?: unknown
  type?: unknown
  name?: unknown
  email?: unknown
  company?: unknown
  message?: unknown
  agree?: unknown
  website?: unknown
  token?: unknown
}

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, ' ')
}

async function verifyTurnstile(token: string, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return false
  const body = new URLSearchParams({ secret, response: token })
  if (ip) body.set('remoteip', ip)
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
  })
  if (!response.ok) return false
  const result = (await response.json()) as { success?: boolean }
  return result.success === true
}

async function sendMail(mail: { to: string; subject: string; text: string; reply_to?: string }) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from: CONTACT_FROM, ...mail }),
  })
  if (!response.ok) {
    console.error('Resend error', response.status, await response.text())
    return false
  }
  return true
}

export async function POST(request: Request) {
  let payload: Payload
  try {
    payload = (await request.json()) as Payload
  } catch {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }

  // Hidden field that people never see; bots that fill it get a quiet "ok".
  if (text(payload.website, 200)) return NextResponse.json({ ok: true })

  const language = payload.language === 'en' ? 'en' : 'ja'
  const name = oneLine(text(payload.name, 100))
  const email = oneLine(text(payload.email, 200))
  const company = oneLine(text(payload.company, 200))
  const message = text(payload.message, 5000)
  const typeKey = text(payload.type, 40)
  const token = text(payload.token, 4000)

  if (!name || !EMAIL_PATTERN.test(email) || !message || payload.agree !== true) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }

  if (!process.env.RESEND_API_KEY || !process.env.TURNSTILE_SECRET_KEY) {
    console.error('Contact form is not configured: RESEND_API_KEY or TURNSTILE_SECRET_KEY is missing')
    return NextResponse.json({ error: 'unavailable' }, { status: 503 })
  }

  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null
  if (!token || !(await verifyTurnstile(token, ip))) {
    return NextResponse.json({ error: 'verification' }, { status: 400 })
  }

  const typeLabel = TYPE_LABELS[typeKey]?.[language] || (language === 'ja' ? '未選択' : 'Not selected')
  const sentAt = new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })

  const ownerMail = {
    to: CONTACT_TO,
    reply_to: email,
    subject: `【kansei.info】${typeLabel}：${name}様よりお問い合わせ`,
    text: [
      'kansei.info のお問い合わせフォームから届きました。',
      '',
      `【お名前】${name}`,
      `【メール】${email}`,
      `【会社・所属】${company || '未入力'}`,
      `【種別】${typeLabel}`,
      `【表示言語】${language === 'ja' ? '日本語' : 'English'}`,
      `【受信日時】${sentAt}`,
      '',
      '【お問い合わせ内容】',
      message,
      '',
      '---',
      'このメールに返信すると、送り主に届きます。',
    ].join('\n'),
  }

  const ok = await sendMail(ownerMail)
  if (!ok) return NextResponse.json({ error: 'send' }, { status: 502 })

  const autoReply = language === 'ja'
    ? {
        subject: '【kansei.info】お問い合わせを受け付けました',
        text: [
          `${name} 様`,
          '',
          'kansei.info へお問い合わせいただき、ありがとうございます。',
          '以下の内容で受け付けました。通常2〜3営業日以内にご返信いたします。',
          '',
          `【種別】${typeLabel}`,
          `【会社・所属】${company || '未入力'}`,
          '',
          '※このメールは送信専用アドレスからの自動送信です。',
          '　お心当たりのない場合は、お手数ですが破棄してください。',
          '',
          '---',
          'kansei.info（Kansei Research Project）',
          '株式会社エックスブレーンズ　藤井 実彦',
          'https://kansei.info',
        ].join('\n'),
      }
    : {
        subject: '[kansei.info] We have received your inquiry',
        text: [
          `Dear ${name},`,
          '',
          'Thank you for contacting kansei.info.',
          'We have received the inquiry below and usually reply within two to three business days.',
          '',
          `Type of inquiry: ${typeLabel}`,
          `Organization: ${company || 'Not provided'}`,
          '',
          'This is an automatic message sent from a no-reply address.',
          'If you did not send this inquiry, please disregard this email.',
          '',
          '---',
          'kansei.info (Kansei Research Project)',
          'X-Brains Co., Ltd. — Mitsuhiko Fujii',
          'https://kansei.info',
        ].join('\n'),
      }

  // The auto-reply leaves out the message itself, so the form cannot be used to
  // send someone else's text to a stranger's address.
  // The inquiry is already delivered; a failed auto-reply should not fail the form.
  await sendMail({ to: email, ...autoReply })

  return NextResponse.json({ ok: true })
}
