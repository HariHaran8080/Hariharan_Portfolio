import { useEffect, useRef, useState, useCallback } from 'react';
import { SlidingNumber } from '@/components/core/sliding-number';

const TAMIL_REST = 'தெய்வத்தான் ஆகா தெனினும் முயற்சிதன் மெய்வருத்தக் கூலி தரும்';
const TAMIL_AUTHOR = '– குறள்: 619';
const ENGLISH_TARGET = 'Even if fate fails you, hard work will give its own rewards.';
const ENGLISH_AUTHOR = '– Kural: 619';
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#@!&%/*-+=<>~';
const TICK_MS = 25;

function randomScrambleChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

function KuralCard() {
  const [displayChars, setDisplayChars] = useState<string[]>([]);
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

  useEffect(() => {
    return () => clearAnim();
  }, [clearAnim]);

  const startForward = useCallback(() => {
    clearAnim();
    directionRef.current = 'forward';

    intervalRef.current = setInterval(() => {
      const currentResolved = resolvedRef.current;

      if (currentResolved >= ENGLISH_TARGET.length) {
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        directionRef.current = 'idle';
        return;
      }

      const nextResolved = currentResolved + 1;
      resolvedRef.current = nextResolved;
      setResolvedCount(nextResolved);

      setDisplayChars(
        [...ENGLISH_TARGET].map((ch, i) => {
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
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        directionRef.current = 'idle';
        setResolvedCount(0);
        return;
      }

      const nextResolved = currentResolved - 1;
      resolvedRef.current = nextResolved;
      setResolvedCount(nextResolved);

      if (nextResolved <= 0) {
        clearInterval(intervalRef.current!);
        intervalRef.current = null;
        directionRef.current = 'idle';
        return;
      }

      setDisplayChars(
        [...ENGLISH_TARGET].map((ch, i) => {
          if (ch === ' ') return ' ';
          if (i < nextResolved) return ch;
          return randomScrambleChar();
        })
      );
    }, TICK_MS);
  }, [clearAnim]);

  const handleMouseEnter = useCallback(() => {
    if (directionRef.current === 'idle' && resolvedRef.current >= ENGLISH_TARGET.length) return;

    if (resolvedRef.current === 0) {
      setDisplayChars(
        [...ENGLISH_TARGET].map((ch) => (ch === ' ' ? ' ' : randomScrambleChar()))
      );
    }

    startForward();
  }, [startForward]);

  const handleMouseLeave = useCallback(() => {
    if (directionRef.current === 'idle' && resolvedRef.current === 0) return;
    startReverse();
  }, [startReverse]);

  const handleClick = useCallback(() => {
    if (resolvedRef.current > 0) {
      startReverse();
    } else {
      setDisplayChars(
        [...ENGLISH_TARGET].map((ch) => (ch === ' ' ? ' ' : randomScrambleChar()))
      );
      startForward();
    }
  }, [startForward, startReverse]);

  const isShowingTarget = resolvedCount > 0;

  return (
    <div
      className="w-full sm:w-auto group relative cursor-pointer sm:cursor-help px-3 py-2 sm:px-4 sm:py-2 rounded-none border border-neutral-800/80 hover:border-[#27753B] bg-black/95 select-none text-left shadow-none"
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
      aria-label="Translate Thirukkural quote into English"
      title="Hover or tap to translate into English"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-1 sm:gap-3 text-center sm:text-left">
        {/* Quote line */}
        <div className="text-[11px] sm:text-[12.5px] leading-tight tracking-wide flex items-center justify-center sm:justify-start min-h-[16px]">
          {!isShowingTarget ? (
            /* Tamil Text State */
            <span className="text-neutral-200 group-hover:text-white font-sans text-center sm:text-left">
              {TAMIL_REST}
            </span>
          ) : (
            /* Deciphered English State */
            <span className="font-mono text-[11px] sm:text-[12px] leading-tight text-center sm:text-left">
              {displayChars.map((ch, i) => {
                if (ch === ' ') return <span key={i}> </span>;
                const isResolved = i < resolvedCount;
                return (
                  <span
                    key={i}
                    className={
                      isResolved
                        ? 'text-[#4ade80] font-bold'
                        : 'text-neutral-500 font-normal'
                    }
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          )}
        </div>

        {/* Citation line */}
        <span className="text-[9.5px] sm:text-[10.5px] font-mono text-neutral-400 group-hover:text-[#4ade80]/90 shrink-0 self-center">
          {isShowingTarget ? ENGLISH_AUTHOR : TAMIL_AUTHOR}
        </span>
      </div>
    </div>
  );
}

/**
 * Exact replica of the reference image Nordic cross emblem:
 * Concentric rings: outer black rim, outer red ring, black gap, green ring, black gap, inner red ring, black core
 * Crest: exact polygon coordinates for left wing, center triangle, and right wing matching Image 2.
 */
function NordicCircleEmblem({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="-170 -170 340 340"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer black edge border */}
      <circle cx="0" cy="0" r="166" fill="#000000" />

      {/* Outer Red Ring (width ~10) */}
      <circle cx="0" cy="0" r="163" fill="#AC0101" />

      {/* Black gap (width ~3) */}
      <circle cx="0" cy="0" r="153" fill="#000000" />

      {/* Green Ring (width ~10) */}
      <circle cx="0" cy="0" r="150" fill="#27753B" />

      {/* Black gap (width ~3) */}
      <circle cx="0" cy="0" r="140" fill="#000000" />

      {/* Inner Red Ring (width ~10) */}
      <circle cx="0" cy="0" r="137" fill="#AC0101" />

      {/* Black core circle */}
      <circle cx="0" cy="0" r="127" fill="#000000" />

      {/* Center Triangle */}
      <polygon points="0,17 -13,53 13,53" fill="#27753B" />

      {/* Left Wing (exact polygon from reference image 2) */}
      <polygon
        points="-54,-110 -118,-21 -58,36 -44,116 -9,10 -72,-40"
        fill="#27753B"
      />

      {/* Right Wing (exact mirrored polygon from reference image 2) */}
      <polygon
        points="54,-110 118,-21 58,36 44,116 9,10 72,-40"
        fill="#27753B"
      />
    </svg>
  );
}

function addMonthsClamped(date: Date, monthsToAdd: number): Date {
  const totalMonths = date.getFullYear() * 12 + date.getMonth() + monthsToAdd;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonth = ((totalMonths % 12) + 12) % 12;
  const maxDay = new Date(targetYear, targetMonth + 1, 0).getDate();
  const clampedDay = Math.min(date.getDate(), maxDay);

  return new Date(
    targetYear,
    targetMonth,
    clampedDay,
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
    date.getMilliseconds()
  );
}

/**
 * Calculates remaining months, days, hours, minutes, and seconds until May 26 graduation.
 */
function getTimeRemaining() {
  const now = new Date();

  // Target graduation date: May 26, 2026
  let targetYear = 2026;
  let target = new Date(targetYear, 4, 26, 0, 0, 0); // Month 4 is May (0-indexed)

  // If current date is already past May 26, 2026, count down to next upcoming May 26
  if (now.getTime() >= target.getTime()) {
    targetYear = now.getFullYear() + (now.getMonth() > 4 || (now.getMonth() === 4 && now.getDate() >= 26) ? 1 : 0);
    target = new Date(targetYear, 4, 26, 0, 0, 0);
  }

  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) {
    return { months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  // Calculate calendar months safely without end-of-month Date overflow
  let months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth());
  let tempDate = addMonthsClamped(now, months);

  if (tempDate.getTime() > target.getTime()) {
    months = Math.max(0, months - 1);
    tempDate = addMonthsClamped(now, months);
  }

  const remainingMs = Math.max(0, target.getTime() - tempDate.getTime());
  const totalRemainingSec = Math.floor(remainingMs / 1000);

  const days = Math.floor(totalRemainingSec / 86400);
  const hours = Math.floor((totalRemainingSec % 86400) / 3600);
  const minutes = Math.floor((totalRemainingSec % 3600) / 60);
  const seconds = totalRemainingSec % 60;

  return { months, days, hours, minutes, seconds };
}

/**
 * Avengers: Doomsday inspired live timelapse countdown clock
 */
function DoomsdayClock() {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center md:items-end gap-1 shrink-0 select-none">
      {/* Doomsday Mission / Target Header */}
      <div className="flex items-center justify-center md:justify-end">
        <span className="font-mono text-[11px] sm:text-xs font-bold tracking-widest text-white uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]">
          GETTING JOB SOON...
        </span>
      </div>

      {/* Avengers Doomsday Clock Time Countdown (MM:DD:HH:MM:SS) */}
      <div className="flex items-center gap-1 px-2.5 py-1 bg-black/90 border border-[#AC0101]/80 hover:border-[#ff3333] shadow-[0_0_12px_rgba(172,1,1,0.35)] transition-colors duration-200">
        <div className="flex items-center gap-0.5 sm:gap-1 font-mono font-bold text-xs sm:text-[13px] text-white tracking-widest">
          <span className="inline-flex items-center text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.7)]">
            <SlidingNumber value={timeLeft.months} padStart={true} />
          </span>
          <span className="px-0.5 text-white font-black drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]">:</span>
          <span className="inline-flex items-center text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.7)]">
            <SlidingNumber value={timeLeft.days} padStart={true} />
          </span>
          <span className="px-0.5 text-white font-black drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]">:</span>
          <span className="inline-flex items-center text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.7)]">
            <SlidingNumber value={timeLeft.hours} padStart={true} />
          </span>
          <span className="px-0.5 text-white font-black drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]">:</span>
          <span className="inline-flex items-center text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.7)]">
            <SlidingNumber value={timeLeft.minutes} padStart={true} />
          </span>
          <span className="px-0.5 text-white font-black drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]">:</span>
          <span className="inline-flex items-center text-[#4ade80] font-black drop-shadow-[0_0_8px_rgba(74,222,128,0.9)]">
            <SlidingNumber value={timeLeft.seconds} padStart={true} />
          </span>
        </div>
      </div>

      {/* Micro-label mapping (months, days, hours, min, sec) */}
      <div className="flex items-center justify-between w-full px-1 text-[7.5px] sm:text-[8px] font-mono text-neutral-400 font-semibold tracking-tighter">
        <span>MO</span>
        <span className="text-neutral-600">·</span>
        <span>DAY</span>
        <span className="text-neutral-600">·</span>
        <span>HR</span>
        <span className="text-neutral-600">·</span>
        <span>MIN</span>
        <span className="text-neutral-600">·</span>
        <span>SEC</span>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full relative overflow-hidden bg-[#27753B] border-t-2 border-white/60 shadow-xl transition-colors duration-300 rounded-none">
      
      {/* Top Green Field (z-0) */}
      <div className="w-full h-4 sm:h-5 bg-[#27753B] relative z-0" />

      {/* Top Border Stripes (z-0) */}
      <div className="w-full relative z-0 flex flex-col">
        <div className="h-[1.5px] bg-black" />
        <div className="h-[4px] bg-[#AC0101]" />
        <div className="h-[1.5px] bg-black" />
        <div className="h-[3px] bg-[#27753B]" />
        <div className="h-[1.5px] bg-black" />
      </div>

      {/* Middle Black Band (z-20) */}
      <div className="w-full bg-[#000000] relative z-20 min-h-[50px] sm:min-h-[56px] flex items-center">
        <div className="max-w-container mx-auto w-full px-4 sm:px-6 relative flex flex-col md:flex-row items-center justify-between gap-4 py-5 md:py-0 md:gap-4">
          
          {/* Left on Desktop / Top on Mobile: [Hariharan@2026] + [Logo of Doom] */}
          {/* On mobile: Name is above the logo, Logo is below name. Both centered perpendicularly. */}
          {/* On desktop: Starts at left corner with Name, then Logo of Doom on vertical cross. */}
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 sm:gap-4 shrink-0">
            {/* "Hariharan@2026" - order-1 on mobile (above logo), order-1 on desktop (left of logo) */}
            <span className="order-1 font-mono text-xs sm:text-[13px] font-semibold text-white/90 tracking-wide select-none whitespace-nowrap text-center md:text-left">
              Hariharan@2026
            </span>

            {/* Circular Emblem Container (Logo of Doom) with Vertical Cross Column */}
            <div className="order-2 relative flex items-center justify-center shrink-0 w-[72px] sm:w-[88px] h-[72px] md:h-[56px]">
              {/* Vertical Cross Column extending seamlessly on desktop only (hidden on mobile) */}
              <div className="hidden md:block absolute -top-[300px] -bottom-[300px] w-[58px] sm:w-[64px] z-10 pointer-events-none">
                {/* Left vertical stripes (from outer to inner) */}
                <div className="absolute left-0 top-0 bottom-0 w-[1.5px] bg-black" />
                <div className="absolute left-[1.5px] top-0 bottom-0 w-[4px] bg-[#AC0101]" />
                <div className="absolute left-[5.5px] top-0 bottom-0 w-[1.5px] bg-black" />
                <div className="absolute left-[7px] top-0 bottom-0 w-[3px] bg-[#27753B]" />
                <div className="absolute left-[10px] top-0 bottom-0 w-[1.5px] bg-black" />

                {/* Center black column */}
                <div className="absolute left-[11.5px] right-[11.5px] top-0 bottom-0 bg-[#000000]" />

                {/* Right vertical stripes (from inner to outer) */}
                <div className="absolute right-[10px] top-0 bottom-0 w-[1.5px] bg-black" />
                <div className="absolute right-[7px] top-0 bottom-0 w-[3px] bg-[#27753B]" />
                <div className="absolute right-[5.5px] top-0 bottom-0 w-[1.5px] bg-black" />
                <div className="absolute right-[1.5px] top-0 bottom-0 w-[4px] bg-[#AC0101]" />
                <div className="absolute right-0 top-0 bottom-0 w-[1.5px] bg-black" />
              </div>

              {/* Exact Concentric Circle Emblem (Logo of Doom) */}
              <div className="relative z-30 w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] shrink-0">
                <NordicCircleEmblem className="w-full h-full" />
              </div>
            </div>
          </div>

          {/* Center: Tamil Kural Card (Adjusted) */}
          {/* Centered perpendicularly on mobile, adjusted in center on desktop */}
          <div className="w-full md:w-auto flex-1 flex justify-center relative z-30 px-0 md:px-2">
            <div className="w-full max-w-[440px] md:max-w-none md:w-auto flex justify-center">
              <KuralCard />
            </div>
          </div>

          {/* Right on Desktop / Bottom on Mobile: [GETTING JOB SOON...] + [Avengers Doomsday Countdown Clock] */}
          {/* Centered perpendicularly on mobile, right-aligned on desktop */}
          <div className="w-full md:w-auto flex justify-center md:justify-end relative z-30">
            <DoomsdayClock />
          </div>

        </div>
      </div>

      {/* Bottom Border Stripes (z-0) */}
      <div className="w-full relative z-0 flex flex-col">
        <div className="h-[1.5px] bg-black" />
        <div className="h-[3px] bg-[#27753B]" />
        <div className="h-[1.5px] bg-black" />
        <div className="h-[4px] bg-[#AC0101]" />
        <div className="h-[1.5px] bg-black" />
      </div>

      {/* Bottom Green Field (z-0) */}
      <div className="w-full h-4 sm:h-5 bg-[#27753B] relative z-0" />

    </footer>
  );
}