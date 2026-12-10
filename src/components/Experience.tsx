import { useRef } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';
import { experiences } from '../data/experience';
import SectionHeader from './SectionHeader';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" ref={ref} className="section px-4 sm:px-6 relative">
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 min-[860px]:grid-cols-[240px_1fr] gap-6 min-[860px]:gap-16">
          {/* Left label (stacks above content below 860px) */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader number="03" title="Experience" />
          </m.div>

          {/* Right content */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col gap-8 sm:gap-10"
          >
            <h2 className="sr-only">Experience</h2>
            {experiences.map((exp, i) => (
              <m.article
                key={`${exp.company}-${i}`}
                variants={fadeUp}
                initial="initial"
                animate={inView ? 'animate' : 'initial'}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="group relative pl-5 sm:pl-6 border-l-2 border-border hover:border-accent/60 transition-colors duration-300"
              >
                {/* Dot */}
                <div
                  className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full border-2 border-border bg-bg group-hover:border-accent group-hover:bg-accent transition-colors duration-300"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-2.5 sm:gap-3">
                  {/* Header */}
                  <div>
                    <h3 className="text-text font-semibold text-base sm:text-lg">{exp.role}</h3>
                    <p className="text-xs sm:text-sm font-medium text-muted mt-0.5">
                      <span className="text-accent font-semibold">{exp.company}</span>
                      <span className="mx-2 text-muted/60">·</span>
                      {exp.duration}
                    </p>
                  </div>

                  {/* Responsibilities */}
                  <ul className="flex flex-col gap-2" role="list">
                    {exp.responsibilities.map((item, j) => (
                      <li key={j} className="text-xs sm:text-sm text-muted flex gap-2.5 leading-relaxed">
                        <span className="text-accent mt-0.5 shrink-0" aria-hidden="true">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mt-1" role="list" aria-label="Technologies used">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        role="listitem"
                        className="text-[11px] sm:text-xs text-muted bg-surface border border-border px-2.5 py-0.5 rounded font-mono shadow-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </m.article>
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
}
