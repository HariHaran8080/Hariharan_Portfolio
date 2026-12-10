import { useRef, useState } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';

export interface MarkerHighlightProps {
  before?: string;
  highlight: string;
  after?: string;
  markerColor?: string;
  baseColor?: string;
  highlightedTextColor?: string;
  backgroundColor?: string;
  fontSize?: number | string;
  fontWeight?: number | string;
  speed?: number;
  className?: string;
  delay?: number;
  replayOnHover?: boolean;
}

export function MarkerHighlight({
  before = '',
  highlight,
  after = '',
  markerColor = '#FFE600',
  baseColor = 'currentColor',
  highlightedTextColor = '#171717',
  backgroundColor,
  fontSize,
  fontWeight,
  speed = 1,
  className = '',
  delay = 0.2,
  replayOnHover = true,
}: MarkerHighlightProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-40px' });
  const [playCount, setPlayCount] = useState(0);

  const duration = 0.55 / speed;

  return (
    <span
      ref={containerRef}
      onMouseEnter={() => {
        if (replayOnHover) {
          setPlayCount((c) => c + 1);
        }
      }}
      className={`inline-block ${className}`}
      style={{
        fontSize,
        fontWeight,
        color: baseColor,
        background: backgroundColor,
      }}
    >
      {before && (
        <span className="inline-block mr-2 sm:mr-2.5 text-text">
          {before.trim()}
        </span>
      )}
      <span
        style={{
          position: 'relative',
          display: 'inline-block',
          cursor: replayOnHover ? 'pointer' : 'default',
        }}
      >
        {/* Animated Marker Highlight Background */}
        <m.span
          key={`marker-${playCount}`}
          aria-hidden
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{
            type: 'spring',
            damping: 14,
            stiffness: 90,
            mass: 0.8,
            delay: playCount === 0 ? delay : 0,
            duration,
          }}
          style={{
            position: 'absolute',
            inset: '0 -0.15em',
            background: markerColor,
            transformOrigin: 'left center',
            zIndex: 0,
            borderRadius: '2px',
          }}
        />

        {/* Text Layer that transitions to high-contrast color */}
        <m.span
          key={`text-${playCount}`}
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'inline-block',
          }}
          initial={{ color: baseColor }}
          animate={
            inView
              ? { color: highlightedTextColor }
              : { color: baseColor }
          }
          transition={{
            duration: 0.25 / speed,
            delay: (playCount === 0 ? delay : 0) + 0.15 / speed,
          }}
        >
          {highlight}
        </m.span>
      </span>
      {after && (
        <span className="inline-block text-text ml-1.5 sm:ml-2">
          {after}
        </span>
      )}
    </span>
  );
}

export default MarkerHighlight;
