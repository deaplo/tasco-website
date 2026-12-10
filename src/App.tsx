import { useEffect, useMemo, useState } from 'react'
import type { CSSProperties, FormEvent, ReactNode } from 'react'
import { demoProcesses, features, releaseNotes, site } from './config/site'

const dashboardScreenshot = new URL('../tasco-dashboard.png', import.meta.url).href

const metrics = {
  CPU: { value: '37%', detail: 'Processor load', points: [31, 37, 32, 44, 39, 47, 41, 38, 51, 42, 45, 37, 48, 41, 54, 46, 50, 39, 45, 37] },
  GPU: { value: '64%', detail: 'Graphics utilization', points: [50, 52, 56, 54, 60, 63, 58, 68, 65, 59, 72, 66, 71, 62, 67, 64, 75, 63, 69, 64] },
  RAM: { value: '8.4 GB', detail: 'Memory in use', points: [41, 43, 42, 45, 47, 46, 48, 49, 48, 52, 50, 54, 53, 51, 55, 56, 54, 57, 55, 58] },
  FPS: { value: '144', detail: 'Frames per second', points: [66, 69, 65, 73, 68, 74, 71, 78, 73, 75, 69, 77, 71, 79, 75, 82, 74, 78, 72, 80] },
}
type MetricName = keyof typeof metrics

function Logo({ small = false }: { small?: boolean }) {
  return <a className={`brand${small ? ' brand-small' : ''}`} href="#home" aria-label="Tasco home">
    <span className="brand-mark" aria-hidden="true">T</span><span>Tasco</span>
  </a>
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
}

function RealDashboardScreenshot({ className = '' }: { className?: string }) {
  return <img className={className} src={dashboardScreenshot} alt="Tasco App real dashboard showing system performance, processes, gaming tools, and device information." />
}

function MetricDashboard({ onToast, focus = 'all' }: { onToast: (message: string) => void; focus?: 'all' | 'processes' }) {
  const processOnly = focus === 'processes'
  const [active, setActive] = useState<MetricName>('CPU')
  const [query, setQuery] = useState('')
  const [sortCpu, setSortCpu] = useState(true)
  const selected = metrics[active]
  const rows = useMemo(() => demoProcesses
    .filter((process) => process.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sortCpu ? b.cpu - a.cpu : a.name.localeCompare(b.name)), [query, sortCpu])
  const points = selected.points.map((value, index) => `${(index / (selected.points.length - 1)) * 560},${150 - value * 1.3}`).join(' ')

  return <div className={`dashboard-shell${processOnly ? ' focus-processes' : ''}`} aria-label="Illustrative Tasco dashboard preview. All values are sample data.">
    <div className="dashboard-top"><div className="dashboard-title"><span className="live-dot" />{processOnly ? 'Process manager' : 'System overview'}</div><span className="demo-label">SAMPLE DATA</span></div>
    {!processOnly && <div className="metric-grid">
      {(['CPU', 'GPU', 'RAM', 'FPS'] as MetricName[]).map((metric) => <button key={metric} className={`metric-card${active === metric ? ' active' : ''}`} onClick={() => setActive(metric)} aria-pressed={active === metric}>
        <span className="metric-label">{metric}</span><strong>{metrics[metric].value}</strong><span className="metric-hint">{metric === active ? 'Selected metric' : 'View metric'}</span>
      </button>)}
    </div>}
    <div className="dashboard-lower">
      {!processOnly && <section className="chart-card" aria-label={`${active} sample chart`}>
        <div className="mock-card-head"><div><span className="eyebrow">PERFORMANCE</span><h3>{active} activity</h3></div><span className="chart-value">{selected.value}</span></div>
        <div className="chart-stat">{selected.detail}<span>Last 60 seconds</span></div>
        <svg className="chart-svg" viewBox="0 0 560 160" role="img" aria-label={`${active} graph with sample values`}>
          <defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ed2939" stopOpacity=".35"/><stop offset="1" stopColor="#ed2939" stopOpacity="0"/></linearGradient></defs>
          {[35, 75, 115, 150].map((y) => <line key={y} x1="0" x2="560" y1={y} y2={y} className="chart-grid"/>)}
          <polygon points={`0,160 ${points} 560,160`} fill="url(#chart-fill)" />
          <polyline points={points} className="chart-line" />
        </svg>
        <div className="chart-legend"><span><i className="legend-red" />{active}</span><span>Example visualization</span></div>
      </section>}
      <section className="process-card">
        <div className="mock-card-head"><div><span className="eyebrow">PROCESS MANAGER</span><h3>Running apps</h3></div><span className="process-count">{rows.length} DEMO</span></div>
        <label className="search-box"><span aria-hidden="true">⌕</span><input aria-label="Search sample processes" placeholder="Search processes" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <div className="process-table-wrap"><table className="process-table"><thead><tr><th>Process</th><th>PID</th><th><button className="table-sort" onClick={() => setSortCpu(!sortCpu)} aria-label="Toggle process sorting by CPU">CPU ↕</button></th><th>RAM</th><th className="extra-col">Threads</th><th className="extra-col">User</th></tr></thead><tbody>
          {rows.map((process) => <tr key={process.pid}><td><span className="process-icon">{process.name[0]}</span>{process.name}</td><td>{process.pid}</td><td>{process.cpu.toFixed(1)}%</td><td>{process.ram} MB</td><td className="extra-col">{process.threads}</td><td className="extra-col">{process.user}</td></tr>)}
          {rows.length === 0 && <tr><td colSpan={processOnly ? 6 : 4} className="empty-row">No sample processes match.</td></tr>}
        </tbody></table></div>
        <div className="process-card-foot"><span>Threads · User · Path</span><button className="text-action" onClick={() => onToast('Demo only — no process was ended.')}>End task <span aria-hidden="true">×</span></button></div>
      </section>
    </div>
    <div className="dashboard-foot"><span><i className="status-indicator"/> Local preview</span><span>All numbers shown are illustrative sample data</span></div>
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const [toast, setToast] = useState('')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => { setCompact(window.scrollY > 24); setShowTop(window.scrollY > 700) }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) { nodes.forEach((node) => node.classList.add('is-visible')); return }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.12 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3400)
    return () => window.clearTimeout(timer)
  }, [toast])

  const showToast = (message: string) => setToast(message)
  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(data.get('subject') || 'Hello from the Tasco website'))
    const body = encodeURIComponent(`From: ${data.get('name')} (${data.get('email')})\n\n${data.get('message')}`)
    window.location.href = `mailto:${site.contactEmail}?subject=${subject}&body=${body}`
    showToast('Opening your email app to send the message.')
  }
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(site.contactEmail); showToast('Email address copied.') }
    catch { window.location.href = `mailto:${site.contactEmail}` }
  }
  const navItems = [['Home', '#home'], ['Features', '#features'], ['Download', '#download'], ['News', `${site.productWebsiteUrl}news/`], ['About', '#about'], ['Contact', '#contact']]

  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className={`site-header${compact ? ' compact' : ''}`}>
      <div className="nav-wrap">
        <Logo />
        <button className="mobile-menu-toggle" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
        <nav className={`main-nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          {site.discordUrl && <ExternalLink href={site.discordUrl} className="nav-discord">Discord <Arrow diagonal /></ExternalLink>}
          {site.downloadUrl ? <ExternalLink href={site.downloadUrl} className="button button-small">Download <Arrow diagonal /></ExternalLink> : <a href="#download" className="button button-small">Get Tasco <Arrow /></a>}
        </div>
      </div>
    </header>

    <main id="main">
      <section className="hero section-wrap" id="home">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-copy" data-reveal>
          <div className="hero-kicker"><span className="kicker-line"/> A focused system utility <span className="kicker-chip">FOR WINDOWS</span></div>
          <h1>Your system.<br/><span>Under control.</span></h1>
          <p className="hero-lede">Tasco is a lightweight Windows Task Manager built for gamers, creators, developers, and power users. Monitor your system, manage processes, and keep your PC under control.</p>
          <div className="hero-actions">
            {site.downloadUrl ? <ExternalLink href={site.downloadUrl} className="button button-primary button-large">Download Tasco <Arrow diagonal /></ExternalLink> : <a href="#download" className="button button-primary button-large">Download Tasco <Arrow /></a>}
            <a href="#features" className="button button-quiet button-large">Explore features <Arrow /></a>
          </div>
          <div className="hero-meta"><span><i className="meta-dot"/> Built for Windows</span><span>Lightweight</span><span>Fast</span></div>
        </div>
        <div className="hero-product" data-reveal>
          <div className="product-orbit orbit-one"/><div className="product-orbit orbit-two"/>
          <div className="dashboard-shell real-dashboard-shell"><RealDashboardScreenshot className="real-dashboard-image" /></div>
          <div className="hero-float-chip"><span className="float-icon">⌁</span><span><b>Stay in the flow</b><small>See what your system is doing</small></span></div>
        </div>
        <a href="#intro" className="scroll-cue"><span/> Scroll to explore</a>
      </section>

      <section className="intro section-wrap section-space" id="intro" data-reveal>
        <div className="section-overline">THE TASCO APPROACH <span>01 / 06</span></div>
        <div className="intro-grid"><h2>Everything you need.<br/><span>Nothing you don't.</span></h2><div><p>Tasco brings useful system information into one focused view. Get the context you need without adding extra noise to your workflow.</p><a className="inline-link" href="#features">Explore what it can do <Arrow /></a></div></div>
        <div className="highlight-grid">
          <article className="highlight-card"><span className="highlight-number">01</span><div className="highlight-icon">⌁</div><h3>Lightweight</h3><p>Designed to stay responsive while you work, create, or play.</p></article>
          <article className="highlight-card"><span className="highlight-number">02</span><div className="highlight-icon">◈</div><h3>Powerful</h3><p>Bring system and process information together in one place.</p></article>
          <article className="highlight-card"><span className="highlight-number">03</span><div className="highlight-icon">⌖</div><h3>Gaming focused</h3><p>Performance context that fits naturally into a gaming workflow.</p></article>
        </div>
      </section>

      <section className="features-section section-wrap section-space" id="features">
        <div className="section-overline" data-reveal>TOOLS THAT KEEP YOU INFORMED <span>02 / 06</span></div>
        <div className="section-heading" data-reveal><div><h2>Know your system.<br/><span>Keep your focus.</span></h2></div><p>From quick checks to deeper process details, Tasco keeps essential system insights close at hand.</p></div>
        <div className="feature-grid">{features.map((feature, index) => <article className="feature-card" data-reveal key={feature.title} style={{ '--delay': `${(index % 3) * 70}ms` } as CSSProperties}>
          <span className="feature-icon" aria-hidden="true">{feature.icon}</span><span className="feature-index">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.text}</p><span className="feature-corner" aria-hidden="true">↗</span>
        </article>)}</div>
      </section>

      <section className="process-section section-wrap section-space" id="process">
        <div className="process-copy" data-reveal><div className="section-overline">PROCESS MANAGER <span>03 / 06</span></div><h2>Take control of<br/><span>every process.</span></h2><p>Search, sort, and inspect the apps running on your PC. Bring key details like CPU, memory, threads, user, and path into a clearer workflow.</p><ul className="check-list"><li>Find a process quickly</li><li>Sort the information that matters</li><li>Review useful process details</li></ul><span className="micro-note">Interactive preview uses example data only.</span></div>
        <div className="process-visual" data-reveal><MetricDashboard onToast={showToast} focus="processes" /></div>
      </section>

      <section className="audiences section-wrap section-space" id="gaming">
        <div className="section-overline" data-reveal>MADE FOR REAL WORKFLOWS <span>04 / 06</span></div>
        <div className="audience-grid">
          <article className="audience-card audience-gaming" data-reveal><div className="audience-art" aria-hidden="true"><span className="radar-ring ring-a"/><span className="radar-ring ring-b"/><span className="radar-center">T</span><span className="radar-tag">GPU · FPS</span></div><span className="eyebrow">FOR PLAYERS</span><h2>Built with gamers<br/>in mind.</h2><p>Know what is happening inside your PC while you play. Keep CPU, GPU, RAM, FPS, and background processes in view.</p><a className="inline-link" href="#showcase">See the interface <Arrow /></a></article>
          <article className="audience-card audience-creators" data-reveal><div className="creator-art" aria-hidden="true"><span className="creator-window window-back"/><span className="creator-window window-front"><i/><i/><i/><i/></span><span className="creator-chip">SYSTEM / READY</span></div><span className="eyebrow">FOR MAKERS</span><h2>Keep creating.<br/>Stay informed.</h2><p>Keep an eye on system resources while recording, streaming, editing, developing, or running multiple applications.</p><a className="inline-link" href="#download">Explore Tasco <Arrow /></a></article>
        </div>
      </section>

      <section className="why-section section-wrap section-space" id="why">
        <div className="section-overline" data-reveal>DESIGNED WITH INTENTION <span>05 / 06</span></div>
        <div className="why-layout" data-reveal><div><h2>Why Tasco?</h2><p>A focused companion for people who want system information to feel easier to scan and use.</p></div><div className="compare-card"><div className="compare-head"><span>DESIGNED FOR</span><span>WINDOWS TASK MANAGER</span><span>TASCO</span></div>
          {[['Everyday process checks', '✓', '✓'], ['Gaming performance context', '—', '✓'], ['Performance visualization', '—', '✓'], ['Quick system overview', '✓', '✓'], ['Dedicated gaming tools', '—', '✓']].map(([label, windows, tasco]) => <div className="compare-row" key={label}><span>{label}</span><span className={windows === '✓' ? 'check-muted' : 'dash'}>{windows}</span><span className="check-red">{tasco}</span></div>)}
          <p className="compare-note">Feature descriptions are illustrative and do not claim benchmark superiority over Windows Task Manager.</p>
        </div></div>
      </section>

      <section className="showcase-section section-wrap section-space" id="showcase">
        <div className="section-overline" data-reveal>THE TASCO INTERFACE <span>06 / 06</span></div>
        <div className="section-heading" data-reveal><div><h2>Clarity at a<br/><span>glance.</span></h2></div><p>See the real Tasco App interface as it appears on Windows, with system performance, FPS, processes, and gaming tools in one view.</p></div>
        <figure className="product-screenshot-card" data-reveal><RealDashboardScreenshot className="product-screenshot-image"/><figcaption className="gallery-caption"><span>01 / TASCO APP DASHBOARD</span><span>Real product screenshot · Windows</span></figcaption></figure>
      </section>

      <section className="download-section section-wrap" id="download">
        <div className="download-glow" aria-hidden="true"/><div className="download-copy" data-reveal><span className="eyebrow">TASCO FOR WINDOWS</span><h2>Ready to take<br/><span>control?</span></h2><p>Download Tasco for a focused way to monitor and manage your Windows system.</p>
          <div className="download-actions">{site.downloadUrl ? <ExternalLink href={site.downloadUrl} className="button button-primary button-large">Download Tasco <Arrow diagonal /></ExternalLink> : <button className="button button-primary button-large" disabled title="The official release link has not been configured yet">Download link coming soon</button>}
            {site.releasesUrl && <ExternalLink href={site.releasesUrl} className="button button-quiet button-large">View release notes <Arrow diagonal /></ExternalLink>}</div>
          <div className="download-hints"><span>Windows</span><span>Free download</span><span>Latest release · v{site.version}</span></div>
        </div>
        <div className="release-card" data-reveal><div className="release-card-head"><span className="release-orbit">T</span><div><span className="eyebrow">PRODUCT DETAILS</span><h3>Stay in the loop</h3></div></div><div className="release-row"><span>Latest version</span><strong>v{site.version}</strong></div><div className="release-row"><span>Platform</span><strong>{site.platform}</strong></div><div className="release-row"><span>License</span><strong>{site.license}</strong></div><div className="release-row"><span>Status</span><strong className="status-active"><i/> {site.status}</strong></div><p className="release-note">The latest Tasco release is available to download for free.</p></div>
      </section>

      <section className="releases section-wrap section-space" id="releases"><div className="section-overline" data-reveal>PRODUCT UPDATES <span>RELEASE NOTES</span></div><div className="releases-heading" data-reveal><h2>What's new.</h2><div><p>See what is included in the latest Tasco release.</p><a className="inline-link" href={`${site.productWebsiteUrl}news/`}>Read all news <Arrow /></a></div></div><div className="release-list">{releaseNotes.map((release) => <article className="release-item" key={release.version} data-reveal><span className="release-version">v{release.version}</span><div><h3>{release.title}</h3><p>{release.text}</p></div><span className="release-current">{release.version === site.version ? "LATEST RELEASE" : "PREVIOUS RELEASE"}</span></article>)}</div></section>

      <section className="about-section section-wrap section-space" id="about">
        <div className="section-overline" data-reveal>THE PEOPLE BEHIND THE PRODUCT <span>ABOUT</span></div>
        <div className="about-grid"><div className="creator-card" data-reveal><div className="creator-avatar" aria-hidden="true">D<span/></div><span className="eyebrow">THE DEVELOPER</span><h2>{site.creator.name}</h2><p className="handle">{site.creator.handle}</p><div className="role-list">{site.creator.roles.map((role) => <span key={role}>{role}</span>)}</div><div className="creator-links">
          {site.personalWebsiteUrl && <ExternalLink href={site.personalWebsiteUrl} className="creator-link">Personal website <Arrow diagonal /></ExternalLink>}
          {site.studioUrl && <ExternalLink href={site.studioUrl} className="creator-link">DEAPLO Studio <Arrow diagonal /></ExternalLink>}
          {site.developmentCompanyUrl && <ExternalLink href={site.developmentCompanyUrl} className="creator-link">MeM Development <Arrow diagonal /></ExternalLink>}
          {site.socials.github && <ExternalLink href={site.socials.github} className="creator-link">GitHub <Arrow diagonal /></ExternalLink>}
        </div></div><div className="about-copy" data-reveal><span className="eyebrow">A NOTE FROM THE CREATOR</span><h2>Built with curiosity.<br/><span>Made to be useful.</span></h2>{site.creator.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="studio-grid"><article><span className="eyebrow">INDEPENDENT STUDIO</span><h3>DEAPLO Studio</h3><p>{site.studioDescription}</p>{site.studioUrl && <ExternalLink href={site.studioUrl} className="inline-link">Visit DEAPLO Studio <Arrow diagonal /></ExternalLink>}</article><article><span className="eyebrow">DEVELOPMENT COMPANY</span><h3>MeM Development</h3><p>{site.developmentDescription}</p>{site.developmentCompanyUrl && <ExternalLink href={site.developmentCompanyUrl} className="inline-link">Visit MeM Development <Arrow diagonal /></ExternalLink>}</article></div><div className="future-site"><span>PERSONAL PORTFOLIO</span><p>A future home for projects, skills, and experience.</p>{site.personalWebsiteUrl ? <ExternalLink href={site.personalWebsiteUrl} className="inline-link">More about DEAPLO <Arrow diagonal /></ExternalLink> : <span className="future-pending">Website link will be added when available</span>}</div></div></div>
      </section>

      <section className="community-section section-wrap" id="community"><div className="community-card" data-reveal><div><span className="eyebrow">FOLLOW TASCO'S DEVELOPMENT</span><h2>Join the<br/><span>community.</span></h2><p>Get updates, share feedback, and connect as Tasco develops.</p></div><div className="community-links">{site.discordUrl && <ExternalLink className="community-link" href={site.discordUrl}>Discord <Arrow diagonal /></ExternalLink>}{site.socials.github && <ExternalLink className="community-link" href={site.socials.github}>GitHub <Arrow diagonal /></ExternalLink>}{Object.entries(site.socials).some(([key, value]) => key !== 'github' && Boolean(value)) ? Object.entries(site.socials).filter(([key, value]) => key !== 'github' && value).map(([key, value]) => <ExternalLink key={key} className="community-link" href={value!}>{key[0].toUpperCase() + key.slice(1)} <Arrow diagonal /></ExternalLink>) : <p className="community-pending">Discord and social links will appear here once provided.</p>}</div></div></section>

      <section className="contact-section section-wrap section-space" id="contact"><div className="section-overline" data-reveal>CONTACT <span>LET'S TALK</span></div><div className="contact-grid"><div data-reveal><h2>Have a thought<br/>about <span>Tasco?</span></h2><p>Questions, feedback, ideas, or collaboration — send a note to the developer.</p><div className="email-chip"><span className="email-icon">@</span><span><small>EMAIL</small><strong>{site.contactEmail}</strong></span><button onClick={copyEmail} aria-label="Copy email address">Copy</button></div></div><form className="contact-form" onSubmit={submitContact} data-reveal><div className="form-row"><label>Your name<input required name="name" autoComplete="name" placeholder="Name"/></label><label>Email address<input required name="email" type="email" autoComplete="email" placeholder="you@example.com"/></label></div><label>Subject<input required name="subject" placeholder="What would you like to talk about?"/></label><label>Message<textarea required name="message" rows={4} placeholder="Write your message…"/></label><div className="form-foot"><p>This static form opens your email app; no message is stored on this website.</p><button className="button button-primary" type="submit">Send message <Arrow /></button></div></form></div></section>
    </main>

    <footer className="site-footer"><div className="section-wrap"><div className="footer-main"><div className="footer-brand"><Logo/><p>{site.tagline}</p><span className="footer-caption">A Windows system-performance utility.</span></div><div className="footer-column"><span>PRODUCT</span><a href="#features">Features</a><a href="#download">Download</a><a href={`${site.productWebsiteUrl}news/`}>News</a><a href="#about">About Tasco</a><a href="#contact">Contact</a></div><div className="footer-column"><span>COMMUNITY</span>{site.discordUrl ? <ExternalLink href={site.discordUrl}>Discord</ExternalLink> : <span className="footer-muted">Discord link coming soon</span>}{site.socials.github && <ExternalLink href={site.socials.github}>GitHub</ExternalLink>}<a href="#community">Social links</a></div><div className="footer-column"><span>DEVELOPER</span><a href="#about">DEAPLO</a><a href="#about">DEAPLO Studio</a><a href="#about">MeM Development</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Tasco. All rights reserved.</span><span>Built by {site.creator.name} — {site.creator.handle}</span><a href="#home">Back to top ↑</a></div></div></footer>
    {showTop && <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>}
    <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
  </>
}

export default App

