export type Theme = 'dark' | 'light';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription?: string[];
  technologies: string[];
  confirmedDetails?: string[];
  image: string;
  githubUrl?: string; // undefined or null if not yet available
  hasRepository: boolean;
  featured?: boolean;
  category: 'Machine Learning' | 'Data Analytics' | 'Business Intelligence';
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    icon?: string;
  }[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  isDateVerified: boolean;
  type: string;
  location?: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  university?: string;
  duration: string;
  score: string;
  scoreType: 'CGPA' | 'Percentage' | 'GPA';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  duration?: string;
  period?: string;
  image?: string;
  hasViewer: boolean;
  credentialUrl?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
