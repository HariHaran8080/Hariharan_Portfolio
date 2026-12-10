import { useState, useRef } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';
import { skills } from '../data/skills';
import SectionHeader from './SectionHeader';
import { getTechIcon } from './TechIcons';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', ...skills.map((g) => g.category)];

  const displayedSkills =
    activeTab === 'All'
      ? skills.flatMap((g) => g.items.map((item) => ({ item, category: g.category })))
      : skills
          .filter((g) => g.category === activeTab)
          .flatMap((g) => g.items.map((item) => ({ item, category: g.category })));

  return (
    <section id="skills" ref={ref} className="section px-4 sm:px-6 relative">
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 min-[860px]:grid-cols-[240px_1fr] gap-6 min-[860px]:gap-16">
          {/* Left label (stacks above content below 860px) */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader number="02" title="Skills" />
          </m.div>

          {/* Right content */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <h2 className="sr-only">Skills & Technologies</h2>

            {/* Category Filter Tabs with >=44px touch targets */}
            <div className="flex flex-wrap items-center gap-2 pb-2">
              {categories.map((cat) => {
                const isActive = activeTab === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveTab(cat)}
                    className={`font-mono text-xs font-semibold px-3.5 py-2.5 min-h-[44px] inline-flex items-center transition-all duration-200 uppercase tracking-wider cursor-pointer select-none ${
                      isActive
                        ? 'bg-text text-bg shadow-sm'
                        : 'text-muted hover:text-text border border-border/60 hover:border-border'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Grid of Skill Cards with Dividers */}
            <div className="w-full border border-border bg-surface/30 backdrop-blur-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {displayedSkills.map(({ item, category }, index) => (
                <div
                  key={`${item}-${index}`}
                  className="group relative flex items-center justify-between p-3.5 sm:p-5 transition-all duration-200 hover:bg-white/[0.04] dark:hover:bg-white/[0.04] border-b border-border"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Icon Badge */}
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded border border-black/10 dark:border-white/10 bg-black/40 dark:bg-black/40 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-200">
                      {getTechIcon(item, 22)}
                    </div>
                    {/* Skill Info */}
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-sm sm:text-base text-text tracking-tight group-hover:text-accent transition-colors duration-150 truncate">
                        {item}
                      </span>
                      <span className="text-[10px] font-mono text-muted uppercase tracking-widest truncate">
                        {category}
                      </span>
                    </div>
                  </div>

                  {/* Arrow Indicator */}
                  <span
                    className="text-muted/60 group-hover:text-text group-hover:translate-x-1 transition-all duration-200 text-sm font-mono shrink-0 pl-2 select-none"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
