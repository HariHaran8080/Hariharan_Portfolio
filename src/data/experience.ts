import type { Experience, StatItem } from '../types';

export const experiences: Experience[] = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Aura Harks Technology',
    duration: 'Jan 2025 – Mar 2025',
    tech: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'AWS', 'Vercel'],
    responsibilities: [
      'Built and maintained web screens using React.js, JavaScript, HTML, and CSS, connected to REST APIs built with Node.js and Express.js.',
      'Worked with MongoDB for data modeling and queries; tested features, fixed bugs, and addressed senior engineer code review feedback.',
      'Used Git/GitHub branching and pull requests, and supported deployments on AWS and Vercel.',
    ],
  },
];

export const stats: StatItem[] = [
  { label: 'Projects', value: 5, suffix: '+' },
  { label: 'Experiences', value: 2, suffix: '+' },
  { label: 'Graduate', value: 2026, suffix: '' },
];
