import { useEffect } from 'react';

/**
 * Motion for the portfolio: scroll progress, reveal on scroll, counters,
 * header state and the full-screen menu.
 */
export default function PortfolioEffects() {
  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- reveal ---------- */
    const revealTargets = Array.from(document.querySelectorAll('.pf-reveal, .pf-reveal-line'));
    let io = null;
    if (reduced) {
      revealTargets.forEach((el) => el.classList.add('is-in'));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = el.dataset.delay;
            if (delay) el.style.setProperty('--d', `${delay}ms`);
            el.classList.add('is-in');
            io?.unobserve(el);
          });
        },
        { rootMargin: '0px 0px -4% 0px', threshold: 0.01 }
      );
      revealTargets.forEach((el) => io?.observe(el));
    }

    /* ---------- counters ---------- */
    const counters = Array.from(document.querySelectorAll('[data-count]'));
    const runCounter = (el) => {
      const target = Number(el.dataset.count || 0);
      const decimals = Number(el.dataset.decimals || 0);
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(decimals);
      };
      requestAnimationFrame(tick);
    };
    const counterIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (reduced) {
            el.textContent = Number(el.dataset.count || 0).toFixed(Number(el.dataset.decimals || 0));
          } else {
            runCounter(el);
          }
          counterIO.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => counterIO.observe(el));

    /* ---------- theme ---------- */
    const root = document.querySelector('.pf');
    const themeBtn = document.querySelector('.pf-theme');
    const setTheme = (theme) => {
      root?.setAttribute('data-theme', theme);
      themeBtn?.setAttribute(
        'aria-label',
        theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
      );
      try {
        localStorage.setItem('pf-theme', theme);
      } catch {
        /* storage can be blocked; the choice then lasts for this page only */
      }
    };
    try {
      const stored = localStorage.getItem('pf-theme');
      if (stored === 'light' || stored === 'dark') {
        root?.setAttribute('data-theme', stored);
        themeBtn?.setAttribute(
          'aria-label',
          stored === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
        );
      } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        root?.setAttribute('data-theme', 'light');
        themeBtn?.setAttribute('aria-label', 'Switch to dark mode');
      }
    } catch {
      /* ignore */
    }
    const toggleTheme = () => {
      const next = root?.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      setTheme(next);
    };
    themeBtn?.addEventListener('click', toggleTheme);

    /* ---------- portrait follows the pointer ---------- */
    const stage = document.querySelector('.pf-hero-stage');
    let trackFrame = 0;
    let lastX = 0;
    let lastY = 0;
    const setTilt = (nx, ny) => {
      if (!stage) return;
      stage.style.setProperty('--ry', `${(-nx * 5).toFixed(2)}deg`);
      stage.style.setProperty('--rx', `${(-ny * 3.5).toFixed(2)}deg`);
    };
    const onTrack = (event) => {
      lastX = event.clientX;
      lastY = event.clientY;
      stage?.classList.add('is-tracking');
      if (trackFrame) return;
      trackFrame = requestAnimationFrame(() => {
        trackFrame = 0;
        if (!stage) return;
        const box = stage.getBoundingClientRect();
        const nx = Math.max(
          -1,
          Math.min(1, (lastX - (box.left + box.width / 2)) / (box.width / 2))
        );
        const ny = Math.max(
          -1,
          Math.min(1, (lastY - (box.top + box.height / 2)) / (box.height / 2))
        );
        setTilt(nx, ny);
      });
    };
    const onTrackLeave = () => {
      if (trackFrame) {
        cancelAnimationFrame(trackFrame);
        trackFrame = 0;
      }
      stage?.classList.remove('is-tracking');
      setTilt(0, 0);
    };
    const trackable = Boolean(stage && !reduced && window.matchMedia('(hover: hover)').matches);
    if (trackable) {
      stage?.addEventListener('pointermove', onTrack);
      stage?.addEventListener('pointerleave', onTrackLeave);
    }

    /* ---------- scroll progress + header + hero story (cached, zero layout thrash) ---------- */
    const bar = document.querySelector('.pf-progress-bar');
    const head = document.querySelector('.pf-head');
    const hero = document.querySelector('.pf-hero');
    const pctEl = document.querySelector('.pf-pct');
    const pctVal = document.querySelector('.pf-pct-val');
    if (hero && reduced) {
      hero.style.setProperty('--p', '1');
      hero.classList.add('is-revealed');
    }

    let maxScroll = 1;
    let heroTop = 0;
    let heroHeight = 0;
    let heroTravel = 0;
    let lastStory = -1;
    let lastPct = -1;
    let lastPctVisible = false;
    let lastScrolled = false;
    let lastRevealed = reduced;
    let lastPast = false;
    let frame = 0;

    const measure = () => {
      maxScroll = Math.max(1, html.scrollHeight - window.innerHeight);
      if (hero) {
        const rect = hero.getBoundingClientRect();
        heroTop = rect.top + window.scrollY;
        heroHeight = hero.offsetHeight;
        heroTravel = Math.max(0, heroHeight - window.innerHeight);
      }
    };

    const update = () => {
      frame = 0;
      const sy = window.scrollY;
      const p = Math.min(1, Math.max(0, sy / maxScroll));
      if (bar) bar.style.transform = `scaleX(${p.toFixed(4)}) translateZ(0)`;

      const pctInt = Math.round(p * 100);
      if (pctVal && pctInt !== lastPct) {
        lastPct = pctInt;
        pctVal.textContent = `${String(pctInt).padStart(2, '0')}%`;
      }
      const pctVis = sy > 140;
      if (pctEl && pctVis !== lastPctVisible) {
        lastPctVisible = pctVis;
        pctEl.classList.toggle('is-visible', pctVis);
      }

      const scrolled = sy > 40;
      if (head && scrolled !== lastScrolled) {
        lastScrolled = scrolled;
        head.classList.toggle('is-scrolled', scrolled);
      }

      if (hero && !reduced) {
        const raw = heroTravel > 8 ? (sy - heroTop) / heroTravel : 1;
        const clamped = Math.min(1, Math.max(0, raw));
        // Skip redundant CSS var writes once hero story is settled at 0 or 1
        if (Math.abs(clamped - lastStory) > 0.001) {
          lastStory = clamped;
          hero.style.setProperty('--p', clamped.toFixed(4));
        }
        const revealed = clamped >= 0.65;
        if (revealed !== lastRevealed) {
          lastRevealed = revealed;
          hero.classList.toggle('is-revealed', revealed);
        }
        // Pause idle hero animations when scrolled completely past the hero section
        const past = sy > heroTop + heroHeight + 80;
        if (past !== lastPast) {
          lastPast = past;
          hero.classList.toggle('is-past', past);
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('load', onResize, { passive: true });

    /* ---------- magnetic pull on CTAs, social pills & theme toggle ---------- */
    const magTargets = Array.from(document.querySelectorAll('.pf-btn, .pf-social, .pf-theme'));
    const magHandlers = [];
    if (trackable) {
      magTargets.forEach((el) => {
        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        };
        const onLeave = () => {
          el.style.transform = '';
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        magHandlers.push({ el, onMove, onLeave });
      });
    }

    /* ---------- dynamic section indicator in header ---------- */
    const sections = Array.from(document.querySelectorAll('[data-section]'));
    const secNameEl = document.querySelector('.pf-head-sec-name');
    const secIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const name = entry.target.getAttribute('data-section') || '';
          if (secNameEl) secNameEl.textContent = name;
        });
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 }
    );
    sections.forEach((sec) => secIO.observe(sec));

    /* ---------- subtle trailing cursor ring (desktop hover-only, GPU translate3d) ---------- */
    const cursorEl = document.querySelector('.pf-cursor');
    let curX = -100;
    let curY = -100;
    let curTX = -100;
    let curTY = -100;
    let curRaf = 0;
    let curActive = false;

    const curTick = () => {
      const dx = curTX - curX;
      const dy = curTY - curY;
      curX += dx * 0.18;
      curY += dy * 0.18;
      if (cursorEl) {
        cursorEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      }
      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        curRaf = requestAnimationFrame(curTick);
      } else {
        curRaf = 0;
      }
    };
    const onCurMove = (e) => {
      curTX = e.clientX;
      curTY = e.clientY;
      if (!curActive) {
        curActive = true;
        curX = curTX;
        curY = curTY;
        cursorEl?.classList.add('is-live');
      }
      if (!curRaf) curRaf = requestAnimationFrame(curTick);
    };
    const onCurLeave = () => {
      curActive = false;
      cursorEl?.classList.remove('is-live', 'is-hover');
    };
    const onCurOver = (e) => {
      const interactive = e.target?.closest?.('a, button, .pf-entry, .pf-fact, .pf-cert, .pf-stack-col');
      cursorEl?.classList.toggle('is-hover', Boolean(interactive));
    };
    if (cursorEl && trackable) {
      window.addEventListener('pointermove', onCurMove, { passive: true });
      window.addEventListener('pointerover', onCurOver, { passive: true });
      document.addEventListener('pointerleave', onCurLeave);
    }

    /* ---------- one-click copy email button ---------- */
    const copyBtn = document.querySelector('.pf-copy-btn');
    const copyLabel = document.querySelector('.pf-copy-label');
    let copyTimer = 0;
    const onCopy = async () => {
      if (!copyBtn) return;
      const value = copyBtn.getAttribute('data-copy') || '';
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copyBtn.classList.add('is-copied');
      if (copyLabel) copyLabel.textContent = 'Copied';
      if (copyTimer) window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (copyLabel) copyLabel.textContent = 'Copy';
      }, 2000);
    };
    copyBtn?.addEventListener('click', onCopy);

    /* ---------- overlay menu ---------- */
    const overlay = document.querySelector('.pf-overlay');
    const toggle = document.querySelector('.pf-toggle');
    const closeBtn = document.querySelector('.pf-overlay-close');
    let menuTimer = 0;

    const setMenu = (open) => {
      overlay?.classList.toggle('is-open', open);
      overlay?.setAttribute('aria-hidden', String(!open));
      toggle?.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (menuTimer) window.clearTimeout(menuTimer);
      if (open) {
        menuTimer = window.setTimeout(() => closeBtn?.focus(), 140);
      } else if (overlay?.contains(document.activeElement)) {
        toggle?.focus();
      }
    };
    const openMenu = () => setMenu(true);
    const closeMenu = () => setMenu(false);
    const onKey = (event) => {
      if (event.key === 'Escape' && overlay?.classList.contains('is-open')) closeMenu();
    };

    toggle?.addEventListener('click', openMenu);
    closeBtn?.addEventListener('click', closeMenu);
    window.addEventListener('keydown', onKey);

    /* ---------- butter-smooth custom rAF anchor scrolling ---------- */
    let scrollAnim = 0;
    let scrollDelay = 0;
    const cancelScrollAnim = () => {
      if (scrollAnim) {
        cancelAnimationFrame(scrollAnim);
        scrollAnim = 0;
      }
    };
    const smoothScrollTo = (target) => {
      cancelScrollAnim();
      const targetY =
        target.id === 'top'
          ? 0
          : Math.max(0, Math.min(maxScroll, target.getBoundingClientRect().top + window.scrollY - 20));
      if (reduced) {
        window.scrollTo(0, targetY);
        return;
      }
      const startY = window.scrollY;
      const dist = targetY - startY;
      if (Math.abs(dist) < 4) return;
      const duration = Math.min(980, Math.max(580, Math.abs(dist) * 0.42));
      const startTime = performance.now();
      const easeInOutQuint = (t) =>
        t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        window.scrollTo(0, startY + dist * easeInOutQuint(progress));
        if (progress < 1) {
          scrollAnim = requestAnimationFrame(step);
        } else {
          scrollAnim = 0;
        }
      };
      scrollAnim = requestAnimationFrame(step);
    };

    window.addEventListener('wheel', cancelScrollAnim, { passive: true });
    window.addEventListener('touchstart', cancelScrollAnim, { passive: true });

    const anchors = Array.from(document.querySelectorAll('.pf a[href^="#"]'));
    const onAnchor = (event) => {
      const a = event.currentTarget;
      const id = a.getAttribute('href')?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      if (scrollDelay) window.clearTimeout(scrollDelay);
      if (overlay?.classList.contains('is-open')) {
        closeMenu();
        // Wait for overlay to glide smoothly away before starting page scroll
        scrollDelay = window.setTimeout(() => {
          measure();
          smoothScrollTo(target);
        }, 360);
        return;
      }
      measure();
      smoothScrollTo(target);
    };
    anchors.forEach((a) => a.addEventListener('click', onAnchor));

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKey);
      toggle?.removeEventListener('click', openMenu);
      closeBtn?.removeEventListener('click', closeMenu);
      themeBtn?.removeEventListener('click', toggleTheme);
      stage?.removeEventListener('pointermove', onTrack);
      stage?.removeEventListener('pointerleave', onTrackLeave);
      magHandlers.forEach(({ el, onMove, onLeave }) => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
      window.removeEventListener('pointermove', onCurMove);
      window.removeEventListener('pointerover', onCurOver);
      document.removeEventListener('pointerleave', onCurLeave);
      if (curRaf) cancelAnimationFrame(curRaf);
      copyBtn?.removeEventListener('click', onCopy);
      if (copyTimer) window.clearTimeout(copyTimer);
      secIO.disconnect();
      if (trackFrame) cancelAnimationFrame(trackFrame);
      window.removeEventListener('wheel', cancelScrollAnim);
      window.removeEventListener('touchstart', cancelScrollAnim);
      cancelScrollAnim();
      if (scrollDelay) window.clearTimeout(scrollDelay);
      if (menuTimer) window.clearTimeout(menuTimer);
      anchors.forEach((a) => a.removeEventListener('click', onAnchor));
      io?.disconnect();
      counterIO.disconnect();
      document.body.style.overflow = '';
    };
  }, []);

  return null;
}
