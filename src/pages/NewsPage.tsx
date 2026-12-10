import { newsPosts } from '../config/news'
import { site } from '../config/site'

function Brand() {
  return <a className="brand" href={site.productWebsiteUrl} aria-label="Tasco home"><span className="brand-mark" aria-hidden="true">T</span><span>Tasco</span></a>
}

function NewsPage() {
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <div className="nav-wrap">
        <Brand />
        <nav className="news-nav" aria-label="Main navigation">
          <a href={site.productWebsiteUrl}>Home</a>
          <a href={`${site.productWebsiteUrl}#features`}>Features</a>
          <a href={`${site.productWebsiteUrl}#download`}>Download</a>
          <a href={`${site.productWebsiteUrl}news/`} aria-current="page">News</a>
        </nav>
        <a className="button button-small button-primary" href={site.discordUrl} target="_blank" rel="noreferrer">Join Discord <span className="arrow" aria-hidden="true">↗</span></a>
      </div>
    </header>

    <main id="main" className="news-page">
      <section className="news-hero section-wrap">
        <div className="news-hero-copy">
          <span className="hero-kicker"><span className="kicker-line"/> TASCO NEWSROOM <span className="kicker-chip">RELEASES & UPDATES</span></span>
          <h1>What’s new<br/><span>with Tasco.</span></h1>
          <p>Release reports, new features, and practical notes about games and Windows apps. Every report covers what changed and what has been verified.</p>
          <div className="news-hero-actions">
            <a className="button button-primary button-large" href={site.downloadUrl}>Download Tasco <span className="arrow" aria-hidden="true">↗</span></a>
            <a className="button button-quiet button-large" href="#latest-news">Browse updates <span className="arrow" aria-hidden="true">↓</span></a>
          </div>
        </div>
        <aside className="news-promise">
          <span className="eyebrow">EACH RELEASE REPORT</span>
          <div className="news-promise-row"><span>01</span><p>What changed and why it matters</p></div>
          <div className="news-promise-row"><span>02</span><p>New and improved features</p></div>
          <div className="news-promise-row"><span>03</span><p>Relevant games, apps, and compatibility notes</p></div>
          <div className="news-promise-row"><span>04</span><p>Known limitations and download link</p></div>
        </aside>
      </section>

      <section className="news-feed section-wrap" id="latest-news">
        <div className="news-feed-heading">
          <div><span className="eyebrow">THE TASCO CHANGELOG</span><h2>Updates that matter.</h2></div>
          <p>Only shipped changes and checked compatibility details belong in these reports.</p>
        </div>
        <div className="news-post-list">
          {newsPosts.map((post) => <article className="news-post" key={post.version}>
            <div className="news-post-meta"><span className="news-version">VERSION {post.version}</span><span>{post.publishedLabel}</span>{post.latest && <span className="news-latest"><i/> CURRENT RELEASE</span>}</div>
            <div className="news-post-heading"><div><span className="eyebrow">WINDOWS · TASCO RELEASE</span><h3>{post.title}</h3></div><p>{post.summary}</p></div>
            <div className="news-details-grid">
              <section className="news-detail-card"><span className="eyebrow">WHAT’S INCLUDED</span><ul>{post.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
              <section className="news-detail-card"><span className="eyebrow">GAMES & COMPATIBILITY</span><p>{post.games}</p></section>
              <section className="news-detail-card"><span className="eyebrow">APPS & WORKFLOWS</span><p>{post.apps}</p></section>
              <section className="news-detail-card news-notes-card"><span className="eyebrow">NOTES</span><ul>{post.notes.map((note) => <li key={note}>{note}</li>)}</ul><a className="inline-link" href={site.downloadUrl}>Get this release <span className="arrow" aria-hidden="true">↗</span></a></section>
            </div>
          </article>)}
        </div>
        <div className="news-feedback"><div><span className="eyebrow">HAVE A GAME OR APP REQUEST?</span><h3>Tell us what to check next.</h3><p>Share the title and your Tasco version in the community. Compatibility reports should be confirmed before they appear here.</p></div><a className="button button-quiet" href={site.discordUrl} target="_blank" rel="noreferrer">Suggest in Discord <span className="arrow" aria-hidden="true">↗</span></a></div>
      </section>
    </main>

    <footer className="site-footer news-footer"><div className="section-wrap"><div className="footer-main"><div className="footer-brand"><Brand/><p>{site.tagline}</p><span className="footer-caption">Official product news and release notes.</span></div><div className="footer-column"><span>PRODUCT</span><a href={site.productWebsiteUrl}>Home</a><a href={`${site.productWebsiteUrl}#features`}>Features</a><a href={`${site.productWebsiteUrl}#download`}>Download</a><a href={`${site.productWebsiteUrl}news/`}>News</a></div><div className="footer-column"><span>COMMUNITY</span><a href={site.discordUrl} target="_blank" rel="noreferrer">Discord</a><a href={site.repositoryUrl} target="_blank" rel="noreferrer">GitHub</a></div><div className="footer-column"><span>REPORTS</span><span className="footer-muted">Features and compatibility are listed per release.</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Tasco. All rights reserved.</span><span>Built by {site.creator.name} — {site.creator.handle}</span><a href="#main">Back to top ↑</a></div></div></footer>
  </>
}

export default NewsPage

