interface RollingTextProps {
  text: string;
  className?: string;
}

export default function RollingText({ text, className = '' }: RollingTextProps) {
  const characters = text.split('');

  return (
    <span className={`relative inline-flex overflow-hidden select-none align-baseline ${className}`}>
      {/* Primary text layer */}
      <span className="inline-flex" aria-hidden="true">
        {characters.map((char, index) => (
          <span
            key={`orig-${index}`}
            style={{ transitionDelay: `${index * 12}ms` }}
            className="inline-block whitespace-pre translate-y-0 group-hover:-translate-y-full transition-transform duration-[260ms] ease-[cubic-bezier(0.33,1,0.68,1)]"
          >
            {char}
          </span>
        ))}
      </span>

      {/* Rolling clone text layer */}
      <span className="absolute inset-0 inline-flex" aria-hidden="true">
        {characters.map((char, index) => (
          <span
            key={`clone-${index}`}
            style={{ transitionDelay: `${index * 12}ms` }}
            className="inline-block whitespace-pre translate-y-full group-hover:translate-y-0 transition-transform duration-[260ms] ease-[cubic-bezier(0.33,1,0.68,1)]"
          >
            {char}
          </span>
        ))}
      </span>

      {/* Screen reader text */}
      <span className="sr-only">{text}</span>
    </span>
  );
}
