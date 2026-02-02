export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  type?: string; // e.g., "National Appointment", "Founder", "Internship"
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  techStack: string[];
  description: string;
  imageUrl?: string;
  status?: string;
  details?: {
    challenge: string;
    solution: string;
    features: string[];
  }
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  issuer: string;
  name: string;
  description?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  details: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
}