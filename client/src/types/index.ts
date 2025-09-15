export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: string;
  featured: boolean;
  createdAt?: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  tags: string[];
  readTime: string;
  published: boolean;
  featured: boolean;
  createdAt?: Date;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  description: string;
  current: boolean;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface Stats {
  yearsExperience: number;
  projectsCompleted: number;
  countries: number;
  technologies: number;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: Date;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role?: string;
  content: string;
  image?: string;
  rating: string;
  featured: boolean;
  createdAt?: Date;
}
