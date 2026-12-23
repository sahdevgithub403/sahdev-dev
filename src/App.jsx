import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Atom,
  Braces,
  Check,
  Coffee,
  Container,
  Copy,
  Database,
  FileCode2,
  Gauge,
  GitBranch,
  KeyRound,
  Leaf,
  Mail,
  Moon,
  Package,
  Palette,
  Radio,
  Route,
  Smartphone,
  Sun,
  Terminal,
  Webhook,
  Wind,
  Workflow,
  X,
} from 'lucide-react';
import PortfolioEffects from './components/PortfolioEffects';
import BackgroundAurora from './components/BackgroundAurora';
import ProjectsFolder from './components/ProjectsFolder';

const facts = [
  { k: 'CGPA', v: '8.6', s: '/ 10', d: 'B.Tech CSE, Centurion' },
  { k: 'Projects', v: '5', s: 'shipped', d: 'Full-stack, AI and backend' },
  { k: 'REST APIs', v: '27', s: 'built', d: 'JWT on every route' },
  { k: 'Certifications', v: '3', s: 'earned', d: 'Java · DSA · Career Edge' },
];

const tickerItems = [
  'Java',
  'Spring Boot',
  'React.js',
  'MySQL',
  'JWT',
  'Docker',
  'REST APIs',
  'WebSocket',
  'Tailwind CSS',
  'GitHub Actions',
];

const stackGroups = [
  {
    label: 'Languages',
    items: [
      { n: 'Java', I: Coffee },
      { n: 'JavaScript (ES6)', I: FileCode2 },
      { n: 'SQL', I: Terminal },
      { n: 'HTML5', I: Braces },
      { n: 'CSS3', I: Palette },
    ],
  },
  {
    label: 'Backend',
    items: [
      { n: 'Spring Boot', I: Leaf },
      { n: 'REST APIs', I: Webhook },
      { n: 'JDBC', I: Route },
      { n: 'JWT', I: KeyRound },
      { n: 'WebSocket', I: Radio },
    ],
  },
  {
    label: 'Frontend',
    items: [
      { n: 'React.js', I: Atom },
      { n: 'Tailwind CSS', I: Wind },
      { n: 'Hooks', I: Workflow },
      { n: 'Responsive UI', I: Smartphone },
    ],
  },
  {
    label: 'Data & DevOps',
    items: [
      { n: 'MySQL', I: Database },
      { n: 'Indexing', I: Gauge },
      { n: 'Docker', I: Container },
      { n: 'Maven', I: Package },
      { n: 'GitHub Actions', I: Workflow },
      { n: 'Git', I: GitBranch },
    ],
  },
];

const certs = [
  { tag: 'Certification', name: 'Java Full Stack Development', by: 'Wipro Talent Next' },
  { tag: 'Certification', name: 'Data Structures and Algorithms', by: 'GeeksforGeeks · Centurion' },
  { tag: 'Certification', name: 'Career Edge — Young Professional', by: 'TCS iON' },
];

const menu = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About me' },
  { id: 'stack', label: 'Tech stack' },
  { id: 'projects', label: 'My Projects' },
  { id: 'credentials', label: 'Certifications' },
  { id: 'contact', label: 'Get in touch' },
];

export default function App() {
  return (
    <>
      <PortfolioEffects />

      <a href="#about" className="pf-skip">
        Skip to content
      </a>

      <div className="pf-canvas" aria-hidden="true">
        <div className="pf-aurora pf-aurora-1" />
        <div className="pf-aurora pf-aurora-2" />
        <div className="pf-aurora pf-aurora-3" />
        <div className="pf-dots-base" />
        <div className="pf-spot" />
      </div>
      <BackgroundAurora />

      <div className="pf-cursor" aria-hidden="true" />

      <div className="pf-top">
        <div className="pf-progress">
          <div className="pf-progress-bar" />
        </div>
      </div>

      {/* ---------------- header ---------------- */}
      <header className="pf-head">
        <a href="#top" className="pf-brand">
          <b>Sahdev</b>
          <span>Full-stack dev</span>
        </a>
        <div className="pf-head-sec" aria-hidden="true">
          <span className="pf-head-sec-name">Intro</span>
        </div>
        <div className="pf-head-right">
          <a href="mailto:sahdeva403@gmail.com" className="pf-head-mail">
            sahdeva403@gmail.com
          </a>
          <button type="button" className="pf-theme" aria-label="Switch to light mode">
            <Sun className="icon-sun" size={19} strokeWidth={1.9} />
            <Moon className="icon-moon" size={19} strokeWidth={1.9} />
          </button>
          <button
            type="button"
            className="pf-toggle"
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="pf-menu"
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      {/* ---------------- overlay menu ---------------- */}
      <div
        id="pf-menu"
        className="pf-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden="true"
      >
        <button type="button" className="pf-overlay-close" aria-label="Close menu">
          <X size={16} strokeWidth={1.5} />
        </button>
        <nav className="pf-overlay-nav">
          {menu.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="pf-overlay-link"
              style={{ '--d': `${120 + i * 60}ms` }}
            >
              <i>{String(i + 1).padStart(2, '0')}</i>
              <b>{item.label}</b>
            </a>
          ))}
        </nav>
        <div className="pf-overlay-foot">
          <a href="mailto:sahdeva403@gmail.com" className="pf-mono">
            sahdeva403@gmail.com
          </a>
          <span className="pf-mono">+91 62021 57680</span>
          <span className="pf-mono">Bhubaneswar, IN</span>
        </div>
      </div>

      {/* ---------------- hero: one line over a hero-only gradient, then it splits ---------------- */}
      <section className="pf-hero" id="top" data-section="Intro">
        <div className="pf-hero-pin">
          <div className="pf-hero-veil" aria-hidden="true" />

          <a href="mailto:sahdeva403@gmail.com" className="pf-side">
            sahdeva403@gmail.com
          </a>

          <div className="pf-wrap pf-hero-scene">
            <div className="pf-hero-topline">
              <div className="pf-hero-kicker">
                <i />
                <span className="pf-mono">Open to fresher roles — 2026</span>
              </div>
              <p className="pf-hero-name">
                I am Sahdev<span className="pf-hero-name-dot" aria-hidden="true" />
              </p>
            </div>

            <h1 className="pf-sr-only">Sahdev Puran — full-stack developer</h1>

            <div className="pf-hero-stage">
              <p className="pf-hero-word pf-hero-word-l" aria-hidden="true">
                Full-stack
              </p>

              <div className="pf-figure">
                <div className="pf-portrait-wrap">
                  <span className="pf-portrait-ring" aria-hidden="true" />
                  <span className="pf-portrait-ring-2" aria-hidden="true" />
                  <div className="pf-portrait">
                    <img
                      src="/portfolio/sahdev-portrait.png"
                      alt="Sahdev Puran wearing a black hoodie with orange accents"
                      width={1530}
                      height={1530}
                      decoding="async"
                      fetchPriority="high"
                    />
                    <span className="pf-portrait-sheen" aria-hidden="true" />
                  </div>
                  <span className="pf-orbit-tag pf-ot-1" aria-hidden="true">
                    Java 21
                  </span>
                  <span className="pf-orbit-tag pf-ot-2" aria-hidden="true">
                    React
                  </span>
                  <span className="pf-orbit-tag pf-ot-3" aria-hidden="true">
                    Spring
                  </span>
                  <span className="pf-orbit-tag pf-ot-4" aria-hidden="true">
                    MySQL
                  </span>
                </div>
                <span className="pf-mono pf-figure-tag">Sahdev Puran · Bhubaneswar</span>
              </div>

              <p className="pf-hero-word pf-hero-word-r pf-outline" aria-hidden="true">
                Developer
              </p>
            </div>

            <div className="pf-hero-foot">
              <p className="pf-hero-sub">
                Hi! I&apos;m <b>Sahdev Puran</b>. I build fast, secure and responsive web
                applications — Java and Spring Boot on the server, React on the screen, MySQL
                underneath.
              </p>

              <div className="pf-hero-actions">
                <a href="#projects" className="pf-btn">
                  <span>See my work</span>
                  <ArrowRight size={15} strokeWidth={1.6} />
                </a>
                <a href="#contact" className="pf-ghost-link">
                  Get in touch
                </a>
              </div>
            </div>

            <div className="pf-scroll-cue" aria-hidden="true">
              <i /> Scroll to explore
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- ticker ---------------- */}
      <div className="pf-ticker" aria-hidden>
        <div className="pf-ticker-track">
          {[0, 1].map((copy) => (
            <div key={copy} style={{ display: 'flex' }}>
              {tickerItems.map((item) => (
                <span key={`${copy}-${item}`}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- about ---------------- */}
      <section className="pf-sec" id="about" data-section="About">
        <div className="pf-wrap">
          <div className="pf-sec-head pf-reveal">
            <Asterisk size={15} strokeWidth={1.6} />
            <span className="pf-sec-label">This is me</span>
            <i />
          </div>

          <h2 className="pf-disp pf-about-h pf-reveal" data-delay="60">
            I&apos;m Sahdev<span className="pf-dot" aria-hidden />
            <br />
            <span className="pf-outline">Builder by habit</span>
          </h2>

          <div className="pf-about-grid">
            <p className="pf-about-lead pf-reveal" data-delay="120">
              A computer science graduate from Bhubaneswar who would rather{' '}
              <b>ship one working feature</b> than describe ten planned ones. I finish what I start,
              and I test it before I say it works.
            </p>
            <div className="pf-about-body pf-reveal" data-delay="180">
              <p>
                I finish my B.Tech in Computer Science at Centurion University this year with an 8.6
                CGPA. The free hours went into five products of my own: TuloKitt, a coaching center
                CRM with a WhatsApp AI agent, a coding test platform, a shop management system and a
                banking backend. Each one taught me something the classroom could not — mostly how
                to trace one bug through four layers.
              </p>
              <p>
                I care about response times, clear API contracts and tests that say something. I am
                looking for a first role where the code review is honest and the work reaches real
                users.
              </p>
            </div>
          </div>

          <div className="pf-facts pf-reveal" data-delay="240">
            {facts.map((fact) => (
              <div className="pf-fact" key={fact.k}>
                <span className="pf-fact-k">{fact.k}</span>
                <span className="pf-fact-v">
                  <b data-count={fact.v} data-decimals={fact.v.includes('.') ? 1 : 0}>
                    {fact.v}
                  </b>
                  <span>{fact.s}</span>
                </span>
                <span className="pf-fact-d">{fact.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- stack ---------------- */}
      <section className="pf-sec" id="stack" data-section="Stack">
        <div className="pf-wrap">
          <div className="pf-sec-head pf-reveal">
            <Asterisk size={15} strokeWidth={1.6} />
            <span className="pf-sec-label">My stack</span>
            <i />
          </div>

          <div className="pf-stack-grid pf-reveal" data-delay="80">
            {stackGroups.map((group, i) => (
              <div className="pf-stack-col" key={group.label}>
                <h3>
                  {group.label} <i>{String(i + 1).padStart(2, '0')}</i>
                </h3>
                <div className="pf-stack-list">
                  {group.items.map((item) => {
                    const Icon = item.I;
                    return (
                      <span className="pf-stack-item" key={item.n}>
                        <Icon size={14} strokeWidth={1.5} />
                        {item.n}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- projects ---------------- */}
      <section className="pf-sec" id="projects" data-section="Projects">
        <div className="pf-wrap">
          <div className="pf-sec-head pf-reveal">
            <Asterisk size={15} strokeWidth={1.6} />
            <span className="pf-sec-label">My projects</span>
            <i />
          </div>

          <ProjectsFolder />
        </div>
      </section>

      {/* ---------------- credentials ---------------- */}
      <section className="pf-sec" id="credentials" data-section="Credentials">
        <div className="pf-wrap">
          <div className="pf-sec-head pf-reveal">
            <Asterisk size={15} strokeWidth={1.6} />
            <span className="pf-sec-label">Certifications</span>
            <i />
          </div>

          <div className="pf-certs pf-reveal" data-delay="80">
            <div className="pf-cert">
              <span>Degree · 2022 — 2026</span>
              <b>B.Tech, Computer Science &amp; Engineering</b>
              <i>Centurion University · CGPA 8.6</i>
            </div>
            {certs.map((cert) => (
              <div className="pf-cert" key={cert.name}>
                <span>{cert.tag}</span>
                <b>{cert.name}</b>
                <i>{cert.by}</i>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- contact ---------------- */}
      <section className="pf-contact" id="contact" data-section="Contact">
        <div className="pf-wrap">
          <div className="pf-sec-head pf-reveal">
            <Asterisk size={15} strokeWidth={1.6} />
            <span className="pf-sec-label">Get in touch</span>
            <i />
          </div>

          <h2 className="pf-disp pf-contact-h pf-reveal" data-delay="60">
            <span className="pf-outline">Let&apos;s build</span>
            <br />
            something<span className="pf-dot" aria-hidden />
          </h2>

          <div className="pf-contact-mail-row pf-reveal" data-delay="140">
            <a href="mailto:sahdeva403@gmail.com" className="pf-contact-mail">
              <Mail size={22} strokeWidth={1.3} /> sahdeva403@gmail.com
              <ArrowUpRight size={22} strokeWidth={1.3} />
            </a>
            <button
              type="button"
              className="pf-copy-btn"
              data-copy="sahdeva403@gmail.com"
              aria-label="Copy email address"
            >
              <Copy className="icon-copy" size={14} strokeWidth={1.8} />
              <Check className="icon-check" size={14} strokeWidth={2.2} />
              <span className="pf-copy-label">Copy</span>
            </button>
          </div>

          <div className="pf-socials pf-reveal" data-delay="200">
            <a
              href="https://github.com/sahdevgithub403"
              target="_blank"
              rel="noopener noreferrer"
              className="pf-social"
            >
              GitHub <ArrowUpRight size={13} strokeWidth={1.6} />
            </a>
            <a
              href="https://linkedin.com/in/sahdev-puran403"
              target="_blank"
              rel="noopener noreferrer"
              className="pf-social"
            >
              LinkedIn <ArrowUpRight size={13} strokeWidth={1.6} />
            </a>
            <a href="tel:+916202157680" className="pf-social">
              +91 62021 57680
            </a>
          </div>

          <div className="pf-foot">
            <span>Designed &amp; built by Sahdev Puran · 2026</span>
            <div className="pf-foot-links">
              <a href="#top">Back to top</a>
              <a href="mailto:sahdeva403@gmail.com">Email</a>
            </div>
          </div>
        </div>
      </section>

      <a href="#top" className="pf-pct" aria-label="Scroll progress — back to top">
        <span className="pf-pct-val">00%</span>
      </a>
    </>
  );
}
