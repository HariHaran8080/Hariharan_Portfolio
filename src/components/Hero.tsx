import { useEffect, useRef, useState, useCallback } from 'react';
import { ReactIcon } from './Icons';
import { stats } from '../data/experience';
import CountUp from './CountUp';

import RollingText from './RollingText';
import { TrafficLight } from './TrafficLight';

// ─── Morse Easter Egg ────────────────────────────────────────────────────────
const MORSE_REST = '--- -. . / .-.. --- ...- . / --- -. . / .-.. .. ..-. .';
const MORSE_TARGET = 'ONE LOVE ONE LIFE';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ.-/';
const TICK_MS = 45;

function randomScrambleChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

function MorseEasterEgg() {
  const [displayChars, setDisplayChars] = useState<string[]>([...MORSE_REST]);
  const [resolvedCount, setResolvedCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resolvedRef = useRef(0);
  const directionRef = useRef<'idle' | 'forward' | 'reverse'>('idle');

  const clearAnim = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearAnim();
  }, [clearAnim]);

  const startForward = useCallback(() => {
    clearAnim();
    directionRef.current = 'forward';

    intervalRef.current = setInterval(() => {
      const currentResolved = resolvedRef.current;

      if (currentResolved >= MORSE_TARGET.length) {
        // All resolved — stop
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        directionRef.current = 'idle';
        return;
      }

      // Advance one more resolved position
      const nextResolved = currentResolved + 1;
      resolvedRef.current = nextResolved;
      setResolvedCount(nextResolved);

      // Build display: resolved chars from target + scrambled rest
      setDisplayChars(
        [...MORSE_TARGET].map((ch, i) => {
          if (ch === ' ') return ' ';
          if (i < nextResolved) return ch;
          return randomScrambleChar();
        })
      );
    }, TICK_MS);
  }, [clearAnim]);

  const startReverse = useCallback(() => {
    clearAnim();
    directionRef.current = 'reverse';

    intervalRef.current = setInterval(() => {
      const currentResolved = resolvedRef.current;

      if (currentResolved <= 0) {
        // Fully reversed — swap back to morse rest
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        directionRef.current = 'idle';
        setDisplayChars([...MORSE_REST]);
        return;
      }

      // Un-lock one position from the right
      const nextResolved = currentResolved - 1;
      resolvedRef.current = nextResolved;
      setResolvedCount(nextResolved);

      if (nextResolved <= 0) {
        // Done — show morse
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        directionRef.current = 'idle';
        setDisplayChars([...MORSE_REST]);
        return;
      }

      // Build display: resolved chars from target + scrambled rest
      setDisplayChars(
        [...MORSE_TARGET].map((ch, i) => {
          if (ch === ' ') return ' ';
          if (i < nextResolved) return ch;
          return randomScrambleChar();
        })
      );
    }, TICK_MS);
  }, [clearAnim]);

  const handleMouseEnter = useCallback(() => {
    // If already fully resolved and idle, nothing to do
    if (directionRef.current === 'idle' && resolvedRef.current >= MORSE_TARGET.length) return;

    // If idle at rest (resolvedCount === 0), initialize display with all-scrambled target
    if (resolvedRef.current === 0) {
      setDisplayChars(
        [...MORSE_TARGET].map((ch) => (ch === ' ' ? ' ' : randomScrambleChar()))
      );
    }

    startForward();
  }, [startForward]);

  const handleMouseLeave = useCallback(() => {
    // If already at rest, nothing to do
    if (directionRef.current === 'idle' && resolvedRef.current === 0) return;

    startReverse();
  }, [startReverse]);

  const handleClick = useCallback(() => {
    if (resolvedRef.current > 0) {
      startReverse();
    } else {
      setDisplayChars(
        [...MORSE_TARGET].map((ch) => (ch === ' ' ? ' ' : randomScrambleChar()))
      );
      startForward();
    }
  }, [startForward, startReverse]);

  // Determine which string we're animating against for styling
  const isShowingTarget = resolvedCount > 0;

  return (
    <div
      className="flex items-center gap-1.5"
      style={{ cursor: 'help' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Decode Morse code Easter egg"
      title="Hover or tap to decode Morse code"
    >
      <span
        style={{
          color: '#ffffff',
          fontWeight: 700,
          letterSpacing: '0.04em',
          whiteSpace: 'pre',
        }}
      >
        Morse code :{' '}
      </span>
      <span style={{ letterSpacing: '0.04em', whiteSpace: 'pre' }}>
        {displayChars.map((ch, i) => {
          if (ch === ' ') {
            return (
              <span key={i} style={{ color: '#ffffff' }}>
                {' '}
              </span>
            );
          }

          // During target animation: resolved chars are yellow+bold, rest are gray
          const isResolved = isShowingTarget && i < resolvedCount;

          return (
            <span
              key={i}
              style={{
                color: isResolved ? '#FF3E9B' : '#6b6a63',
                fontWeight: isResolved ? 700 : 400,
              }}
            >
              {ch}
            </span>
          );
        })}
      </span>
    </div>
  );
}
// ─────────────────────────────────────────────────────────────────────────────

// ─── ASCII Canvas ────────────────────────────────────────────────────────────
function AsciiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let timeoutId: number;
    let intervalId: ReturnType<typeof setInterval> | null = null;
    let cleanupListeners: (() => void) | null = null;
    let observer: IntersectionObserver | null = null;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Defer the canvas setup until after the critical Hero paint
    timeoutId = window.setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const chars = ['.', ':', '-', '=', '+', '|', '/', '\\', 'I', '#'];
      const CELL = 20;
      let cols: number, rows: number;
      let isVisible = true;

      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = window.innerWidth;
        const height = window.innerHeight;
        cols = Math.ceil(width / CELL) + 1;
        rows = Math.ceil(height / CELL) + 1;
        canvas!.width = width * dpr;
        canvas!.height = height * dpr;
        ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx!.font = `${CELL - 4}px "Courier New", monospace`;
        ctx!.textBaseline = 'top';
      }

      function noise(x: number, y: number, t: number) {
        return (
          Math.sin(x * 0.15 + t * 0.6) +
          Math.sin(y * 0.18 - t * 0.5) +
          Math.sin((x + y) * 0.09 + t * 0.3)
        ) / 3;
      }

      let t = 0;

      function draw() {
        ctx!.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const x = col * CELL;
            const y = row * CELL;
            const density = col / cols;
            const n = noise(col, row, t) * 0.5 + density * 0.5;

            if (Math.sin(col * 12.9898 + row * 78.233 + t) * 0.5 + 0.5 < 0.25) continue;

            const idx = Math.min(
              chars.length - 1,
              Math.max(0, Math.floor(((n + 1) / 2) * chars.length))
            );

            ctx!.fillStyle = `rgba(255,255,255,${0.35 + density * 0.4})`;
            ctx!.fillText(chars[idx], x, y);
          }
        }
      }

      const startLoop = () => {
        if (prefersReducedMotion || intervalId !== null || document.hidden || !isVisible) return;
        intervalId = setInterval(() => {
          t += 0.35;
          draw();
        }, 140);
      };

      const stopLoop = () => {
        if (intervalId !== null) {
          clearInterval(intervalId);
          intervalId = null;
        }
      };

      const onVisibilityChange = () => {
        if (document.hidden) stopLoop();
        else startLoop();
      };

      resize();
      draw();
      // Delay continuous loop slightly so initial Hero paint/TTI completes uncontested
      const loopDelayId = window.setTimeout(startLoop, 1400);

      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) startLoop();
          else stopLoop();
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);

      window.addEventListener('resize', resize);
      window.addEventListener('orientationchange', resize);
      document.addEventListener('visibilitychange', onVisibilityChange);

      cleanupListeners = () => {
        window.clearTimeout(loopDelayId);
        stopLoop();
        window.removeEventListener('resize', resize);
        window.removeEventListener('orientationchange', resize);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      };
    }, 600);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId !== null) clearInterval(intervalId);
      observer?.disconnect();
      if (cleanupListeners) cleanupListeners();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        mixBlendMode: 'overlay',
        pointerEvents: 'none',
      }}
    />
  );
}
// ─────────────────────────────────────────────────────────────────────────────

export default function Hero() {
  const scrollToAbout = () => {
    const lenis = (window as any).__lenis;
    const el = document.getElementById('about');
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -20, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const lenis = (window as any).__lenis;
    const el = document.getElementById('projects');
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -20, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const lenis = (window as any).__lenis;
    const el = document.getElementById('contact');
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -20, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col justify-start relative pt-20 pb-12 md:pb-16 px-3.5 sm:px-6"
      aria-label="Introduction"
      style={{
        background: `
          radial-gradient(480px circle at 2% 100%, rgba(120, 210, 150, 0.55), transparent 60%),
          radial-gradient(360px circle at 8% 15%,  rgba(240, 107, 168, 0.25), transparent 55%),
          radial-gradient(420px circle at 0% 55%,  rgba(127, 184, 232, 0.3),  transparent 55%),
          linear-gradient(
            90deg,
            #FFD400 0%,
            #FFD400 50%,
            #7FB8E8 62%,
            #C79AE0 72%,
            #F06BA8 85%,
            #FF8C5A 100%
          )
        `,
      }}
    >
      {/* ASCII symbol texture */}
      <AsciiCanvas />
      <h1 className="sr-only">Hariharan T — Full-Stack Developer</h1>

      <div className="max-w-container mx-auto w-full relative z-10">
        <div className="flex flex-col items-start">
          {/* Left: content */}
          <div className="flex flex-col gap-5 w-full max-w-2xl pt-4 sm:pt-6">
            {/* Status pill (rendered immediately for zero LCP delay) */}
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono text-black dark:text-zinc-300 border border-border px-3 py-1 rounded-none bg-surface shadow-none uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#FFE600] inline-block animate-pulse" aria-hidden="true" />
                Available for work
              </span>
            </div>

            {/* Sharp Black Terminal Box (LCP Critical Element: rendered directly with full opacity on initial frame) */}
            <div
              className="terminal-glossy-black w-full max-w-[680px] rounded-none p-3 sm:p-5 box-border shadow-none"
            >
              {/* Window header */}
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/20 text-xs font-mono text-gray-300">
                <div className="flex items-center">
                  <TrafficLight className="h-[25px] sm:h-[28px] w-auto" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-200 font-mono font-medium drop-shadow-sm">
                  <ReactIcon size={14} className="text-[#61DAFB]" />
                  <span>App.tsx</span>
                </div>
              </div>

              {/* Code representation with clamp typography and responsive indentation */}
              <div className="font-mono text-[clamp(0.74rem,2.8vw,1rem)] leading-relaxed sm:leading-loose select-text space-y-0.5 py-1">
                <div className="flex items-baseline">
                  <span className="w-5 sm:w-6 text-gray-500 select-none text-[10px] sm:text-xs shrink-0 text-right pr-2 sm:pr-3 font-mono">1</span>
                  <div className="flex items-baseline flex-wrap">
                    <span className="text-purple-400 font-bold mr-1.5">const</span>
                    <span className="text-[#FFE600] font-bold tracking-tight text-[clamp(0.95rem,3.8vw,1.3rem)] mr-1.5">HariharanT</span>
                    <span className="text-white font-bold mr-1.5">=</span>
                    <span className="text-white font-bold mr-1.5">()</span>
                    <span className="text-purple-400 font-bold mr-1.5">=&gt;</span>
                    <span className="text-white font-bold">{'{'}</span>
                  </div>
                </div>

                <div className="flex items-baseline">
                  <span className="w-5 sm:w-6 text-gray-500 select-none text-[10px] sm:text-xs shrink-0 text-right pr-2 sm:pr-3 font-mono">2</span>
                  <span className="pl-2.5 sm:pl-4">
                    <span className="text-purple-400 font-bold">return</span>{' '}
                    <span className="text-white font-bold">(</span>
                  </span>
                </div>

                <div className="flex items-baseline">
                  <span className="w-5 sm:w-6 text-gray-500 select-none text-[10px] sm:text-xs shrink-0 text-right pr-2 sm:pr-3 font-mono">3</span>
                  <span className="pl-4 sm:pl-8 flex items-baseline">
                    <span className="text-cyan-400 font-bold">&lt;</span>
                    <span className="text-emerald-400 font-bold text-[clamp(0.85rem,3.2vw,1.18rem)]">FullStackDeveloper</span>
                    <span className="text-cyan-400 font-bold">&gt;</span>
                  </span>
                </div>

                <div className="flex items-baseline">
                  <span className="w-5 sm:w-6 text-gray-500 select-none text-[10px] sm:text-xs shrink-0 text-right pr-2 sm:pr-3 font-mono">4</span>
                  <span className="pl-5 sm:pl-10 text-gray-200 font-medium leading-relaxed break-words flex-1 min-w-0">
                    I build scalable full-stack web applications
                  </span>
                </div>

                <div className="flex items-baseline">
                  <span className="w-5 sm:w-6 text-gray-500 select-none text-[10px] sm:text-xs shrink-0 text-right pr-2 sm:pr-3 font-mono">5</span>
                  <span className="pl-5 sm:pl-10 text-gray-200 font-medium leading-relaxed break-words flex-1 min-w-0">
                    with modern engineering and AI integration.
                  </span>
                </div>

                <div className="flex items-baseline">
                  <span className="w-5 sm:w-6 text-gray-500 select-none text-[10px] sm:text-xs shrink-0 text-right pr-2 sm:pr-3 font-mono">6</span>
                  <span className="pl-4 sm:pl-8 flex items-baseline">
                    <span className="text-cyan-400 font-bold">&lt;/</span>
                    <span className="text-emerald-400 font-bold text-[clamp(0.85rem,3.2vw,1.18rem)]">FullStackDeveloper</span>
                    <span className="text-cyan-400 font-bold">&gt;</span>
                  </span>
                </div>

                <div className="flex items-baseline">
                  <span className="w-5 sm:w-6 text-gray-500 select-none text-[10px] sm:text-xs shrink-0 text-right pr-2 sm:pr-3 font-mono">7</span>
                  <span className="pl-2.5 sm:pl-4 text-white font-bold">
                    );
                  </span>
                </div>

                <div className="flex items-baseline">
                  <span className="w-5 sm:w-6 text-gray-500 select-none text-[10px] sm:text-xs shrink-0 text-right pr-2 sm:pr-3 font-mono">8</span>
                  <span className="text-white font-bold">{'}'}</span>
                </div>
              </div>

              {/* Window status footer */}
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 pt-2 mt-2 border-t border-white/15 text-[10px] sm:text-[11px] font-mono text-gray-400 uppercase font-semibold overflow-hidden">
                <div className="overflow-hidden text-ellipsis whitespace-nowrap max-w-[210px] xs:max-w-[250px] sm:max-w-none">
                  <MorseEasterEgg />
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span>UTF-8</span>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 animate-pulse" />
                  </span>
                  <span>READY</span>
                </div>
              </div>
            </div>

            {/* Stats (standard size) */}
            <div className="flex flex-wrap gap-5 sm:gap-8 pt-1">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5 min-w-[80px]">
                  <span className="text-2xl sm:text-3xl font-bold font-mono text-black tabular-nums">
                    <CountUp end={stat.value} suffix={stat.suffix} duration={1200} />
                  </span>
                  <span className="text-xs text-black/80 font-bold uppercase font-mono tracking-[0.14em]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Neo-Brutalist CTAs: Stack vertically on narrow screens */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1 w-full sm:w-auto">
              {/* Primary Action: Slide-Fill Dark Monospace */}
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="btn-slide-fill px-6 py-3.5 min-h-[44px] bg-[#000000] text-[#FFFFFF] font-mono font-bold text-xs sm:text-sm tracking-[0.14em] uppercase rounded-none border border-white/20 inline-flex items-center justify-center cursor-pointer shadow-none w-full sm:w-auto text-center active:scale-[0.97] transition-transform"
              >
                <span className="btn-content">
                  <span>VIEW PROJECTS</span>
                  <span className="font-mono font-bold leading-none" aria-hidden="true">&gt;</span>
                </span>
              </a>

              {/* Secondary Action: Slide-Fill Dark Monospace */}
              <a
                href="#contact"
                onClick={scrollToContact}
                className="btn-slide-fill px-6 py-3.5 min-h-[44px] bg-[#000000] text-[#FFFFFF] font-mono font-bold text-xs sm:text-sm tracking-[0.14em] uppercase rounded-none border border-white/20 inline-flex items-center justify-center cursor-pointer shadow-none w-full sm:w-auto text-center active:scale-[0.97] transition-transform"
              >
                <span className="btn-content">
                  <span>GET IN TOUCH</span>
                  <span className="font-mono font-bold leading-none" aria-hidden="true">&gt;</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator with functional down arrow */}
      <button
        type="button"
        onClick={scrollToAbout}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-black dark:text-black hover:opacity-70 transition-opacity group cursor-pointer font-mono font-black uppercase tracking-[0.2em] text-[11px] z-10"
        aria-label="Scroll to About section"
      >
        <RollingText text="SCROLL" />
        <span className="text-sm font-mono font-black leading-none text-black dark:text-black group-hover:translate-y-1 transition-transform duration-200" aria-hidden="true">↓</span>
      </button>
    </section>
  );
}
