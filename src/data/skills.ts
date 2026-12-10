import type { SkillGroup } from '../types';

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['React.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Java', 'Python', 'REST APIs', 'Fast API', 'Git', 'GitHub'],
  },
  {
    category: 'AI & GenAI',
    items: ['LLM Integration', 'Prompt Engineering', 'RAG', 'AI Agents', 'LLM APIs'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    category: 'Cloud & Deployment',
    items: ['AWS', 'Docker', 'Vercel', 'Render'],
  },
];
