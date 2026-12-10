export interface Project {
  name: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  tech: string[];
  responsibilities: string[];
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  graduation: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  bio: string[];
  email: string;
  github: string;
  linkedin: string;
  resume: string;
}
