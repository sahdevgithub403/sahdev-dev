import { ArrowUpRight, Folder, FolderOpen, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const PROJECTS = [
  {
    index: '01',
    date: 'SEP 2026 — PRESENT',
    title: 'TuloKitt',
    highlight: '50+ tools · 44 run in-browser',
    desc: 'A mobile-first utility platform for image, PDF, unit, finance, QR code and generator tasks, backed by Spring Boot APIs.',
    points: [
      '44 of 50+ tools run entirely client-side with React 18 and Vite',
      'Spring Boot APIs for catalog, analytics, external proxies and caching',
      'JWT owner auth, rate limiting, MySQL with Flyway, Docker and OpenAPI',
    ],
    stack: 'Java 21 · Spring Boot · React 18 · Vite · MySQL · Flyway · Docker',
    href: 'https://github.com/sahdevgithub403/Tulodeck',
    hrefLabel: 'View TuloKitt on GitHub',
  },
  {
    index: '02',
    date: 'OCT — DEC 2026',
    title: 'Coaching Center CRM with WhatsApp AI Agent',
    highlight: 'Gemini AI · 4 admission stages',
    desc: 'An admission CRM that tracks student inquiries, sends bulk WhatsApp messages and automates course Q&A from uploaded PDFs.',
    points: [
      'Stage tracking (Lead, Demo Booked, Follow-up, Enrolled), bulk WhatsApp and CSV export',
      'Meta WhatsApp Cloud API + Gemini 2.5 Flash chatbot trained on uploaded PDFs',
      'Auto-logs new leads with live chat updates and manual counselor takeover',
    ],
    stack: 'React.js · Spring Boot · MySQL · WhatsApp Cloud API · Gemini 2.5 Flash',
    href: 'https://github.com/sahdevgithub403/Coaching-Center-CRM-with-WhatsApp-AI-Agent-',
    hrefLabel: 'View Coaching Center CRM with WhatsApp AI Agent on GitHub',
  },
  {
    index: '03',
    date: 'JAN — APR 2026',
    title: 'Coding Test Platform',
    highlight: '15+ REST APIs · 95% pass rate',
    desc: 'A test platform where candidates code inside throwaway Docker containers and recruiters see every result as it lands.',
    points: [
      '15+ REST APIs with JWT authentication and role-based access',
      'Real-time execution feedback over WebSocket (STOMP)',
      '95% test pass rate on the React client',
    ],
    stack: 'React.js · Spring Boot · MySQL · Docker',
    href: 'https://github.com/sahdevgithub403',
    hrefLabel: 'View Coding Test Platform on GitHub',
  },
  {
    index: '04',
    date: 'OCT — DEC 2025',
    title: 'Shop Management System',
    highlight: '12+ REST APIs · <150ms',
    desc: 'A shop back office bringing stock, orders and three roles together — admin, staff and customer — in one workspace.',
    points: [
      '12+ REST APIs with role-based route guards',
      'Live stock alerts and order notifications pushed in real time',
      'Sub-150ms answers after index tuning, 80% coverage',
    ],
    stack: 'React.js · Spring Boot · JWT · WebSocket',
    href: 'https://github.com/sahdevgithub403',
    hrefLabel: 'View Shop Management System on GitHub',
  },
  {
    index: '05',
    date: 'MAY — OCT 2024',
    title: 'Banking Management System',
    highlight: '50+ txn types · <200ms',
    desc: 'A transaction core in Java and JDBC, written to keep the money accurate first and every query fast second.',
    points: [
      '50+ transaction types on one modular Java engine',
      'ACID-safe writes with strict validation and exception paths',
      'Sub-200ms queries after schema normalisation',
    ],
    stack: 'Java · JDBC · MySQL · OOP',
    href: 'https://github.com/sahdevgithub403',
    hrefLabel: 'View Banking Management System on GitHub',
  },
];

export default function ProjectsFolder() {
  const stageRef = useRef(null);
  const timerRef = useRef(null);
  const hasAutoOpened = useRef(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsOpen(true);
      hasAutoOpened.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAutoOpened.current) return;
          hasAutoOpened.current = true;
          timerRef.current = window.setTimeout(() => {
            setIsOpen(true);
          }, 420);
          observer.disconnect();
        });
      },
      { threshold: 0.16 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleToggle = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    hasAutoOpened.current = true;
    setIsOpen((prev) => !prev);
  };

  const handleReplay = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsOpen(false);
    timerRef.current = window.setTimeout(() => {
      setIsOpen(true);
    }, 820);
  };

  return (
    <div
      ref={stageRef}
      className={`pf-folder-stage ${isOpen ? 'is-open' : 'is-closed'}`}
    >
      {/* Minimal control bar shown once rows emerge from the folder */}
      <div className="pf-folder-bar">
        <span className="pf-mono">
          <FolderOpen size={13} strokeWidth={1.7} aria-hidden="true" />
          05 selected projects
        </span>
        <div className="pf-folder-bar-btns">
          <button type="button" className="pf-folder-ctrl" onClick={handleReplay}>
            <RotateCcw size={12} strokeWidth={1.8} aria-hidden="true" />
            <span>Replay</span>
          </button>
          <button type="button" className="pf-folder-ctrl" onClick={handleToggle}>
            <Folder size={12} strokeWidth={1.8} aria-hidden="true" />
            <span>Pack</span>
          </button>
        </div>
      </div>

      {/* Centered tactile 3D folder (rows smoothly unfold straight out of it) */}
      <button
        type="button"
        className="pf-folder"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Pack projects back into folder' : 'Open projects folder'}
      >
        <span className="pf-folder-glow" aria-hidden="true" />
        <span className="pf-folder-back" aria-hidden="true">
          <span className="pf-folder-tab">PROJECTS</span>
        </span>
        <span className="pf-folder-sheets" aria-hidden="true">
          <i className="pf-sheet pf-sheet-1" />
          <i className="pf-sheet pf-sheet-2" />
          <i className="pf-sheet pf-sheet-3" />
        </span>
        <span className="pf-folder-front" aria-hidden="true">
          <span className="pf-folder-badge">05 FILES</span>
          <span className="pf-folder-label">Full-Stack Work</span>
          <span className="pf-folder-hint">Click to open</span>
        </span>
      </button>

      {/* Clean Swiss editorial index — zero boxes, zero corner cuts, pure typography */}
      <div className="pf-index pf-folder-grid">
        {PROJECTS.map((project, i) => (
          <article className={`pf-entry pf-folder-card pf-slot-${i}`} key={project.title}>
            <div className="pf-entry-id">
              <span className="pf-entry-num">{project.index}</span>
              <span className="pf-entry-date">{project.date}</span>
            </div>

            <div className="pf-entry-main">
              <h3 className="pf-entry-title">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isOpen ? 0 : -1}
                >
                  {project.title}
                </a>
              </h3>
              <p className="pf-entry-desc">{project.desc}</p>
              <span className="pf-entry-stack">{project.stack}</span>
            </div>

            <div className="pf-entry-detail">
              <span className="pf-entry-hi">{project.highlight}</span>
              <ul className="pf-entry-points">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-entry-link"
              aria-label={project.hrefLabel}
              tabIndex={isOpen ? 0 : -1}
            >
              <ArrowUpRight size={17} strokeWidth={1.7} />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
