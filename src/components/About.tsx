import { useRef } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';
import { siteConfig } from '../data/config';
import SectionHeader from './SectionHeader';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const coreStack = ['React.js', 'Node.js', 'TypeScript', 'Java', 'Python', 'Tailwind CSS', 'PostgreSQL', 'Docker'];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" ref={ref} className="section px-4 sm:px-6 relative">
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 min-[860px]:grid-cols-[240px_1fr] gap-6 min-[860px]:gap-16">
          {/* Left label (stacks above content below 860px) */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader number="01" title="About" />
          </m.div>

          {/* Right content */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col gap-5"
          >
            <h2 className="sr-only">About</h2>
            {siteConfig.bio.map((paragraph, i) => (
              <p key={i} className="text-muted leading-relaxed text-sm sm:text-base">
                {paragraph}
              </p>
            ))}

            {/* Core Stack Chips — wrap cleanly on mobile without horizontal scroll */}
            <div className="pt-2">
              <span className="text-xs font-mono text-muted uppercase tracking-wider block mb-2.5">
                Core Stack
              </span>
              <div className="flex flex-wrap gap-2 max-w-full" role="list" aria-label="Core stack chips">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    role="listitem"
                    className="text-xs font-mono text-text bg-surface border border-border px-3 py-1.5 rounded-none shadow-none transition-colors hover:border-[#FFE600]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
