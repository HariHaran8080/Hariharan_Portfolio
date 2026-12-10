import { useRef } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';
import { projects } from '../data/projects';
import SectionHeader from './SectionHeader';
import { GithubIcon } from './Icons';
import { LiquidButton } from '@/components/animate-ui/components/buttons/liquid';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" ref={ref} className="section px-4 sm:px-6 relative">
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 min-[860px]:grid-cols-[240px_1fr] gap-6 min-[860px]:gap-16">
          {/* Left label (stacks above content below 860px) */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader number="04" title="Projects" />
          </m.div>

          {/* Right content */}
          <div>
            <h2 className="sr-only">Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projects.map((project, i) => (
                <m.article
                  key={project.name}
                  variants={fadeUp}
                  initial="initial"
                  animate={inView ? 'animate' : 'initial'}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                  className="group flex flex-col justify-between p-4 sm:p-6 border-2 border-border rounded-none bg-surface hover:border-[#FFE600] transition-all duration-150 shadow-none"
                >
                  <div className="flex flex-col gap-2.5 sm:gap-3">
                    <h3 className="text-text font-mono font-bold text-sm sm:text-base group-hover:text-[#FFE600] transition-colors uppercase tracking-wider">
                      {project.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 mt-4 sm:mt-5">
                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5" role="list" aria-label="Tech stack">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          role="listitem"
                          className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-muted bg-bg border border-border px-2 py-0.5 rounded-none"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons: Live Link & GitHub */}
                    {(project.github || project.demo) && (
                      <div className="flex flex-col xs:flex-row items-stretch gap-2.5 pt-3.5 mt-1 border-t border-border">
                        {project.demo && (
                          <LiquidButton
                            asChild
                            delay="0.35s"
                            fillHeight="4px"
                            hoverScale={1.02}
                            tapScale={0.97}
                            className="group flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 font-mono font-bold text-xs uppercase tracking-[0.12em] rounded-none !rounded-none border-2 border-[#3b82f6] hover:border-white [--liquid-button-background-color:#3b82f6] [--liquid-button-color:#ffffff] text-black transition-all duration-300 cursor-pointer shadow-none text-center"
                          >
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View live demo of ${project.name}`}
                              className="inline-flex items-center justify-center text-black transition-colors duration-300"
                            >
                              <span>{project.demo.includes('drive.google.com') ? 'DEMO VIDEO' : 'LIVE DEMO'}</span>
                            </a>
                          </LiquidButton>
                        )}
                        {project.github && (
                          <LiquidButton
                            asChild
                            delay="0.35s"
                            fillHeight="4px"
                            hoverScale={1.02}
                            tapScale={0.97}
                            className="group flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 font-mono font-bold text-xs uppercase tracking-[0.12em] rounded-none !rounded-none border-2 border-[#49C587] hover:border-white [--liquid-button-background-color:rgba(73,197,135,0.12)] [--liquid-button-color:#49C587] text-text hover:text-black transition-all duration-300 cursor-pointer shadow-none text-center"
                          >
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.name} on GitHub`}
                              className="inline-flex items-center justify-center gap-2 text-text group-hover:text-black transition-colors duration-300"
                            >
                              <GithubIcon size={15} className="shrink-0 text-text group-hover:text-black transition-colors duration-300" />
                              <span>GITHUB</span>
                            </a>
                          </LiquidButton>
                        )}
                      </div>
                    )}
                  </div>
                </m.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
