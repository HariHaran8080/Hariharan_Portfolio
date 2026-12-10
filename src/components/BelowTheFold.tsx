import { LazyMotion, domAnimation } from 'motion/react';
import About from './About';
import Skills from './Skills';
import Experience from './Experience';
import Projects from './Projects';
import Education from './Education';
import Contact from './Contact';
import Footer from './Footer';

export function BelowTheFoldMain() {
  return (
    <LazyMotion features={domAnimation}>
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </LazyMotion>
  );
}

export function BelowTheFoldFooter() {
  return (
    <LazyMotion features={domAnimation}>
      <Footer />
    </LazyMotion>
  );
}

export default BelowTheFoldMain;
