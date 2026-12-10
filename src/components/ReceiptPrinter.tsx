import { useState, useEffect, useRef, useCallback } from 'react';
import { siteConfig } from '../data/config';
import { Home, ArrowUp } from 'lucide-react';
import {
  FlipButton,
  FlipButtonBack,
  FlipButtonFront,
} from '@/components/animate-ui/components/buttons/flip';
import './ReceiptPrinter.css';

// White symbol for dark printer header, ink symbol for receipt paper
const PRINTER_LOGO = '/printer-logo.jpg';
const RECEIPT_LOGO = '/logo.svg';



interface ReceiptPrinterProps {
  onSequenceComplete?: () => void;
}

export default function ReceiptPrinter({ onSequenceComplete }: ReceiptPrinterProps) {
  const machineRef = useRef<HTMLDivElement>(null);
  const [timestamp, setTimestamp] = useState<string>('');
  const [channel, setChannel] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFeeding, setIsFeeding] = useState<boolean>(false);
  const [isPrinted, setIsPrinted] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);

  const timeoutsRef = useRef<number[]>([]);
  const onSequenceCompleteRef = useRef(onSequenceComplete);

  useEffect(() => {
    onSequenceCompleteRef.current = onSequenceComplete;
  }, [onSequenceComplete]);

  const clearAllTimers = useCallback(() => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const resetSequence = useCallback(() => {
    clearAllTimers();
    setIsPrinted(false);
    setIsFeeding(false);
    setIsLoading(false);
    setIsDone(false);
  }, [clearAllTimers]);

  const startSequence = useCallback(() => {
    clearAllTimers();

    // Reset state and begin loading
    setIsLoading(true);
    setIsFeeding(false);
    setIsPrinted(false);
    setIsDone(false);

    // Step 1: Show spinner for 1100ms so "await" is clearly visible
    const t1 = window.setTimeout(() => {
      const now = new Date();
      setTimestamp(
        now.toLocaleString(undefined, {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        })
      );

      // Step 2: Start paper feed AFTER spinner phase
      setIsFeeding(true);

      // Step 3: After stepped feed animation, reveal content and finalize
      const t2 = window.setTimeout(() => {
        setIsPrinted(true);
        setIsLoading(false);
        setIsDone(true);
        if (onSequenceCompleteRef.current) onSequenceCompleteRef.current();
      }, 1600);
      timeoutsRef.current.push(t2);
    }, 1100);

    timeoutsRef.current.push(t1);
  }, [clearAllTimers]);

  useEffect(() => {
    const el = machineRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startSequence();
        } else {
          resetSequence();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearAllTimers();
    };
  }, [startSequence, resetSequence, clearAllTimers]);

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const hero = document.getElementById('hero');
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="receipt-printer-scope flex flex-col items-center sm:items-start w-full">
      <div className="machine" ref={machineRef}>
        {/* Pager Housing — matching reference image */}
        <div className="printer pager-housing">
          {/* Pager Top Bar */}
          <div className="printer-top pager-top">
            <div className="pager-brand flex items-center gap-2">
              <div className="printer-logo pager-logo">
                <img
                  src={PRINTER_LOGO}
                  alt="Logo"
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                />
              </div>
              <span className="font-mono text-[10px] uppercase font-bold tracking-[0.16em] text-[#8f8a78] select-none">
                PAGER // V.96
              </span>
            </div>
            <FlipButton
              type="button"
              onClick={handleHomeClick}
              aria-label="Go to Home"
              className="h-8 rounded-full px-3.5 text-xs font-mono font-bold tracking-[0.14em] uppercase bg-[#242320] hover:bg-[#2f2d28] text-[#f2efe6] border border-white/20 shadow-none transition-colors cursor-pointer"
            >
              <FlipButtonFront className="inline-flex items-center gap-1.5 rounded-full">
                <Home className="size-3.5 text-[var(--accent)]" />
                <span>Home</span>
              </FlipButtonFront>
              <FlipButtonBack className="inline-flex items-center gap-1.5 rounded-full text-[var(--accent)] font-bold">
                <ArrowUp className="size-3.5" />
                <span>Top ↑</span>
              </FlipButtonBack>
            </FlipButton>
          </div>

          {/* Inset Screen Bezel matching the attached image */}
          <div className="inner-box pager-bezel">
            {/* Retro Green LCD Screen */}
            <div className="pager-lcd">
              {/* LCD Status bar */}
              <div className="lcd-header flex items-center justify-between text-[10px] font-mono font-bold pb-1 select-none">
                <span className="flex items-center gap-1">
                  <span aria-hidden="true">📶</span>
                  <span>CH-0{channel}</span>
                </span>
                <span className="tracking-wider">
                  {isLoading ? 'SYNCING...' : isDone ? '1 NEW PAGE' : 'STANDBY'}
                </span>
                <span className="flex items-center gap-1">
                  <span aria-hidden="true">🔋</span>
                  <span>100%</span>
                </span>
              </div>

              {/* LCD Content Body */}
              <div className="lcd-body pt-1">
                <div className={`fetch-row ${isLoading ? 'loading' : ''} ${isDone ? 'done' : ''}`}>
                  <span className="spinner-ring" aria-hidden="true" />
                  <span className="check-ring" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="label font-mono">
                    {!isDone ? (
                      <>
                        <span className="accent">await</span> fetch(Contact_Details);
                      </>
                    ) : (
                      <>
                        (Contact_Details); <span className="ok">// 200 OK</span>
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Pager Control Buttons underneath the screen — matching the reference image */}
          <div className="pager-buttons" role="group" aria-label="Pager controls">
            <button
              type="button"
              className="pager-btn"
              title="Previous channel"
              aria-label="Previous channel"
              onClick={() => setChannel((c) => (c === 1 ? 3 : c - 1))}
            >
              <span aria-hidden="true">◀</span>
            </button>
            <button
              type="button"
              className="pager-btn"
              title="Next channel"
              aria-label="Next channel"
              onClick={() => setChannel((c) => (c === 3 ? 1 : c + 1))}
            >
              <span aria-hidden="true">▶</span>
            </button>
            <button
              type="button"
              className="pager-btn"
              title="Scroll to Top"
              aria-label="Scroll to top"
              onClick={handleHomeClick}
            >
              <span aria-hidden="true">▲</span>
            </button>
            <button
              type="button"
              className={`pager-btn pager-power-btn ${isLoading ? 'active' : ''}`}
              title="Re-run transmission / Print"
              aria-label="Re-run transmission"
              onClick={startSequence}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="power-icon"
                aria-hidden="true"
              >
                <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
                <line x1="12" y1="2" x2="12" y2="12" />
              </svg>
            </button>
          </div>

          {/* Exit slot with laser animation */}
          <div className={`slot ${isLoading ? 'busy' : ''}`} id="slot" />
        </div>

        {/* Paper track with stepped feed transition */}
        <div className={`paper-track ${isFeeding ? 'feeding' : ''} ${isPrinted ? 'printed' : ''}`}>
          <div className="receipt">
            {/* Receipt Logo */}
            <div className="r-logo">
              <img
                src={RECEIPT_LOGO}
                alt="Logo"
                width={52}
                height={52}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
              />
            </div>

            <div className="r-title">CONTACT CARD</div>
            <div className="r-sub">available for work &middot; open to chat</div>
            <div className="r-timestamp">{timestamp || 'Loading timestamp...'}</div>

            <hr className="receipt-divider" />

            {/* Direct Contact Links */}
            <a className="receipt-line" href={`mailto:${siteConfig.email}`} title="Send Email">
              <span className="k">MAIL</span>
              <span className="dots" />
              <span className="v">{siteConfig.email}</span>
            </a>

            <a
              className="receipt-line"
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Profile"
            >
              <span className="k">GITHUB</span>
              <span className="dots" />
              <span className="v">@{siteConfig.github.replace('https://github.com/', '')}</span>
            </a>

            <a
              className="receipt-line"
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn Profile"
            >
              <span className="k">LINKEDIN</span>
              <span className="dots" />
              <span className="v">
                {siteConfig.linkedin.replace('https://www.linkedin.com', '').replace(/\/$/, '')}
              </span>
            </a>

            <hr className="receipt-divider" />

            {/* Barcode & Footer note */}
            <div className="receipt-barcode" aria-hidden="true" />
            <div className="r-code">NO. 004492 &middot; KEEP THIS RECEIPT</div>
            <div className="receipt-thanks">thanks for stopping by</div>
          </div>
        </div>

        {/* Reprint button for interactive replay */}
        {isDone && (
          <button
            type="button"
            className="reprint-btn"
            onClick={startSequence}
            title="Re-run the printing animation"
          >
            &#x21bb; Reprint card
          </button>
        )}
      </div>
    </div>
  );
}
