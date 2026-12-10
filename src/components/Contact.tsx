import { useRef } from 'react';
import { useInView } from 'motion/react';
import * as m from 'motion/react-m';
import SectionHeader from './SectionHeader';
import ReceiptPrinter from './ReceiptPrinter';
import { MarkerHighlight } from './ui/marker-highlight';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" ref={ref} className="section px-4 sm:px-6 relative">
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 min-[860px]:grid-cols-[240px_1fr] gap-6 min-[860px]:gap-16">
          {/* Left label (stacks above content below 860px) */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader number="06" title="Contact" />
          </m.div>

          {/* Right content */}
          <m.div
            variants={fadeUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight">
                <MarkerHighlight
                  before="Let's "
                  highlight="connect"
                  after="."
                  markerColor="#FFE600"
                  highlightedTextColor="#121212"
                  delay={0.25}
                />
              </h2>
              <p className="text-muted text-sm sm:text-base leading-relaxed max-w-md mt-2">
                If you'd like to discuss a project, opportunity, or just say hello, feel free to reach out.
              </p>
            </div>

            {/* Receipt Printer Contact Card */}
            <div className="pt-2 w-full flex flex-col items-center min-[860px]:items-start">
              <ReceiptPrinter />
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
