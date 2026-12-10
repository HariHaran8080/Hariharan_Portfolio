import { useRef } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';
import { GraduationCap } from 'lucide-react';
import SectionHeader from './SectionHeader';

const education = {
  degree: 'B.Tech — Computer Science Engineering',
  field: 'Specialization: Cyber Security',
  institution: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology',
  graduation: '2022 – 2026',
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Education() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="education" ref={ref} className="section px-4 sm:px-6">
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 min-[860px]:grid-cols-[240px_1fr] gap-6 min-[860px]:gap-16">
          {/* Left label (stacks above content below 860px) */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader number="05" title="Education" />
          </m.div>

          {/* Right content */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col gap-5"
          >
            <h2 className="sr-only">Education</h2>
            <article className="group relative pl-5 sm:pl-6 border-l-2 border-border hover:border-[#FFE600] transition-colors duration-200">
              {/* Dot */}
              <div
                className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-none border-2 border-border bg-bg group-hover:border-[#FFE600] group-hover:bg-[#FFE600] transition-colors duration-200"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-2">
                <div className="flex items-start gap-2.5">
                  <GraduationCap size={18} className="text-amber-700 dark:text-[#FFE600] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-text font-mono font-bold text-base sm:text-lg">{education.degree}</h3>
                    <p className="text-sm font-mono font-medium text-amber-700 dark:text-[#FFE600] mt-0.5">{education.field}</p>
                  </div>
                </div>
                <p className="text-sm text-muted">{education.institution}</p>
                <p className="text-xs font-mono text-muted uppercase tracking-wider">
                  Graduation — {education.graduation}
                </p>
              </div>
            </article>

            {/* Fact grid (Degree / Specialisation / Institution) — 1 column on mobile, 3 columns on tablet/desktop */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 bg-surface border border-border flex flex-col justify-between">
                <span className="text-[10px] font-mono text-muted uppercase tracking-wider">Degree</span>
                <span className="text-xs sm:text-sm font-bold text-text font-mono mt-1">B.Tech CSE</span>
              </div>
              <div className="p-3.5 bg-surface border border-border flex flex-col justify-between">
                <span className="text-[10px] font-mono text-muted uppercase tracking-wider">Specialisation</span>
                <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-[#FFE600] font-mono mt-1">Cyber Security</span>
              </div>
              <div className="p-3.5 bg-surface border border-border flex flex-col justify-between">
                <span className="text-[10px] font-mono text-muted uppercase tracking-wider">Institution</span>
                <span className="text-xs sm:text-sm font-bold text-text font-mono mt-1">Vel Tech R&D Institute</span>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
