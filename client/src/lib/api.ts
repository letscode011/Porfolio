import { apiRequest } from "./queryClient";
import type { Project, BlogPost, Experience } from "../types";
import type { Contact, Testimonial, InsertContact } from "@shared/schema";

export const api = {
  projects: {
    getAll: (): Promise<Project[]> => 
      fetch("/api/projects").then(res => res.json()),
    getFeatured: (): Promise<Project[]> => 
      fetch("/api/projects/featured").then(res => res.json()),
    getById: (id: string): Promise<Project> => 
      fetch(`/api/projects/${id}`).then(res => res.json()),
  },
  
  blog: {
    getAll: (): Promise<BlogPost[]> => 
      fetch("/api/blog").then(res => res.json()),
    getFeatured: (): Promise<BlogPost[]> => 
      fetch("/api/blog/featured").then(res => res.json()),
    getById: (id: string): Promise<BlogPost> => 
      fetch(`/api/blog/${id}`).then(res => res.json()),
  },
  
  experiences: {
    getAll: (): Promise<Experience[]> => 
      fetch("/api/experiences").then(res => res.json()),
  },
  
  contacts: {
    create: (data: InsertContact) => 
      apiRequest("/api/contacts", "POST", data),
  },
  
  testimonials: {
    getAll: (): Promise<Testimonial[]> => 
      fetch("/api/testimonials").then(res => res.json()),
    getFeatured: (): Promise<Testimonial[]> => 
      fetch("/api/testimonials/featured").then(res => res.json()),
  },
};
