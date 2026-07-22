import { DOI_URL, PUBLICATION_URL } from './config'

export const paper = {
  title: 'Save → Plan → Impulse: A Cross-Platform Sequential Model of Short-Form Video Influence on Tourist Mobility in Car-Centric Rural Regions',
  author: 'Mitsuhiko Fujii',
  conference: 'HCI International 2026 / Social Computing and Social Media',
  publication: 'Springer Nature, Lecture Notes in Computer Science, Volume 16715, pp. 68–85',
  doi: '10.1007/978-3-032-31407-9_5',
  summaryJa: '那須地域で60日間に投稿した468本の動画と1,200件のコメントを分析し、Instagram、YouTube、TikTokが観光意思決定の異なる段階を支える傾向を示した研究です。個人の連続的移行ではなく、プラットフォーム別の行動意図分布として整理しています。',
  summaryEn: 'This study analyzes 468 original videos and 1,200 comments from a 60-day field deployment in Japan’s Nasu region. It identifies distinct platform-level response patterns: Instagram was associated primarily with saving and inspiration, YouTube with evaluation and planning, and TikTok with immediate action-oriented expressions. The findings describe aggregate behavioral distributions rather than verified individual transitions across platforms.',
  doiUrl: DOI_URL,
  publicationUrl: PUBLICATION_URL,
}

export const academicResources = [
  {
    type: 'PUBLISHED PAPER',
    title: 'Save → Plan → Impulse',
    description: 'Springer LNCS 16715に掲載されたHCII 2026発表論文。論文PDFは直接配布せず、DOIと出版社ページをご案内します。',
    language: 'EN',
    format: 'DOI',
    actions: [
      { label: 'View DOI', href: DOI_URL, download: false },
      { label: 'View Publication', href: PUBLICATION_URL, download: false },
    ],
  },
  {
    type: 'PRESENTATION SLIDES',
    title: 'HCII 2026 Presentation Slides',
    description: 'Save → Plan → Impulse / Mitsuhiko Fujii / Session S334 / 2026年7月31日 16:00–18:00 EDT。研究背景、方法、結果、限界を16枚で紹介します。',
    language: 'EN',
    format: 'PDF / SLIDES',
    actions: [{ label: 'Download Slides', href: '/press/academic/hcii-2026-presentation-slides.pdf', download: true }],
  },
  {
    type: 'ACADEMIC Q&A',
    title: 'Academic Q&A — English',
    description: '30 anticipated academic questions and answers covering methodology, theoretical contribution, limitations, generalizability, practical implications, and future work.',
    language: 'EN',
    format: 'PDF',
    actions: [{ label: 'Download Academic Q&A — English', href: '/press/academic/hcii-2026-academic-qa-en.pdf', download: true }],
  },
  {
    type: 'RESEARCH Q&A',
    title: '研究Q&A — 日本語',
    description: '方法論、理論的貢献、研究上の限界、一般化可能性、実務的示唆、今後の研究課題に分けて、全30問を公開用に整理しました。',
    language: 'JP',
    format: 'PDF',
    actions: [{ label: '研究Q&Aをダウンロード', href: '/press/academic/hcii-2026-research-qa-ja.pdf', download: true }],
  },
]

export const futureResearch = {
  current: 'HCII 2026',
  next: [
    'Self-Realization Navigation',
    'AI Employment Transition',
    'Human–AI Collaboration',
  ],
  descriptionJa: 'HCII 2026で得られた知見を起点として、人間の意思決定、自己実現支援、雇用転換、Human–AI Collaborationへ研究領域を展開していきます。',
  descriptionEn: 'Building on the HCII 2026 study, future research will explore human decision-making, Self-Realization Navigation, AI-supported employment transitions, and Human–AI Collaboration.',
}
