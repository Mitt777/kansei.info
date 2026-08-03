import type { Metadata } from 'next'
import Link from 'next/link'
import LanguageSwitch from '@/components/LanguageSwitch'
import EnglishSummary from './EnglishSummary'
import styles from './page.module.css'
import {
  MEDIA_EMAIL,
  fieldStats,
  futureWork,
  links,
  platforms,
  regionalUses,
  researchThemes,
  timeline,
} from './content'

const pageTitle = 'HCII 2026 Best Paper Award受賞｜那須のSNS観光研究「Save → Plan → Impulse」'

const pageDescription = 'HCII 2026 Best Paper Award受賞。那須地域で実施した60日間・468本のSNS動画観測から、Instagramは保存、YouTubeは計画、TikTokは衝動という観光意思決定上の役割を示した研究成果です。'

export const metadata: Metadata = {
  metadataBase: new URL('https://kansei.info'),
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: 'https://kansei.info/research/hcii2026' },
  openGraph: {
    type: 'article',
    locale: 'ja_JP',
    url: 'https://kansei.info/research/hcii2026',
    siteName: 'kansei.info',
    title: pageTitle,
    description: pageDescription,
    images: [{ url: '/research/hcii2026/opengraph-image', width: 1200, height: 630, alt: 'HCII 2026 Save Plan Impulse research' }],
  },
  twitter: { card: 'summary_large_image', title: pageTitle, description: pageDescription },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ScholarlyArticle',
  headline: 'Save → Plan → Impulse: A Cross-Platform Sequential Model of Short-Form Video Influence on Tourist Mobility in Car-Centric Rural Regions',
  alternateHeadline: pageTitle,
  description: pageDescription,
  url: 'https://kansei.info/research/hcii2026',
  sameAs: links.doi,
  identifier: 'https://doi.org/10.1007/978-3-032-31407-9_5',
  author: { '@type': 'Person', name: 'Mitsuhiko Fujii', alternateName: '藤井 実彦', url: 'https://kansei.info/about' },
  publisher: { '@type': 'Organization', name: 'Springer Nature' },
  isPartOf: { '@type': 'PublicationVolume', name: 'Lecture Notes in Computer Science', volumeNumber: '16715' },
  about: ['Short-form video', 'Tourist mobility', 'Save Plan Impulse', 'Kansei Resonance', 'Nasu, Japan'],
  inLanguage: ['en', 'ja'],
  datePublished: '2026-07-31',
  award: 'HCI International 2026 Best Paper Award',
}

function SectionHeading({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className={styles.heading}><p>{label}</p><h2>{children}</h2></div>
}

export default function Hcii2026Page() {
  const contactHref = MEDIA_EMAIL ? `mailto:${MEDIA_EMAIL}` : links.contact

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <LanguageSwitch />
      <div className="lang-ja" lang="ja">
        <article className={styles.page}>
        <nav className={styles.breadcrumb} aria-label="パンくずリスト">
          <Link href="/">kansei.info</Link><span>›</span><Link href="/research">Research</Link><span>›</span><span>HCII 2026</span>
        </nav>

        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.awardBadge}>BEST PAPER AWARD · HCII 2026</p>
            <p className={styles.kicker}>HCII 2026 / SPRINGER LNCS</p>
            <h1>
              那須から始まったSNS観光研究が、<br />
              国際学会HCII 2026へ。
            </h1>
            <p className={styles.awardStatement}>
              株式会社エックスブレーンズが運営するKansei Research Projectによる本研究は、カナダ・モントリオールで開催されたHCI International 2026においてBest Paper Awardを受賞しました。
            </p>
            <p className={styles.heroSummary}>
              <b>Instagramは「保存」、YouTubeは「計画」、TikTokは「衝動」。</b><br />
              60日間・468本の動画観測から、SNSが旅行者の意思決定に果たす異なる役割を明らかにしました。
            </p>
            <p className={styles.heroLead}>
              栃木県那須地域をフィールドとして行ったSNS動画研究「Save → Plan → Impulse」が、国際会議HCI International 2026に採択され、SpringerのLecture Notes in Computer Scienceに掲載されました。
            </p>
            <div className={styles.actions}>
              <a className="btn-primary" href={links.paper} target="_blank" rel="noreferrer">論文情報を見る ↗</a>
              <a className="btn-secondary" href="#findings">研究の概要を読む</a>
              <a className="btn-secondary" href={contactHref}>取材・お問い合わせ</a>
            </div>
          </div>
          <aside className={styles.heroPanel} aria-label="研究成果の要約">
            <dl className={styles.quickFacts}>
              <div><dt>FIELD</dt><dd>栃木県 那須地域</dd></div>
              <div><dt>DATA</dt><dd>60日 / 468本 / 300万+</dd></div>
              <div><dt>MODEL</dt><dd>Save → Plan → Impulse</dd></div>
              <div><dt>PUBLICATION</dt><dd>Springer LNCS 16715</dd></div>
              <div><dt>AWARD</dt><dd>Best Paper Award · HCII 2026</dd></div>
            </dl>
          </aside>
        </header>

        <section className={styles.section} id="publication">
          <SectionHeading label="PUBLICATION INFORMATION">論文掲載情報</SectionHeading>
          <p className={styles.intro}>本研究は、栃木県那須地域における短尺SNS動画の実践と行動観測をもとに、プラットフォームごとに異なる観光意思決定上の役割を分析したものです。</p>
          <dl className={styles.publication}>
            <div className={styles.wide}><dt>論文タイトル</dt><dd lang="en">Save → Plan → Impulse:<br />A Cross-Platform Sequential Model of Short-Form Video Influence on Tourist Mobility in Car-Centric Rural Regions</dd></div>
            <div><dt>著者</dt><dd>Mitsuhiko Fujii<br /><small>藤井 実彦</small></dd></div>
            <div><dt>国際会議</dt><dd>HCI International 2026</dd></div>
            <div><dt>出版</dt><dd>Springer Nature<br /><small>Lecture Notes in Computer Science, Volume 16715</small></dd></div>
            <div><dt>DOI</dt><dd><a href={links.doi} target="_blank" rel="noreferrer">10.1007/978-3-032-31407-9_5 ↗</a></dd></div>
            <div><dt>発表日時</dt><dd>2026年7月31日<br /><small>16:00–18:00 EDT / Session S334</small></dd></div>
          </dl>
        </section>

        <section className={`${styles.section} ${styles.alt}`} id="findings">
          <SectionHeading label="WHAT WE FOUND">SNSは、すべて同じように<br />人を動かすわけではありません。</SectionHeading>
          <p className={styles.intro}>同じ場所を紹介する動画でも、投稿するプラットフォームによって、視聴者が示す反応には違いがありました。本研究では、その違いをSave、Plan、Impulseという三つの行動段階として整理しました。</p>
          <div className={styles.platformGrid}>
            {platforms.map((item, index) => <article className={styles.platformCard} key={item.name}>
              <span className={styles.cardNumber}>0{index + 1}</span><p className={styles.platform}>{item.name}</p>
              <p className={styles.stage}>{item.stage}</p><h3>{item.title}</h3><blockquote>{item.voice}</blockquote><p>{item.body}</p>
            </article>)}
          </div>
          <p className={styles.note}>本研究は、各プラットフォームの利用者全員が必ず同じ行動を取ると主張するものではありません。那須地域で投稿した動画への反応を行動意図として分類し、統計的な傾向の違いが観測されたことを示しています。</p>
        </section>

        <section className={styles.section}>
          <SectionHeading label="WHY NASU?">なぜ、那須だったのか。</SectionHeading>
          <div className={styles.twoColumns}><div>
            <p>那須は、鉄道駅や観光施設の周辺だけで観光行動が完結する地域ではありません。魅力的な店舗、宿泊施設、自然、文化施設が広い地域に点在し、多くの旅行者が自動車で移動します。</p>
            <p>動画を見た人は、その場ですぐに訪問できるとは限りません。一度保存し、場所や営業時間を調べ、家族や同行者と相談し、天候、距離、移動時間を考えてから訪れます。</p>
          </div><blockquote className={styles.bigQuote}>那須は、この研究の背景ではありません。<br /><br />人が場所を知り、記憶し、計画し、実際に移動するまでを観測するための、重要な研究フィールドでした。</blockquote></div>
        </section>

        <section className={`${styles.section} ${styles.dark}`}>
          <SectionHeading label="FIELD DATA">現場から得られた一次データ</SectionHeading>
          <div className={styles.stats}>{fieldStats.map(([value, unit, label]) => <div key={unit}><strong>{value}</strong><span>{unit}</span><p>{label}</p></div>)}</div>
          <div className={styles.statResult}><p>プラットフォームと行動分類の関連</p><strong>χ² = 168.15</strong><span>p &lt; .001　/　Cramér’s V = 0.42</span></div>
          <p className={styles.darkBody}>動画の再生数だけでは、人が実際にどのような意思を持ったのかは分かりません。本研究では視聴者コメントを読み、保存、比較検討、訪問計画、即時的な訪問意欲など、行動につながる表現を分類しました。その結果、三つのプラットフォームで行動意図の分布に明確な違いが確認されました。</p>
        </section>

        <section className={styles.section}>
          <SectionHeading label="FROM PRACTICE TO RESEARCH">一つの地域活動が、<br />国際研究になるまで。</SectionHeading>
          <p className={styles.intro}>この研究は、研究室の中から始まったものではありません。那須で魅力的な店舗や場所を訪ね、その価値が十分に伝わっていないことに気づいたことが、すべての出発点でした。</p>
          <ol className={styles.timeline}>
            {timeline.map(([num, title, body]) => <li key={num}><span>{num}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}
          </ol>
        </section>

        <section className={`${styles.section} ${styles.alt}`}>
          <SectionHeading label="RESEARCH BACKGROUND">この論文は、一本だけで<br />突然生まれたものではありません。</SectionHeading>
          <p className={styles.intro}>背景には、那須でのフィールドワーク、SNS動画の制作と観測、8本の調査レポート、日本語・英語13冊の関連出版があります。現場で生まれた疑問を記録し、言葉にし、構造化し、次の観測へつなげる継続的な研究アーカイブです。</p>
          <blockquote className={styles.statement}>AI時代に、人は何に心を動かされ、<br />どのように意思決定し、実際の行動へ移るのか。</blockquote>
          <div className={styles.chips}>{researchThemes.map(theme => <span key={theme}>{theme}</span>)}</div>
          <Link className="btn-secondary" href={links.books}>関連書籍・調査レポートを見る →</Link>
        </section>

        <section className={styles.section}>
          <SectionHeading label="CONCEPTUAL FRAMEWORK">Kansei Resonance<br />感性共鳴という解釈</SectionHeading>
          <div className={styles.twoColumns}><div><p>なぜ、同じ場所を紹介する動画でも、プラットフォームによって異なる反応が生まれるのでしょうか。</p><p>本研究では、その違いを単にアルゴリズムや動画尺だけの問題としてではなく、視聴する人、動画の表現、プラットフォームの文化と機能、訪問先となる地域の条件が重なり合った結果として捉えています。</p></div>
          <aside className={styles.definition}><span>IMPORTANT DISTINCTION</span><p lang="en">Kansei Resonance is an interpretive framework, not a causal model.</p><small>観測された傾向を理解するための解釈的枠組みであり、個人の行動を直接的に証明する因果モデルではありません。</small></aside></div>
        </section>

        <section className={`${styles.section} ${styles.alt}`}>
          <SectionHeading label="FOR REGIONAL TOURISM">地方観光のSNS発信を、<br />「同じ動画の横流し」で終わらせない。</SectionHeading>
          <p className={styles.intro}>プラットフォームが旅行者の意思決定の異なる段階を支えているなら、発信の目的も変える必要があります。</p>
          <div className={styles.useGrid}>{regionalUses.map(([name, title, body]) => <article key={name}><span>{name}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
          <p className={styles.note}>本研究は、特定のSNSに優劣を付けるものではありません。それぞれの特性を理解し、地域や店舗の目的に応じて組み合わせて活用することを提案しています。</p>
        </section>

        <section className={styles.section}>
          <SectionHeading label="FROM RESEARCH TO PRACTICE">研究成果を、<br />地域店舗が使える形へ。</SectionHeading>
          <p className={styles.intro}>株式会社エックスブレーンズでは、Save → Plan → Impulse、世界観設計、観光記憶、GEOなどの知見をもとに、店舗診断、SNS動画制作、地域情報設計、Google Maps・AI検索への対応などを実践しています。</p>
          <div className={styles.linkGrid}>
            <a href={links.okyakusama} target="_blank" rel="noreferrer"><strong>お客様.COM</strong><span>店舗の見え方と来店前不安を診断する</span>↗</a>
            <a href={links.clip} target="_blank" rel="noreferrer"><strong>clip.air-s.jp</strong><span>短い店舗動画を制作する</span>↗</a>
            <a href={links.maps} target="_blank" rel="noreferrer"><strong>map-s.site</strong><span>場所と地域の情報を整理する</span>↗</a>
            <a href={links.xbrains} target="_blank" rel="noreferrer"><strong>株式会社エックスブレーンズ</strong><span>研究成果の社会実装</span>↗</a>
          </div>
        </section>

        <section className={`${styles.section} ${styles.alt}`}>
          <SectionHeading label="FUTURE WORK">次に確かめなければならないこと。</SectionHeading>
          <div className={styles.twoColumns}><div><p>今回の研究は、那須地域におけるSNSコメントの行動分類に基づくものです。実際の来訪者数、位置情報、予約、購買、訪問後の再訪行動までを直接追跡した研究ではありません。</p><p>今後は地域、季節、業種、動画表現を広げながら、オンライン上の反応と実際の観光移動との関係を検証する必要があります。</p></div><ul className={styles.futureList}>{futureWork.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ul></div>
          <p className={styles.closing}>本研究は、最終的な答えではありません。地方観光において、SNSが人の記憶、計画、移動をどのようにつないでいるのかを考えるための、最初の実証的な一歩です。</p>
        </section>

        <section className={`${styles.section} ${styles.message}`}>
          <SectionHeading label="MESSAGE FROM THE AUTHOR">那須の現場から、世界へ。<br />そして、もう一度地域へ。</SectionHeading>
          <div className={styles.messageBody}><p>この研究を始めた理由は、学術論文を書くことではありませんでした。</p><p>那須には、料理、空間、人柄、風景に優れながら、その魅力が必要な人へ十分に届いていない店や場所が数多くあります。実際に訪れると素晴らしい。しかし、訪れる前には、その価値が見えない。私は、その状態を「もったいない」と感じました。</p><p>そこで動画を作り始め、視聴者の反応を観察するうちに、Instagram、YouTube、TikTokでは、人の動き方が違うのではないかと気づきました。</p><p>地域で生まれた小さな疑問が、データとなり、理論となり、国際会議で発表する研究になりました。この成果を発表や掲載だけで終わらせず、那須をはじめとする地域の店舗、観光関係者、これから地域発信に取り組む人たちへ返していきたいと考えています。</p><p className={styles.signature}>藤井 実彦<small>Mitsuhiko Fujii</small></p></div>
        </section>

        <section className={styles.section}>
          <SectionHeading label="RESEARCHER">藤井 実彦<br /><span lang="en">Mitsuhiko Fujii</span></SectionHeading>
          <div className={styles.profile}><div className={styles.roles}><span>HCI研究者</span><span>WEBマーケティングコンサルタント</span><span>漫画原作者</span><span>株式会社エックスブレーンズ代表</span></div><div><p>青山学院大学文学部教育学科心理学専攻卒。WEBマーケティングコンサルタントとして20年以上にわたり、人がどの瞬間に納得し、行動へ移るのかを研究・実践してきました。</p><p>漫画、WEB、SNS動画、地域フィールドワーク、AIを横断し、複雑な情報や目に見えにくい価値を、人が理解し行動できる構造へ翻訳することを専門としています。</p><Link className="btn-secondary" href={links.profile}>詳しいプロフィールを見る →</Link></div></div>
        </section>

        <section className={`${styles.section} ${styles.contact}`}>
          <SectionHeading label="MEDIA & CONTACT">取材・講演・共同研究について</SectionHeading>
          <div className={styles.contactGrid}><div><p>本研究、HCII 2026での発表、那須地域におけるSNS観光研究、地方店舗の情報発信、Save → Plan → Impulseモデルに関する取材・講演・共同研究のご相談を受け付けています。</p><ul><li>新聞・テレビ・WEBメディアの取材</li><li>自治体・観光協会向け説明</li><li>研究者・大学との共同研究</li><li>地域事業者向け講演</li><li>SNS・AI・地域DXに関する講演</li><li>研究データ・図版の確認</li></ul></div><aside><p>株式会社エックスブレーンズ<br />代表取締役　藤井 実彦</p>{MEDIA_EMAIL && <p><small>EMAIL</small><a href={`mailto:${MEDIA_EMAIL}`}>{MEDIA_EMAIL}</a></p>}<a className={styles.contactButton} href={contactHref}>取材・お問い合わせ →</a></aside></div>
        </section>
        </article>
      </div>
      <div className="lang-en" lang="en">
        <EnglishSummary />
      </div>
    </>
  )
}
