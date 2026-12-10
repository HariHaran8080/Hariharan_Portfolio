import { useEffect, useState, lazy, Suspense } from 'react';
import type Lenis from 'lenis';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { ThemeProvider } from './context/ThemeContext';

const BelowTheFoldMain = lazy(() => import('./components/BelowTheFold'));
const BelowTheFoldFooter = lazy(() =>
  import('./components/BelowTheFold').then((mod) => ({
    default: mod.BelowTheFoldFooter,
  }))
);

function AppContent() {
  const [mountBelowFold, setMountBelowFold] = useState(() =>
    typeof window !== 'undefined' && Boolean(window.location.hash && window.location.hash !== '#hero')
  );

  // Mount below-the-fold sections right after the Hero first paint so LCP is completely unobstructed
  useEffect(() => {
    if (mountBelowFold) return;
    let timerId: number | null = null;
    const rafId = requestAnimationFrame(() => {
      timerId = globalThis.setTimeout(() => setMountBelowFold(true), 50);
    });
    return () => {
      cancelAnimationFrame(rafId);
      if (timerId !== null) clearTimeout(timerId);
    };
  }, [mountBelowFold]);
  useEffect(() => {
    // Respect user's motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let lenis: Lenis | null = null;
    let rafId: number | null = null;
    let idleId: number | null = null;
    let timerId: number | null = null;
    let cancelled = false;

    const initLenis = async () => {
      const [{ default: LenisClass }] = await Promise.all([
        import('lenis'),
        import('lenis/dist/lenis.css'),
      ]);
      if (cancelled) return;

      lenis = new LenisClass({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
      });

      function raf(time: number) {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    };

    // Defer smooth scroll setup until browser is idle so Hero paints unobstructed
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(() => {
        void initLenis();
      }, { timeout: 600 });
    } else {
      timerId = globalThis.setTimeout(() => {
        void initLenis();
      }, 400);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
      if (rafId !== null) cancelAnimationFrame(rafId);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis?.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-bg text-text">
      <Navbar />
      <main>
        <Hero />
        {mountBelowFold && (
          <Suspense fallback={<div className="min-h-[400px] bg-bg" aria-hidden="true" />}>
            <BelowTheFoldMain />
          </Suspense>
        )}
      </main>
      {mountBelowFold && (
        <Suspense fallback={null}>
          <BelowTheFoldFooter />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
