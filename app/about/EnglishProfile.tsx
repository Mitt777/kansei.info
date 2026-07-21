import Image from 'next/image'
import Link from 'next/link'

const focusAreas = [
  'Human Decision-Making',
  'Human-Computer Interaction',
  'Digital Experience Design',
  'Regional Tourism',
  'AI and Human Agency',
  'Social Media Behavior',
]

const originalConcepts = [
  'Save → Plan → Impulse',
  'Kansei Resonance',
  'Sekaikan Marketing',
  'Atmospheric UX',
  'Pre-Meaning',
  'Human-side Alignment',
  'Contextual Continuity',
]

export default function EnglishProfile() {
  return (
    <article lang="en">
      <header className="ab-hero ab-en-hero">
        <div className="ab-hero-inner">
          <div>
            <div className="ab-portrait" aria-hidden="true">
              <Image src="/images/about-room.jpg" alt="" fill priority sizes="(max-width: 768px) 100vw, 560px" className="quiet-image" />
            </div>
            <div className="ab-label">International Profile</div>
            <h1 className="ab-name">Mitsuhiko Fujii</h1>
            <p className="ab-en-tagline">From field practice to research—and back to society.</p>
            <div className="ab-roles">
              <span className="ab-role">HCI Researcher</span>
              <span className="ab-role">Founder, Xbrains Inc.</span>
              <span className="ab-role">Web Marketing Consultant</span>
              <span className="ab-role">Manga Story Creator</span>
            </div>
            <p className="ab-lead">
              Fujii studies the moment when people understand, decide, and finally take action.
              His work connects psychology, Human-Computer Interaction, regional fieldwork,
              digital marketing, social media, and AI.
            </p>
          </div>
          <div className="ab-stats">
            <div className="ab-stat"><div className="ab-stat-val">20+</div><div className="ab-stat-label">Years in Practice</div></div>
            <div className="ab-stat"><div className="ab-stat-val">468</div><div className="ab-stat-label">Observed Videos</div></div>
            <div className="ab-stat"><div className="ab-stat-val">3M+</div><div className="ab-stat-label">Impressions</div></div>
            <div className="ab-stat"><div className="ab-stat-val">HCII</div><div className="ab-stat-label">International Research</div></div>
          </div>
        </div>
      </header>

      <div className="ab-body ab-en-body">
        <main>
          <section className="ab-section">
            <div className="ab-section-label">Background</div>
            <h2>Psychology, communication, and twenty years of practice</h2>
            <p>
              Born in Fukuoka in 1972 and raised in Shinjuku, Tokyo, Fujii graduated from
              Aoyama Gakuin University, where he studied psychology in the Department of Education.
              He has worked independently as a web marketing consultant for more than twenty years
              and is currently based in Nasu, Tochigi, Japan.
            </p>
            <p>
              His specialty is identifying why valuable ideas, places, and experiences fail to reach people,
              then restructuring them into forms that can be understood and acted upon.
            </p>
          </section>

          <section className="ab-section">
            <div className="ab-section-label">Research Philosophy</div>
            <h2>Marketing is the design of decision-making.</h2>
            <p>
              Fujii’s work began not in a laboratory but in business practice. Across restaurants,
              IT, software, entrepreneurship, publishing, and regional projects, he repeatedly observed
              the point at which information becomes conviction—and conviction becomes action.
            </p>
            <blockquote className="ab-en-quote">
              At what moment does a person become convinced enough to act?
            </blockquote>
            <p>
              This question now forms the common foundation of his research in HCI,
              social media behavior, regional tourism, and human-centered AI.
            </p>
          </section>

          <section className="ab-section">
            <div className="ab-section-label">HCII 2026 Research</div>
            <h2>Save → Plan → Impulse</h2>
            <p>
              Fujii’s paper was accepted for presentation at HCI International 2026 and publication
              in Springer Nature’s Lecture Notes in Computer Science.
            </p>
            <p>
              Based on sixty days of field observation in Nasu, the study examines how Instagram,
              YouTube, and TikTok tend to support different stages of tourist decision-making:
              saving a place for later, planning a visit, and experiencing an immediate impulse to act.
            </p>
            <Link href="/research/hcii2026" className="btn-secondary">Read the international research summary →</Link>
          </section>

          <section className="ab-section">
            <div className="ab-section-label">Field Research</div>
            <h2>Nasu as a living research field</h2>
            <p>
              Since 2024, Fujii has conducted field-based media and tourism research in the Nasu region.
              Through Nasupara TV, he has visited local restaurants, cafés, tourism facilities, and cultural sites,
              translating their often-invisible value into short-form video.
            </p>
            <p>
              The resulting observation data—468 videos and more than three million impressions—became
              the empirical foundation for the Save → Plan → Impulse model.
            </p>
            <Link href="/fieldwork/nasu" className="btn-secondary">Explore the Nasu fieldwork →</Link>
          </section>

          <section className="ab-section">
            <div className="ab-section-label">Books, Manga &amp; Film</div>
            <h2>Making complex subjects understandable</h2>
            <p>
              Since 2013, Fujii has worked as a manga story creator, author, producer, and researcher.
              His projects address social, economic, political, technological, and philosophical subjects
              by reading extensively, analyzing their underlying structure, and translating them into accessible narratives.
            </p>
            <div className="ab-en-highlights">
              <div><strong>13+</strong><span>manga, book, and publishing projects</span></div>
              <div><strong>70,000+</strong><span>copies for a major manga publication</span></div>
              <div><strong>#2</strong><span>overall on Amazon Japan</span></div>
              <div><strong>Film</strong><span>original story and production projects</span></div>
            </div>
            <Link href="/books" className="btn-secondary">Explore books and research reports →</Link>
          </section>

          <section className="ab-section">
            <div className="ab-section-label">Company</div>
            <h2>Xbrains Inc.</h2>
            <dl className="ab-en-company">
              <div><dt>Founded</dt><dd>March 2011</dd></div>
              <div><dt>Founder &amp; CEO</dt><dd>Mitsuhiko Fujii</dd></div>
              <div><dt>Location</dt><dd>Nasu, Tochigi, Japan</dd></div>
              <div><dt>Work</dt><dd>Web consulting, manga production, AI marketing, regional digital transformation</dd></div>
            </dl>
            <a href="https://xbrains.jp" target="_blank" rel="noopener noreferrer" className="ab-en-text-link">xbrains.jp ↗</a>
          </section>

          <section className="ab-section ab-en-contact">
            <div className="ab-section-label">Collaboration</div>
            <h2>Research, media, and speaking inquiries</h2>
            <p>
              Inquiries are welcome from researchers, universities, media organizations,
              tourism bodies, local governments, and businesses interested in HCI,
              regional tourism, social media behavior, and human-centered AI.
            </p>
            <Link href="/contact" className="btn-primary">Contact →</Link>
          </section>
        </main>

        <aside>
          <div className="ab-hcii">
            <div className="ab-hcii-label">HCII 2026 / SPRINGER LNCS</div>
            <div className="ab-hcii-title">Save → Plan → Impulse: A Cross-Platform Sequential Model of Short-Form Video Influence on Tourist Mobility in Car-Centric Rural Regions</div>
            <div className="ab-hcii-desc">An international HCI study derived from field observation in Nasu, Japan.</div>
          </div>

          <div className="ab-sidebar-card">
            <div className="ab-sidebar-label">Research Focus</div>
            {focusAreas.map(item => <div key={item} className="ab-sidebar-item">{item}</div>)}
          </div>

          <div className="ab-sidebar-card">
            <div className="ab-sidebar-label">Original Concepts</div>
            {originalConcepts.map(item => <div key={item} className="ab-sidebar-item">{item}</div>)}
          </div>

          <div className="ab-sidebar-card">
            <div className="ab-sidebar-label">Links</div>
            <div className="ab-sidebar-item"><Link href="/research" className="ab-en-text-link">Research archive →</Link></div>
            <div className="ab-sidebar-item"><Link href="/books" className="ab-en-text-link">Books →</Link></div>
            <div className="ab-sidebar-item"><Link href="/contact" className="ab-en-text-link">Contact →</Link></div>
          </div>
        </aside>
      </div>
    </article>
  )
}

