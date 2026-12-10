import { useState, useEffect, lazy, Suspense } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { siteConfig } from '../data/config';
import RollingText from './RollingText';

const PullCordTheme = lazy(() =>
  import('./PullCordTheme').then((mod) => ({ default: mod.PullCordTheme }))
);

const navLinks = [
  { label: 'HOME',       href: '#hero'       },
  { label: 'ABOUT',      href: '#about'      },
  { label: 'SKILLS',     href: '#skills'     },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'PROJECTS',   href: '#projects'   },
  { label: 'CONTACT',    href: '#contact'    },
];

export default function Navbar() {
  const [scrolled, setScrolled]           = useState(false);
  const [mobileOpen, setMobileOpen]       = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isDesktop, setIsDesktop]         = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);

    let idleId: number | null = null;
    let timerId: number | null = null;

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(update, { timeout: 500 });
    } else {
      timerId = globalThis.setTimeout(update, 100);
    }

    mq.addEventListener('change', update);
    return () => {
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      mq.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section with a single shared IntersectionObserver deferred past initial mount
  useEffect(() => {
    let obs: IntersectionObserver | null = null;
    let idleId: number | null = null;
    let timerId: number | null = null;

    const setupObserver = () => {
      obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target.id) {
              setActiveSection(entry.target.id);
            }
          }
        },
        { threshold: 0.35 }
      );

      for (const l of navLinks) {
        const el = document.getElementById(l.href.slice(1).toLowerCase());
        if (el) obs.observe(el);
      }
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(setupObserver, { timeout: 500 });
    } else {
      timerId = globalThis.setTimeout(setupObserver, 150);
    }

    return () => {
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      obs?.disconnect();
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.startsWith('#') ? href.slice(1) : href;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number; duration?: number }) => void } }).__lenis;
    const el = document.getElementById(id);
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -20, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {isDesktop && (
        <Suspense fallback={null}>
          <PullCordTheme />
        </Suspense>
      )}
      <header
        className={`fixed top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-[100] transition-all duration-300 border border-black/20 bg-[#FFD400] ${
          scrolled
            ? 'border-black/30 shadow-[0_8px_32px_rgba(0,0,0,0.22)]'
            : 'shadow-[0_4px_20px_rgba(0,0,0,0.12)]'
        }`}
      >
        <nav
          className="max-w-container mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2"
          aria-label="Main navigation"
        >
          {/* ── Logo ───────────────────────────────────────────────────── */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
            className="font-mono font-black text-sm sm:text-[15px] tracking-[0.1em] sm:tracking-[0.12em] transition-colors duration-200 flex items-center gap-2 select-none text-black hover:opacity-75 min-h-[44px] shrink-0"
            aria-label="Go to top"
          >
            <span>Hariharan_T</span>
          </a>

          {/* ── Desktop links ─────────────────────────────────────────── */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {navLinks.map(({ label, href }) => {
              const id = href.replace('#', '').toLowerCase();
              const isActive = activeSection === id;
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                    className={`group relative font-mono text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-200 block py-2 ${
                      isActive
                        ? 'text-black opacity-100'
                        : 'text-black opacity-60 hover:opacity-100'
                    }`}
                  >
                    <RollingText text={label} />
                    {/* active underline */}
                    <span
                      className={`absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-black origin-left transition-transform duration-200 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* ── Right: Resume CTA + mobile toggle ─────────────────────── */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <a
              id="resume-btn"
              href={siteConfig.resume}
              download="Hariharan_T_Resume.pdf"
              aria-label="Download Resume (PDF)"
              className="btn-slide-fill inline-flex items-center justify-center px-3 py-2 md:px-5 md:py-2.5 min-h-[40px] md:min-h-[44px] bg-[#000000] text-[#FFFFFF] font-mono font-bold text-[11px] md:text-xs tracking-[0.12em] md:tracking-[0.14em] uppercase rounded-none border border-black/20 cursor-pointer shadow-none hover:bg-neutral-900 active:scale-[0.97] transition-transform"
            >
              <span className="btn-content">
                RESUME
                <Download size={14} strokeWidth={2.5} aria-hidden="true" />
              </span>
            </a>

            <button
              className="md:hidden w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors duration-200 text-black hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black shrink-0"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile menu ──────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed top-[4.25rem] left-3 right-3 sm:top-[4.5rem] sm:left-4 sm:right-4 z-[99] md:hidden border-t-2 transition-all duration-150 border-black/10 bg-[#FFD400] shadow-2xl max-h-[calc(100vh-5.5rem)] overflow-y-auto"
        >
          <ul className="flex flex-col px-5 py-4 gap-1" role="list">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                  className="flex items-center min-h-[44px] px-2 font-mono text-sm font-bold uppercase tracking-[0.15em] text-black opacity-80 hover:opacity-100 transition-opacity"
                >
                  <span>{label}</span>
                  <span className="ml-1 text-black/60 font-mono" aria-hidden="true">&gt;</span>
                </a>
              </li>
            ))}
            <li className="pt-2 border-t mt-1 border-black/10">
              <a
                href={siteConfig.resume}
                download="Hariharan_T_Resume.pdf"
                aria-label="Download Resume (PDF)"
                onClick={() => setMobileOpen(false)}
                className="btn-slide-fill flex items-center justify-between font-mono text-xs font-bold uppercase tracking-[0.14em] bg-[#000000] text-[#FFFFFF] px-5 py-3 min-h-[44px] rounded-none border border-black/20 active:scale-[0.97] transition-transform"
              >
                <span className="btn-content w-full flex items-center justify-between">
                  <span>RESUME</span>
                  <Download size={15} strokeWidth={2.5} aria-hidden="true" />
                </span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
