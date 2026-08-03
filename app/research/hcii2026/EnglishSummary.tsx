import Link from 'next/link'
import styles from './page.module.css'
import { links } from './content'

const findings = [
  ['Instagram', 'SAVE', 'People remember places for future visits.'],
  ['YouTube', 'PLAN', 'People compare, learn, and prepare before traveling.'],
  ['TikTok', 'IMPULSE', 'People experience immediate curiosity and spontaneous motivation to visit.'],
] as const

const data = [
  ['Observation Period', '60 Days'],
  ['Videos', '468'],
  ['Platforms', 'Instagram / YouTube / TikTok'],
  ['Total Impressions', '3 Million+'],
  ['Inter-rater Reliability', 'κ = 0.82'],
] as const

function EnHeading({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className={styles.enHeading}><p>{label}</p><h2>{children}</h2></div>
}

export default function EnglishSummary() {
  return (
    <article className={`${styles.page} ${styles.enPage}`} lang="en">
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">kansei.info</Link><span>›</span><Link href="/research">Research</Link><span>›</span><span>HCII 2026</span>
      </nav>

      <header className={`${styles.hero} ${styles.enHero}`}>
        <div className={styles.heroCopy}>
          <p className={styles.awardBadge}>BEST PAPER AWARD · HCII 2026</p>
          <p className={styles.kicker}>HCII 2026 / SPRINGER LNCS</p>
          <p className={styles.enPhilosophy}>From Local Practice to International Research.</p>
          <h1>From Local Practice<br />to International Research</h1>
          <p className={styles.enModel}>Save → Plan → Impulse</p>
          <p className={styles.awardStatement}>This study by the Kansei Research Project, operated by Xbrains Inc., received a Best Paper Award at HCI International 2026 in Montreal, Canada.</p>
          <p className={styles.enHeroSummary}>Understanding how Instagram, YouTube, and TikTok support different stages of tourist decision-making.</p>
          <p className={styles.heroLead}>A field-based research project exploring how digital experiences become real human actions.</p>
          <div className={styles.actions}>
            <a className="btn-primary" href={links.paper} target="_blank" rel="noreferrer">View publication ↗</a>
            <a className="btn-secondary" href="#en-overview">Read the summary</a>
            <Link className="btn-secondary" href="/press">Press resources</Link>
            <Link className="btn-secondary" href={links.contact}>Contact</Link>
          </div>
        </div>
        <aside className={styles.enSummaryCard}>
          <span>INTERNATIONAL RESEARCH SUMMARY</span>
          <p>This is a public introduction for international researchers, media, and potential collaborators.</p>
          <small>It is neither the full paper nor a literal translation of the Japanese page.</small>
        </aside>
      </header>

      <section className={styles.section} id="en-overview">
        <EnHeading label="ABOUT THIS PROJECT">What moves people to act in the age of AI?</EnHeading>
        <div className={styles.enTwoColumns}>
          <p>The Kansei Research Project explores how people discover places, remember experiences, make decisions, and finally take action.</p>
          <p>Psychology, Human-Computer Interaction (HCI), regional tourism, marketing, and AI are studied together as one connected system—rather than as separate technical fields.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.alt}`}>
        <EnHeading label="WHY THIS RESEARCH BEGAN">This research did not begin in a laboratory.</EnHeading>
        <div className={styles.enTwoColumns}>
          <div><p>It began while visiting local restaurants, cafés, and tourist attractions in Nasu, Japan.</p><p>Many places offered wonderful food, beautiful spaces, and memorable experiences. However, their value often failed to reach potential visitors online.</p></div>
          <blockquote className={styles.bigQuote}>Do different social media platforms influence tourist behavior in different ways?</blockquote>
        </div>
      </section>

      <section className={styles.section}>
        <EnHeading label="MAIN FINDING">Save → Plan → Impulse</EnHeading>
        <p className={styles.intro}>The study suggests that different platforms tend to support different stages of tourist decision-making.</p>
        <div className={styles.platformGrid}>
          {findings.map(([platform, stage, body], index) => <article className={styles.platformCard} key={platform}>
            <span className={styles.cardNumber}>0{index + 1}</span><p className={styles.platform}>{platform}</p><p className={styles.stage}>{stage}</p><p>{body}</p>
          </article>)}
        </div>
      </section>

      <section className={`${styles.section} ${styles.alt}`}>
        <EnHeading label="WHY NASU?">A car-oriented rural tourist destination</EnHeading>
        <div className={styles.enTwoColumns}><p>Visitors rarely make immediate travel decisions. Instead, they save information, compare options, discuss plans with family, and finally decide to travel.</p><p>This environment made it possible to observe different stages of tourist decision-making.</p></div>
      </section>

      <section className={`${styles.section} ${styles.dark}`}>
        <EnHeading label="RESEARCH DATA">Field observation at a glance</EnHeading>
        <div className={styles.enDataGrid}>{data.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      </section>

      <section className={styles.section}>
        <EnHeading label="PUBLICATION">Academic information</EnHeading>
        <dl className={styles.publication}>
          <div><dt>Conference</dt><dd>HCI International 2026</dd></div>
          <div><dt>Publisher</dt><dd>Springer Nature</dd></div>
          <div><dt>Series</dt><dd>Lecture Notes in Computer Science<br /><small>Volume 16715</small></dd></div>
          <div><dt>DOI</dt><dd><a href={links.doi} target="_blank" rel="noreferrer">10.1007/978-3-032-31407-9_5 ↗</a></dd></div>
          <div className={styles.wide}><dt>Paper</dt><dd>Save → Plan → Impulse:<br />A Cross-Platform Sequential Model of Short-Form Video Influence on Tourist Mobility in Car-Centric Rural Regions</dd></div>
        </dl>
      </section>

      <section className={`${styles.section} ${styles.alt}`}>
        <EnHeading label="ABOUT KANSEI RESEARCH">A broader, ongoing research project</EnHeading>
        <div className={styles.enTwoColumns}><p>The Kansei Research Project integrates psychology, Human-Computer Interaction, regional tourism, AI, marketing, and human decision-making through practical fieldwork, books, reports, and international publications.</p><p>Rather than studying technology alone, the project explores how digital experiences become real human actions.</p></div>
        <div className={styles.chips}>{['Psychology', 'Human-Computer Interaction', 'Regional Tourism', 'AI', 'Marketing', 'Human Decision Making'].map(item => <span key={item}>{item}</span>)}</div>
      </section>

      <section className={styles.section}>
        <EnHeading label="PRACTICAL IMPACT">From academic findings to regional practice</EnHeading>
        <div className={styles.enTwoColumns}><p>The goal of this research is not only academic publication. Findings are translated into practical tools for local businesses, tourism organizations, and regional communities.</p><p>Research and real-world practice continue to inform each other.</p></div>
      </section>

      <section className={`${styles.section} ${styles.alt}`}>
        <EnHeading label="FUTURE WORK">This study represents an initial step.</EnHeading>
        <div className={styles.enTwoColumns}><p>Future research will investigate actual tourist visits, multiple regions, different business categories, long-term behavioral patterns, and AI-supported tourism experiences.</p><p>The long-term goal is to better understand how digital experiences can support meaningful human decisions.</p></div>
      </section>

      <section className={styles.section}>
        <EnHeading label="ABOUT THE AUTHOR">Mitsuhiko Fujii</EnHeading>
        <div className={styles.profile}><div className={styles.roles}><span>Researcher</span><span>Founder of Xbrains Inc.</span></div><div><p>Graduated from Aoyama Gakuin University, Department of Psychology. His work focuses on human decision-making, digital experiences, regional tourism, and Human-Computer Interaction.</p><p>Through books, field research, and international publications, he studies one central question: Why do people finally decide to act?</p><Link className="btn-secondary" href={links.profile}>About the author →</Link></div></div>
      </section>

      <section className={`${styles.section} ${styles.contact}`}>
        <EnHeading label="CONTACT">Research collaboration, media, and speaking</EnHeading>
        <div className={styles.contactGrid}><div><p>We welcome inquiries regarding research collaboration, media interviews, and speaking invitations.</p><ul><li>Research Collaboration</li><li>Media Interview</li><li>Speaking Invitation</li></ul></div><aside><Link className={styles.contactButton} href={links.contact}>Contact →</Link></aside></div>
      </section>

      <footer className={styles.enFooter}>
        <p>This page provides a public summary of the research. For academic citation, please refer to the Springer publication.</p>
        <span>DOI</span><a href={links.doi} target="_blank" rel="noreferrer">10.1007/978-3-032-31407-9_5</a>
      </footer>
    </article>
  )
}
