import React, { useState } from 'react';

interface TrafficLightProps {
  className?: string;
  defaultMode?: 'all' | 'red' | 'yellow' | 'green';
}

export const TrafficLight: React.FC<TrafficLightProps> = ({
  className = 'h-6 sm:h-7 w-auto',
}) => {
  // Modes: 0: All on, 1: Red only, 2: Yellow only, 3: Green only
  const [mode, setMode] = useState<number>(0);

  const handleClick = () => {
    setMode((prev) => (prev + 1) % 4);
  };

  const isRedOn = mode === 0 || mode === 1;
  const isYellowOn = mode === 0 || mode === 2;
  const isGreenOn = mode === 0 || mode === 3;

  const lights = [
    {
      id: 'red',
      cx: 24,
      isOn: isRedOn,
      glowFilter: 'url(#glow-red)',
      lensRadial: 'url(#red-lens-radial)',
      bounceColor: '#EF4444',
      highlightColor: '#FFA5A5',
    },
    {
      id: 'yellow',
      cx: 60,
      isOn: isYellowOn,
      glowFilter: 'url(#glow-yellow)',
      lensRadial: 'url(#yellow-lens-radial)',
      bounceColor: '#FACC15',
      highlightColor: '#FEF08A',
    },
    {
      id: 'green',
      cx: 96,
      isOn: isGreenOn,
      glowFilter: 'url(#glow-green)',
      lensRadial: 'url(#green-lens-radial)',
      bounceColor: '#22C55E',
      highlightColor: '#86EFAC',
    },
  ];

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center cursor-pointer select-none group bg-transparent border-0 p-0 transition-transform hover:scale-[1.03] active:scale-95 ${className}`}
      title="Traffic Signal Terminal Controls (Click to cycle lights)"
      aria-label="Traffic light terminal controls"
    >
      <svg
        viewBox="0 0 120 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md overflow-visible"
      >
        <defs>
          {/* Intense Glow Filters */}
          <filter id="glow-red" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#EF4444" floodOpacity="0.8" />
            <feDropShadow dx="0" dy="0" stdDeviation="1.2" floodColor="#FFFFFF" floodOpacity="0.45" />
          </filter>
          <filter id="glow-yellow" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#EAB308" floodOpacity="0.8" />
            <feDropShadow dx="0" dy="0" stdDeviation="1.2" floodColor="#FFFFFF" floodOpacity="0.45" />
          </filter>
          <filter id="glow-green" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#22C55E" floodOpacity="0.8" />
            <feDropShadow dx="0" dy="0" stdDeviation="1.2" floodColor="#FFFFFF" floodOpacity="0.45" />
          </filter>

          {/* Industrial Housing Gradient */}
          <linearGradient id="housing-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141923" />
            <stop offset="60%" stopColor="#0B0E14" />
            <stop offset="100%" stopColor="#06080C" />
          </linearGradient>

          {/* 3D Visor Outer Cowl (Canopy) Gradient */}
          <linearGradient id="visor-cowl-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A5568" />
            <stop offset="30%" stopColor="#334155" />
            <stop offset="70%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          {/* Prominent Metallic Visor Rim Highlight (Light catching the visor edge) */}
          <linearGradient id="visor-rim-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="25%" stopColor="#CBD5E1" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>

          {/* Lens Radial Gradients */}
          <radialGradient id="red-lens-radial" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#FFA5A5" />
            <stop offset="45%" stopColor="#EF4444" />
            <stop offset="85%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </radialGradient>

          <radialGradient id="yellow-lens-radial" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="45%" stopColor="#FACC15" />
            <stop offset="85%" stopColor="#EAB308" />
            <stop offset="100%" stopColor="#854D0E" />
          </radialGradient>

          <radialGradient id="green-lens-radial" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="45%" stopColor="#22C55E" />
            <stop offset="85%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#14532D" />
          </radialGradient>

          {/* Smoked Off-State Lens */}
          <radialGradient id="off-lens-radial" cx="45%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#28303F" />
            <stop offset="60%" stopColor="#161B24" />
            <stop offset="100%" stopColor="#0C0E14" />
          </radialGradient>

          {/* Hood Overhang Cast Shadow Gradient */}
          <linearGradient id="hood-shadow-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.7" />
            <stop offset="60%" stopColor="#000000" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. Main Industrial Signal Chassis / Backplate */}
        <path
          d="M 6 15
             C 6 6, 13 1, 24 1
             C 35 1, 41 6, 42 14.5
             C 43 6, 49 1, 60 1
             C 71 1, 77 6, 78 14.5
             C 79 6, 85 1, 96 1
             C 107 1, 114 6, 114 15
             L 114 36.5
             A 5.5 5.5 0 0 1 108.5 42
             L 11.5 42
             A 5.5 5.5 0 0 1 6 36.5
             Z"
          fill="url(#housing-grad)"
          stroke="#2A3447"
          strokeWidth="1.2"
        />

        {/* Chassis Panel Divider Grooves */}
        <line x1="42" y1="16" x2="42" y2="41" stroke="#161C26" strokeWidth="1" strokeDasharray="2 1.5" />
        <line x1="78" y1="16" x2="78" y2="41" stroke="#161C26" strokeWidth="1" strokeDasharray="2 1.5" />

        {/* Mounting Screws / Rivets (Authentic traffic signal hardware details) */}
        <circle cx="10" cy="38.5" r="1.1" fill="#4B5563" stroke="#1E293B" strokeWidth="0.4" />
        <circle cx="42" cy="38.5" r="1.1" fill="#4B5563" stroke="#1E293B" strokeWidth="0.4" />
        <circle cx="78" cy="38.5" r="1.1" fill="#4B5563" stroke="#1E293B" strokeWidth="0.4" />
        <circle cx="110" cy="38.5" r="1.1" fill="#4B5563" stroke="#1E293B" strokeWidth="0.4" />

        {/* 2. Signal Modules (Lenses & 3D Visor Caps) */}
        {lights.map(({ id, cx, isOn, glowFilter, lensRadial, bounceColor, highlightColor }) => (
          <g key={id}>
            {/* Outer Bezel Socket Ring */}
            <circle
              cx={cx}
              cy="25"
              r="10.8"
              fill="#0F131C"
              stroke="#252D3D"
              strokeWidth="1.2"
            />

            {/* Lamp Base Lens */}
            <circle
              cx={cx}
              cy="25"
              r="9.3"
              fill={isOn ? lensRadial : 'url(#off-lens-radial)'}
              filter={isOn ? glowFilter : undefined}
              className="transition-colors duration-200"
            />

            {/* LED Matrix / Fresnel Optical Facet Texture */}
            <circle
              cx={cx}
              cy="25"
              r="6.8"
              fill="none"
              stroke={isOn ? highlightColor : '#334155'}
              strokeWidth="0.65"
              strokeDasharray="1.2 1.2"
              opacity={isOn ? 0.65 : 0.25}
            />
            <circle
              cx={cx}
              cy="25"
              r="3.6"
              fill="none"
              stroke={isOn ? highlightColor : '#334155'}
              strokeWidth="0.5"
              strokeDasharray="1 1"
              opacity={isOn ? 0.75 : 0.2}
            />

            {/* Glowing Lamp Core Hotspot when active */}
            {isOn && (
              <circle
                cx={cx}
                cy="24"
                r="3.2"
                fill="#FFFFFF"
                fillOpacity="0.45"
              />
            )}

            {/* Off-State Specular Glass Glint */}
            {!isOn && (
              <ellipse
                cx={cx - 2.8}
                cy="22"
                rx="2.5"
                ry="1.5"
                fill="#FFFFFF"
                fillOpacity="0.12"
                transform={`rotate(-25 ${cx - 2.8} 22)`}
              />
            )}

            {/* Visor Overhang Cast Shadow over upper lamp surface */}
            <path
              d={`M ${cx - 9.3} 25
                 A 9.3 9.3 0 0 1 ${cx + 9.3} 25
                 C ${cx + 5} 19.8, ${cx - 5} 19.8, ${cx - 9.3} 25
                 Z`}
              fill="url(#hood-shadow-grad)"
              pointerEvents="none"
            />

            {/* ── 3D VISOR CAP (SUN HOOD) ─────────────────────────────────── */}
            {/* A. Outer Hood Cowl Body (Solid metallic canopy curving over the lamp) */}
            <path
              d={`M ${cx - 12.5} 23.5
                 C ${cx - 12.5} 11, ${cx - 7} 2.5, ${cx} 2.5
                 C ${cx + 7} 2.5, ${cx + 12.5} 11, ${cx + 12.5} 23.5
                 L ${cx + 13} 25.5
                 C ${cx + 13} 17, ${cx + 7} 12, ${cx} 12
                 C ${cx - 7} 12, ${cx - 13} 17, ${cx - 13} 25.5
                 Z`}
              fill="url(#visor-cowl-grad)"
              stroke="#1A202C"
              strokeWidth="0.6"
            />

            {/* B. Top Ridge Highlight (Accent defining the upper crest of the hood) */}
            <path
              d={`M ${cx - 10} 21
                 C ${cx - 10} 10.5, ${cx - 6} 3.5, ${cx} 3.5
                 C ${cx + 6} 3.5, ${cx + 10} 10.5, ${cx + 10} 21`}
              stroke="#64748B"
              strokeWidth="0.9"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />

            {/* C. Under-Visor Interior Ceiling (Deep dark recessed cavern under the hood) */}
            <path
              d={`M ${cx - 13} 25.5
                 C ${cx - 13} 17, ${cx - 7} 12, ${cx} 12
                 C ${cx + 7} 12, ${cx + 13} 17, ${cx + 13} 25.5
                 C ${cx + 10} 21.5, ${cx + 6} 16.5, ${cx} 16.2
                 C ${cx - 6} 16.2, ${cx - 10} 21.5, ${cx - 13} 25.5
                 Z`}
              fill="#06090E"
            />

            {/* D. Ambient Bounce Reflection on Under-Cap Ceiling when lit */}
            {isOn && (
              <path
                d={`M ${cx - 12} 24.5
                   C ${cx - 12} 17, ${cx - 6.5} 12.8, ${cx} 12.8
                   C ${cx + 6.5} 12.8, ${cx + 12} 17, ${cx + 12} 24.5
                   C ${cx + 9} 21, ${cx + 5} 17, ${cx} 16.8
                   C ${cx - 5} 17, ${cx - 9} 21, ${cx - 12} 24.5
                   Z`}
                fill={bounceColor}
                fillOpacity="0.45"
              />
            )}

            {/* E. PROMINENT VISOR RIM / LIP HIGHLIGHT (Light catching the visor's front edge) */}
            <path
              d={`M ${cx - 13} 25.5
                 C ${cx - 13} 17, ${cx - 7} 12, ${cx} 12
                 C ${cx + 7} 12, ${cx + 13} 17, ${cx + 13} 25.5`}
              stroke="url(#visor-rim-grad)"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />

            {/* F. Inner Visor Rim Under-Edge (Dark bevel giving thickness to the hood wall) */}
            <path
              d={`M ${cx - 12.2} 25
                 C ${cx - 12.2} 17.5, ${cx - 6.5} 13.2, ${cx} 13.2
                 C ${cx + 6.5} 13.2, ${cx + 12.2} 17.5, ${cx + 12.2} 25`}
              stroke="#0A0E17"
              strokeWidth="0.8"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        ))}
      </svg>
    </button>
  );
};
