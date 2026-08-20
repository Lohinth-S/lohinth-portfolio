export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Web Development' | 'Full Stack' | 'AI & ML' | 'Software Systems';
  featured: boolean;
  image: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
  architecture: string;
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    experience: string;
    icon?: string;
    highlight?: boolean;
    tag: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: 'Internship' | 'Full-time' | 'Leadership' | 'Certification';
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details: string[];
  courses?: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  description: string;
  date?: string;
}

export interface DeveloperProfile {
  name: string;
  title: string;
  headline: string;
  subheadline: string;
  bio: string;
  location: string;
  phone: string;
  email: string;
  status: string;
  avatarUrl: string;
  socials: {
    github: string;
    linkedin: string;
    leetcode?: string;
    email: string;
    phone?: string;
  };
}

