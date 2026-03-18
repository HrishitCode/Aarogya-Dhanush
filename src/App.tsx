import { Navigate, Route, Routes } from 'react-router-dom'
import { Accordion } from './components/Accordion'
import { SiteLayout } from './components/SiteLayout'
import { pageByPath, pages } from './data/siteContent'
import type { BtcpPage, FellowshipPage, JourneyPage, AboutPage, PageData } from './types'

function Hero({
  title,
  eyebrow,
  subtitle,
  quote,
  supportText,
  image,
}: PageData['hero']) {
  return (
    <section className={`hero-block${image ? ' hero-block--with-image' : ''}`}>
      <div className="hero-copy">
        {eyebrow ? <p className="hero-eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {subtitle ? <p className="hero-subtitle">{subtitle}</p> : null}
        {quote ? <blockquote>{quote}</blockquote> : null}
        {supportText ? <p className="hero-support">{supportText}</p> : null}
      </div>

      {image ? (
        <div className="hero-media">
          <img className="hero-image" src={image.src} alt={image.alt} />
        </div>
      ) : null}
    </section>
  )
}

function AboutPageView({ page }: { page: AboutPage }) {
  return (
    <div className="page-stack">
      <Hero {...page.hero} />
      <section className="prose-card">
        {page.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>
    </div>
  )
}

function FellowshipPageView({ page }: { page: FellowshipPage }) {
  return (
    <div className="page-stack">
      <Hero {...page.hero} />

      <section className="prose-card">
        <h2>Where Thought Becomes Action</h2>
        {page.narrative.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>Highlights from the Fellowship Journey</h2>
          <p>{page.highlightsIntro}</p>
        </div>

        <div className="card-grid">
          {page.highlights.map((highlight) => (
            <article className="image-card" key={highlight.title}>
              <img
                className="image-card__media"
                src={highlight.image.src}
                alt={highlight.image.alt}
                loading="lazy"
              />
              <div className="image-card__body">
                <h3>{highlight.title}</h3>
                <p>{highlight.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function JourneyPageView({ page }: { page: JourneyPage }) {
  return (
    <div className="page-stack">
      <Hero {...page.hero} />

      <section className="prose-card">
        {page.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>LIT Framework in Action</h2>
        </div>

        <div className="metric-grid">
          {page.metrics.map((metric) => (
            <article className="metric-card" key={metric.label}>
              <span>{metric.value}</span>
              <p>{metric.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>{page.accordionTitle}</h2>
          <p>Expandable reflections from the fellowship journey, designed to mirror the original Google Site structure.</p>
        </div>
        <Accordion items={page.goals} />
      </section>
    </div>
  )
}

function BtcpPageView({ page }: { page: BtcpPage }) {
  return (
    <div className="page-stack">
      <Hero {...page.hero} />

      <section className="prose-card prose-card--emphasis">
        <p className="inline-link-copy">
          In knowledge partnership with{' '}
          <a href={page.partnerHref} target="_blank" rel="noreferrer">
            the Indian Cancer Society
          </a>
          .
        </p>
        <h2>The Seed</h2>
        {page.seed.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="dual-panel">
        <article className="prose-card">
          <h2>The Why</h2>
          {page.why.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>

        <article className="prose-card">
          <h2>Vision</h2>
          {page.vision.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul className="belief-list">
            {page.beliefs.map((belief) => (
              <li key={belief}>{belief}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>{page.journeyTitle}</h2>
          <p>Each panel captures the original movement from ideation to scale.</p>
        </div>
        <Accordion items={page.journey} />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>Act. Reflect. Transform.</h2>
        </div>

        <div className="timeline-grid">
          {page.timeline.map((item) => (
            <article className="timeline-card" key={`${item.date}-${item.title}`}>
              <p className="timeline-date">{item.date}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>Global Alignment: Arogya Dhanush and the SDGs</h2>
        </div>

        <div className="sdg-grid">
          {page.sdgs.map((sdg) => (
            <article className="sdg-card" key={sdg.title}>
              <h3>{sdg.title}</h3>
              <p>{sdg.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function PageRenderer({ page }: { page: PageData }) {
  switch (page.kind) {
    case 'about':
      return <AboutPageView page={page} />
    case 'fellowship':
      return <FellowshipPageView page={page} />
    case 'journey':
      return <JourneyPageView page={page} />
    case 'btcp':
      return <BtcpPageView page={page} />
    default:
      return null
  }
}

function PathRoute({ path }: { path: string }) {
  const page = pageByPath.get(path)

  if (!page) {
    return <Navigate to="/about" replace />
  }

  return <PageRenderer page={page} />
}

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Navigate to="/about" replace />} />
        {pages.map((page) => (
          <Route
            element={<PathRoute path={page.path} />}
            key={page.path}
            path={page.path}
          />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/about" replace />} />
    </Routes>
  )
}

export default App
