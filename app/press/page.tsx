import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'
import { PRESS_EMAIL, futureSections, latestNews, photos, pressKitItems, pressReleases, researchAreas } from './content'
import { academicResources, futureResearch, paper } from './academic-content'
import { PRESS_PHOTOS_READY, PUBLIC_MODE } from './config'

export const metadata: Metadata = {
  metadataBase: new URL('https://kansei.info'),
  title: 'Press Center | Kansei Research',
  description: 'Kansei Research Projectの研究成果、報道資料、研究概要、プロフィール、写真素材を提供する公式Press Centerです。',
  alternates: { canonical: 'https://kansei.info/press' },
  robots: PUBLIC_MODE
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
  openGraph: {
    title: 'Press Center | Kansei Research',
    description: 'Resources for Media, Researchers and Partners.',
    url: 'https://kansei.info/press',
    siteName: 'kansei.info',
    type: 'website',
    locale: 'ja_JP',
    images: [{ url: '/images/hero-lab.jpg', width: 1200, height: 630, alt: 'Kansei Research Press Center' }],
  },
}

function Heading({ label, children }: { label: string; children: React.ReactNode }) {
  return <header className={styles.heading}><p>{label}</p><h2>{children}</h2></header>
}

export default function PressPage() {
  const visiblePhotos = PUBLIC_MODE
    ? photos
    : photos.map(([label, title]) => label === 'CERTIFICATE' ? ['RESEARCH', '研究資料（公開時に差し替え）'] as const : [label, title] as const)
  const visibleFutureSections = PUBLIC_MODE ? futureSections : futureSections.filter(([title]) => title !== 'Awards')

  return <main className={`${styles.page} press-page`}>
    <nav className={styles.breadcrumb} aria-label="パンくずリスト"><Link href="/">kansei.info</Link><span>›</span><span>Press Center</span></nav>

    <header className={styles.hero}>
      <Image src="/images/hero-lab.jpg" alt="" fill priority sizes="100vw" className={styles.heroImage} />
      <div className={styles.heroShade} />
      <div className={styles.heroCopy}>
        <p className={styles.kicker}>OFFICIAL MEDIA CENTER</p>
        <h1><span>Kansei Research</span>Press Center</h1>
        <p>Resources for Media,<br />Researchers and Partners</p>
      </div>
    </header>

    <section className={styles.section}>
      <Heading label="ABOUT">Kansei Researchについて</Heading>
      <div className={styles.twoColumns}>
        <div className={styles.prose}>
          <p>Kansei Research Project は、AI時代における人間の意思決定と行動を研究するプロジェクトです。</p>
          <p>心理学、Human-Computer Interaction（HCI）、地域観光、マーケティング、AIを横断し、現場で得られた知見を国際研究と社会実装へつなげることを目的としています。</p>
          <p>研究成果は、論文や書籍として発表するだけでなく、地域観光DXや情報発信の実践へ還元することを目指しています。</p>
        </div>
        <aside className={styles.definition}><span>PRESS CENTER</span><p>このページでは、Kansei Research Projectに関する最新の研究成果、報道資料、研究概要、プロフィール、写真素材などを公開しています。</p></aside>
      </div>
      <div className={styles.areas}>{researchAreas.map(area => <span key={area}>{area}</span>)}</div>
    </section>

    {PUBLIC_MODE && <section className={`${styles.section} ${styles.alt}`}>
      <Heading label="NEWS">最新情報</Heading>
      <div className={styles.newsGrid}>{latestNews.map(item => <article className={styles.newsCard} key={item.title}>
        <div><time>{item.date}</time><span>{item.category}</span></div><h3>{item.title}</h3><p>{item.summary}</p><Link href={item.href}>研究成果を見る →</Link>
      </article>)}</div>
    </section>}

    {PUBLIC_MODE && <section className={styles.section}>
      <Heading label="PRESS RELEASE">プレスリリース</Heading>
      <div className={styles.releaseList}>{pressReleases.map(item => <article key={item.title}>
        <time>{item.date}</time><div><h3>{item.title}</h3><nav aria-label={`${item.title}のダウンロード`}>
          {item.downloads.map(download => <a href={download.href} download key={download.label}>{download.label}<span>↓</span></a>)}
        </nav></div>
      </article>)}</div>
    </section>}

    <section className={`${styles.section} ${styles.dark}`}>
      <Heading label="PRESS KIT">報道・研究関係者向け資料</Heading>
      <p className={styles.sectionLead}>掲載、取材準備、研究紹介に必要な基本情報を、用途別のPDFにまとめています。</p>
      {PUBLIC_MODE && <a className={styles.downloadAll} href="/press/kansei-research-press-kit.zip" download><span>ALL FILES / ZIP</span><strong>Press Kitをまとめてダウンロード</strong><b>DOWNLOAD ↓</b></a>}
      <div className={styles.kitGrid}>{pressKitItems.map(([title, body, href]) => <a href={href} download className={styles.kitCard} key={title}>
        <span>PDF</span><h3>{title}</h3><p>{body}</p><b>DOWNLOAD ↓</b>
      </a>)}</div>
      <div className={styles.academicGuide}><p>発表論文、プレゼンテーション資料、日英の研究Q&amp;Aなどの詳細な学術資料は、Academic Resourcesからご覧いただけます。</p><p lang="en">Detailed academic materials, including the published paper, presentation slides, and bilingual research Q&amp;A, are available in Academic Resources.</p><a href="#academic-resources">Academic Resourcesを見る ↓</a></div>
    </section>

    <section className={`${styles.section} ${styles.academic}`} id="academic-resources">
      <Heading label="ACADEMIC RESOURCES">研究者・大学・観光関係者向け学術資料</Heading>
      <p className={styles.sectionLead}>Press Kitとは分けて、発表論文の書誌情報、公開用スライド、内部注記を除いた日英の研究Q&amp;Aを整理しています。</p>
      <article className={styles.paperDetail}>
        <div><span>PUBLISHED PAPER</span><h3>{paper.title}</h3></div>
        <dl><div><dt>Author</dt><dd>{paper.author}</dd></div><div><dt>Conference</dt><dd>{paper.conference}</dd></div><div><dt>Publication</dt><dd>{paper.publication}</dd></div><div><dt>DOI</dt><dd>{paper.doi}</dd></div></dl>
        <div className={styles.paperSummaries}><p lang="ja"><b>日本語要約</b>{paper.summaryJa}</p><p lang="en"><b>English Summary</b>{paper.summaryEn}</p></div>
        <nav><a href={paper.doiUrl} target="_blank" rel="noreferrer">View DOI ↗</a><a href={paper.publicationUrl} target="_blank" rel="noreferrer">View Publication ↗</a></nav>
      </article>
      <div className={styles.academicGrid}>{academicResources.map(resource => <article className={styles.academicCard} key={resource.title}>
        <span>{resource.type}</span><h3>{resource.title}</h3><p>{resource.description}</p><div className={styles.resourceMeta}><small>{resource.language}</small><small>{resource.format}</small></div><nav>{resource.actions.map(action => <a href={action.href} download={action.download} target={action.download ? undefined : '_blank'} rel={action.download ? undefined : 'noreferrer'} key={action.label}>{action.label}{action.download ? ' ↓' : ' ↗'}</a>)}</nav>
      </article>)}</div>
      <div className={styles.researchOutlook}>
        <article className={styles.futureResearch}>
          <span>FUTURE RESEARCH</span><h3>Current Researchから次の研究へ</h3>
          <div className={styles.researchPath}>
            <div><small>CURRENT RESEARCH</small><strong>✓ {futureResearch.current}</strong></div><b aria-hidden="true">↓</b>
            <div><small>NEXT</small>{futureResearch.next.map(item => <strong key={item}>{item}</strong>)}</div>
          </div>
          <p>{futureResearch.descriptionJa}</p><p lang="en">{futureResearch.descriptionEn}</p>
        </article>
        <aside className={styles.researchCollaboration}>
          <span>RESEARCH COLLABORATION</span><h3>共同研究について</h3>
          <p lang="en">If you are interested in collaborative research on HCI, AI, Tourism, or Self-Realization Navigation, please feel free to contact us.</p>
          <p>HCI、AI、地域観光、Self-Realization Navigationに関する共同研究にご関心がありましたら、お気軽にお問い合わせください。</p>
          <Link href="/contact">Contact / お問い合わせ →</Link>
        </aside>
      </div>
    </section>

    {PRESS_PHOTOS_READY && <section className={`${styles.section} ${styles.screenOnly}`}>
      <Heading label="PHOTOS">写真素材</Heading>
      <p className={styles.sectionLead}>公開時に高解像度の公式写真へ差し替えます。現在の画像はレイアウト確認用です。</p>
      <div className={styles.photoGrid}>{visiblePhotos.map(([label, title], index) => <figure key={label}>
        <div className={styles.photoPlaceholder}><span>PHOTO {String(index + 1).padStart(2, '0')}</span><small>REPLACE BEFORE PUBLICATION</small></div>
        <figcaption><span>{label}</span>{title}</figcaption>
      </figure>)}</div>
    </section>}

    <section className={`${styles.section} ${styles.alt} ${styles.printPageBreak}`}>
      <Heading label="PUBLICATIONS">出版・研究成果</Heading>
      <div className={styles.publications}>
        <article><span>ACADEMIC PAPER</span><h3>Save → Plan → Impulse</h3><p>A Cross-Platform Sequential Model of Short-Form Video Influence on Tourist Mobility in Car-Centric Rural Regions</p><a className={styles.doi} href="https://doi.org/10.1007/978-3-032-31407-9_5"><span>DOI</span><strong>10.1007/978-3-032-31407-9_5</strong><b>Springer ↗</b></a><dl><div><dt>Conference</dt><dd>HCI International 2026</dd></div><div><dt>Publisher</dt><dd>Springer Nature / LNCS</dd></div></dl></article>
        <article><span>BOOKS & REPORTS</span><h3>Books</h3><p>研究の背景となる書籍、調査レポート、理論フレームワークを日英で公開しています。</p><Link href="/books">Booksページを見る →</Link></article>
      </div>
    </section>

    <section className={`${styles.section} ${styles.screenOnly}`}>
      <Heading label="MEDIA COVERAGE">掲載・報道実績</Heading>
      <div className={styles.emptyState}><span>ARCHIVE IN PREPARATION</span><p>報道・掲載情報は公開後、媒体名、掲載日、記事リンクをカード形式で追加します。</p></div>
    </section>

    <section className={`${styles.section} ${styles.future} ${styles.screenOnly}`}>
      <Heading label="GROWING ARCHIVE">今後追加するアーカイブ</Heading>
      <div>{visibleFutureSections.map(([title, ja]) => <article key={title}><span>{title}</span><p>{ja}</p><small>COMING LATER</small></article>)}</div>
    </section>

    <section className={`${styles.section} ${styles.profile}`}>
      <Heading label="ABOUT THE RESEARCHER">研究者プロフィール</Heading>
      <div className={styles.twoColumns}><div><h3>藤井 実彦 <small>Mitsuhiko Fujii</small></h3><p>藤井実彦は、WEBマーケティング、漫画制作、地域フィールドワークを通じて、人が何に心を動かされ、どのように行動へ移るのかを研究しています。</p><p>青山学院大学文学部教育学科心理学専攻卒業。現在は、Kansei Research Projectを主宰し、地域観光DXとHuman-Computer Interactionをテーマに研究・実践を続けています。</p><Link href="/about">詳しいプロフィールを見る →</Link></div>
        <blockquote><span>RESEARCH PHILOSOPHY</span><p>Research begins in the field.<br />Its value is tested through research.<br />Its purpose is to return to society.</p><small>研究は現場から始まる。<br />研究によって価値が確かめられる。<br />そして、その成果は社会へ返される。</small></blockquote></div>
    </section>

    <section className={`${styles.section} ${styles.contact}`}>
      <Heading label="CONTACT">取材・講演・共同研究について</Heading>
      <div className={styles.contactGrid}><div><p>取材、講演、共同研究、自治体・観光協会との連携など、お気軽にお問い合わせください。</p><div className={styles.contactTags}><span>Media Interview</span><span>Speaking Invitation</span><span>Research Collaboration</span><span>Regional Partnership</span></div></div>
        <address><strong>Kansei Research Project</strong><span>株式会社エックスブレーンズ</span><span>藤井 実彦</span><a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a><span>〒203-0053<br />東京都東久留米市本町2-3-1</span><Link href="/contact">お問い合わせフォーム →</Link></address></div>
    </section>

    <footer className={styles.statement}><p>Research begins in the field. Its value is tested through research. Its purpose is to return to society.</p><small>研究は現場から始まり、社会へ戻る。</small><span>From Local Practice to International Research</span></footer>
  </main>
}
