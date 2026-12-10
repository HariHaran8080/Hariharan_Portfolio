interface SectionHeaderProps {
  number: string;
  title: string;
  className?: string;
}

export default function SectionHeader({ number, title, className = '' }: SectionHeaderProps) {
  return (
    <div className={`w-full ${className}`}>
      {/* Top divider line - thin visible line */}
      <div className="w-full h-px bg-neutral-400 dark:bg-neutral-600" aria-hidden="true" />
      {/* Number and Title underneath */}
      <div className="flex items-center justify-between pt-2.5 sm:pt-3 font-mono select-none">
        <span className="text-amber-700 dark:text-[#FFE600] font-bold text-sm sm:text-base tracking-wider">{number}</span>
        <span className="text-xs sm:text-[13px] font-bold tracking-[0.2em] text-neutral-700 dark:text-neutral-300 uppercase">{title}</span>
      </div>
    </div>
  );
}
