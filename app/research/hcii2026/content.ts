export const links = {
  paper: 'https://doi.org/10.1007/978-3-032-31407-9_5',
  doi: 'https://doi.org/10.1007/978-3-032-31407-9_5',
  books: '/books',
  profile: '/about',
  contact: '/contact',
  xbrains: 'https://xbrains.jp',
  okyakusama: 'https://okyakusa-ma.com',
  clip: 'https://clip.air-s.jp',
  maps: 'https://map-s.site',
} as const

// TODO: Replace with the press contact address once confirmed.
// Leaving it blank keeps personal information off the public page and uses /contact instead.
export const MEDIA_EMAIL = ''

export const platforms = [
  {
    name: 'Instagram', stage: 'SAVE', title: '保存する',
    voice: '「いつか行きたい」「次の旅行の候補にしたい」',
    body: '場所を未来の訪問候補として記憶に残す役割を強く示しました。',
  },
  {
    name: 'YouTube', stage: 'PLAN', title: '計画する',
    voice: '「場所はどこですか」「営業時間を知りたい」「家族と行ってみたい」',
    body: '詳しい情報を確認し、比較し、具体的な訪問を計画する役割を強く示しました。',
  },
  {
    name: 'TikTok', stage: 'IMPULSE', title: '衝動が生まれる',
    voice: '「今すぐ行きたい」「今日行ってみよう」「ここ、気になる」',
    body: '短時間で感情を動かし、即時的な関心や訪問衝動を生む役割を強く示しました。',
  },
] as const

export const fieldStats = [
  ['60', 'DAYS', '観測期間'],
  ['468', 'VIDEOS', '分析対象動画'],
  ['3,000,000+', 'IMPRESSIONS', '総インプレッション'],
  ['3', 'PLATFORMS', 'Instagram / YouTube / TikTok'],
  ['κ = 0.82', 'RELIABILITY', '分類者間一致度'],
] as const

export const timeline = [
  ['01', '那須の店舗と場所を取材', '料理、店主、空間、風景など、まだ十分に知られていない地域の魅力を取材しました。'],
  ['02', '「なすぱらTV」を開始', 'YouTube、Instagram、TikTokを横断し、地域の店舗や場所を短い動画で発信しました。'],
  ['03', '視聴者反応の違いを発見', '同じ素材でも、プラットフォームによってコメントや反応が違うことに気づきました。'],
  ['04', '25日、44日、60日の段階的観測', '活動を一度限りの事例で終わらせず、期間ごとにデータを整理し、8本の調査レポートとして記録しました。'],
  ['05', 'Save → Plan → Impulseモデルを構築', 'Instagram、YouTube、TikTokの違いを、旅行意思決定の連続した段階として整理しました。'],
  ['06', '書籍と英語版を出版', '研究過程と関連概念を、日本語・英語の書籍として体系化しました。'],
  ['07', 'HCII 2026採択・Springer掲載', 'フィールドから得た知見を学術論文として提出し、国際会議での査読を経て採択されました。'],
] as const

export const regionalUses = [
  ['Instagram', '未来の訪問候補として残してもらう', '写真や短い映像で店や場所の印象を記憶に残し、後から見つけ直せる状態をつくる。'],
  ['YouTube', '訪問前の不安を解消する', '場所、メニュー、価格、駐車場、店内の様子、店主の考えなどを伝え、比較検討と計画を支える。'],
  ['TikTok', '偶然の発見を生む', '料理の瞬間、驚き、風景、人物など、短時間で感情を動かす入口をつくる。'],
] as const

export const futureWork = [
  '実際の来訪行動との接続', '複数地域での再検証', '店舗業種別の比較',
  '動画表現と行動段階の関係', '保存から訪問までの時間差',
  'AIによる個別最適化', '地域店舗が自走できる動画支援',
] as const

export const researchThemes = [
  'Save → Plan → Impulse', '感性ドリブン地域DX', '観光記憶',
  '世界観マーケティング', 'Atmospheric UX', 'Pre-Meaning',
  'Human-side Alignment', 'AI時代の地域店舗', 'GEOとAI検索',
] as const
