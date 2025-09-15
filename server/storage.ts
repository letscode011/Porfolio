import { type User, type InsertUser, type Project, type InsertProject, type BlogPost, type InsertBlogPost, type Experience, type InsertExperience, type Contact, type InsertContact, type Testimonial, type InsertTestimonial } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProjects(): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  getBlogPosts(): Promise<BlogPost[]>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  getFeaturedBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  createBlogPost(blogPost: InsertBlogPost): Promise<BlogPost>;
  
  getExperiences(): Promise<Experience[]>;
  createExperience(experience: InsertExperience): Promise<Experience>;
  
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
  
  getTestimonials(): Promise<Testimonial[]>;
  getFeaturedTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private blogPosts: Map<string, BlogPost>;
  private experiences: Map<string, Experience>;
  private contacts: Map<string, Contact>;
  private testimonials: Map<string, Testimonial>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.blogPosts = new Map();
    this.experiences = new Map();
    this.contacts = new Map();
    this.testimonials = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample Projects
    const sampleProjects: Project[] = [
      {
        id: "1",
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce solution with inventory management, payment processing, and real-time analytics dashboard.",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
        liveUrl: "https://ecommerce-demo.com",
        githubUrl: "https://github.com/alexjohnson/ecommerce-platform",
        status: "Completed",
        featured: true,
        createdAt: new Date("2024-01-15")
      },
      {
        id: "2",
        title: "Task Management App",
        description: "A collaborative project management tool with real-time updates, file sharing, and team communication features.",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        technologies: ["Next.js", "Socket.io", "MongoDB", "Tailwind CSS"],
        liveUrl: "https://taskmanager-demo.com",
        githubUrl: "https://github.com/alexjohnson/task-manager",
        status: "Active",
        featured: true,
        createdAt: new Date("2024-02-20")
      },
      {
        id: "3",
        title: "Analytics Dashboard",
        description: "A comprehensive data visualization platform for business intelligence with customizable charts and real-time reporting.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        technologies: ["Vue.js", "Python", "Redis", "Chart.js"],
        liveUrl: "https://analytics-demo.com",
        githubUrl: "https://github.com/alexjohnson/analytics-dashboard",
        status: "Completed",
        featured: true,
        createdAt: new Date("2023-11-10")
      }
    ];

    // Sample Blog Posts
    const sampleBlogPosts: BlogPost[] = [
      {
        id: "1",
        title: "Building Scalable React Applications in 2024",
        excerpt: "Discover the latest patterns and best practices for building maintainable React applications that can scale with your growing user base...",
        content: `# Building Scalable React Applications in 2024

React continues to evolve, and with it, the patterns and practices we use to build scalable applications. In this comprehensive guide, we'll explore the latest techniques for creating maintainable React applications.

## Component Architecture

The foundation of a scalable React application lies in its component architecture. Here are the key principles:

### 1. Single Responsibility Principle
Each component should have one clear purpose. This makes testing easier and improves reusability.

### 2. Composition over Inheritance
React's component composition model allows for more flexible and reusable components.

### 3. Prop Drilling vs Context
Know when to use props and when to reach for Context API or state management libraries.

## State Management

Choosing the right state management solution is crucial for scalability:

- **Local State**: Use useState for component-specific state
- **Server State**: Libraries like TanStack Query for server data
- **Global State**: Zustand or Redux Toolkit for complex global state

## Performance Optimization

Key strategies for keeping your React app performant:

1. **Code Splitting**: Use React.lazy() and Suspense
2. **Memoization**: Proper use of React.memo, useMemo, and useCallback
3. **Virtualization**: For long lists, use libraries like react-window

## Testing Strategy

A comprehensive testing approach includes:

- Unit tests with Jest and React Testing Library
- Integration tests for component interactions
- E2E tests with Playwright or Cypress

## Conclusion

Building scalable React applications requires careful planning and the right tools. By following these patterns and practices, you'll be well-equipped to handle growing complexity in your applications.`,
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=200",
        tags: ["React", "Architecture", "Performance"],
        readTime: "5 min read",
        published: true,
        featured: true,
        createdAt: new Date("2024-12-15")
      },
      {
        id: "2",
        title: "TypeScript Tips for Better Developer Experience",
        excerpt: "Learn advanced TypeScript techniques that will make your code more robust, maintainable, and enjoyable to work with on a daily basis...",
        content: `# TypeScript Tips for Better Developer Experience

TypeScript has become an essential tool for modern JavaScript development. Here are some advanced tips to improve your developer experience.

## Type Inference and Utility Types

TypeScript's type system is powerful. Make use of utility types like:

- \`Partial<T>\` for optional properties
- \`Pick<T, K>\` for selecting specific properties
- \`Omit<T, K>\` for excluding properties

## Strict Type Checking

Enable strict mode in your tsconfig.json for better type safety:

\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
\`\`\`

## Generic Constraints

Use generic constraints to create more flexible and type-safe functions:

\`\`\`typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
\`\`\`

## Template Literal Types

TypeScript 4.1 introduced template literal types for more precise string types:

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ButtonEvent = EventName<"click">; // "onClick"
\`\`\`

These features will significantly improve your TypeScript development experience.`,
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=200",
        tags: ["TypeScript", "Developer Experience", "Tips"],
        readTime: "7 min read",
        published: true,
        featured: true,
        createdAt: new Date("2024-12-08")
      },
      {
        id: "3",
        title: "Deploying Full-Stack Apps with AWS",
        excerpt: "A comprehensive guide to deploying your full-stack applications on AWS using modern tools and best practices for production environments...",
        content: `# Deploying Full-Stack Apps with AWS

Deploying applications to production can be complex, but AWS provides excellent tools to make the process smoother.

## Architecture Overview

A typical full-stack deployment on AWS includes:

- **Frontend**: Static hosting with CloudFront CDN
- **Backend**: EC2 instances or Lambda functions
- **Database**: RDS for relational data or DynamoDB for NoSQL
- **Storage**: S3 for file storage

## Infrastructure as Code

Use AWS CDK or CloudFormation to manage your infrastructure:

\`\`\`typescript
import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';

export class MyAppStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const bucket = new s3.Bucket(this, 'MyAppBucket', {
      websiteIndexDocument: 'index.html',
      publicReadAccess: true,
    });
  }
}
\`\`\`

## CI/CD Pipeline

Set up automated deployments with AWS CodePipeline or GitHub Actions.

## Monitoring and Logging

Use CloudWatch for monitoring and logging to ensure your application runs smoothly in production.

AWS provides a robust platform for deploying modern web applications at scale.`,
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=200",
        tags: ["AWS", "DevOps", "Deployment"],
        readTime: "6 min read",
        published: true,
        featured: false,
        createdAt: new Date("2024-11-30")
      }
    ];

    // Sample Experiences
    const sampleExperiences: Experience[] = [
      {
        id: "1",
        title: "Senior Full Stack Developer",
        company: "TechCorp Solutions",
        location: "San Francisco, CA",
        startDate: "2024-01-01",
        endDate: null,
        description: "Leading development of cloud-native applications using React, Node.js, and AWS. Mentoring junior developers and architecting scalable microservices.",
        current: true
      },
      {
        id: "2",
        title: "Full Stack Developer",
        company: "StartupVenture Inc.",
        location: "Remote",
        startDate: "2021-03-01",
        endDate: "2023-12-31",
        description: "Built the entire product from scratch using React, Express.js, and PostgreSQL. Scaled the platform to handle 100K+ users with 99.9% uptime.",
        current: false
      },
      {
        id: "3",
        title: "Frontend Developer",
        company: "WebAgency Pro",
        location: "New York, NY",
        startDate: "2019-06-01",
        endDate: "2021-02-28",
        description: "Developed responsive web applications for Fortune 500 clients. Specialized in React ecosystem and modern CSS frameworks.",
        current: false
      },
      {
        id: "4",
        title: "Junior Developer",
        company: "CodeCraft Studios",
        location: "Austin, TX",
        startDate: "2017-09-01",
        endDate: "2019-05-31",
        description: "Started my professional journey building WordPress themes and learning modern JavaScript frameworks. Foundation in web development principles.",
        current: false
      }
    ];

    // Sample Testimonials
    const sampleTestimonials: Testimonial[] = [
      {
        id: "1",
        name: "Dan Erwin Magno",
        company: "TechCorp Solutions",
        role: "CTO",
        content: "I had the privilege of collaborating with an extraordinary web developer who blew me away. His exceptional skills and meticulousness left me thoroughly impressed. From concept to completion, their work showcased an unparalleled level of professionalism and attention to detail.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: "5",
        featured: true,
        createdAt: new Date("2024-12-01")
      },
      {
        id: "2", 
        name: "Rosenie Talibo",
        company: "StartupVenture Inc.",
        role: "Product Manager",
        content: "I highly recommend Alex for any web development projects. His technical skills are exceptional, and he consistently delivers high-quality work on time. If you're looking for a reliable and talented web developer, Alex is the perfect choice!",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: "5",
        featured: true,
        createdAt: new Date("2024-11-15")
      },
      {
        id: "3",
        name: "Vincent Oric", 
        company: "WebAgency Pro",
        role: "Creative Director",
        content: "Alex is incredibly knowledgeable and easy to work with, making the entire website creation process smooth and stress-free. He took the time to understand my business needs and provided creative, personalized solutions that truly captured my brand's essence.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150", 
        rating: "5",
        featured: true,
        createdAt: new Date("2024-10-30")
      }
    ];

    // Initialize data
    sampleProjects.forEach(project => this.projects.set(project.id, project));
    sampleBlogPosts.forEach(post => this.blogPosts.set(post.id, post));
    sampleExperiences.forEach(exp => this.experiences.set(exp.id, exp));
    sampleTestimonials.forEach(testimonial => this.testimonials.set(testimonial.id, testimonial));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter(project => project.featured)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { 
      ...insertProject, 
      id, 
      createdAt: new Date(),
      featured: insertProject.featured ?? false,
      technologies: [...insertProject.technologies],
      liveUrl: insertProject.liveUrl ?? null,
      githubUrl: insertProject.githubUrl ?? null
    };
    this.projects.set(id, project);
    return project;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.published)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getFeaturedBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.published && post.featured)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async createBlogPost(insertBlogPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const blogPost: BlogPost = { 
      ...insertBlogPost, 
      id, 
      createdAt: new Date(),
      published: insertBlogPost.published ?? false,
      featured: insertBlogPost.featured ?? false,
      tags: [...insertBlogPost.tags]
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }

  async getExperiences(): Promise<Experience[]> {
    return Array.from(this.experiences.values()).sort((a, b) => {
      // Sort by start date descending (most recent first)
      return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
    });
  }

  async createExperience(insertExperience: InsertExperience): Promise<Experience> {
    const id = randomUUID();
    const experience: Experience = { 
      ...insertExperience, 
      id,
      location: insertExperience.location ?? null,
      endDate: insertExperience.endDate ?? null,
      current: insertExperience.current ?? false
    };
    this.experiences.set(id, experience);
    return experience;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getFeaturedTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values())
      .filter(testimonial => testimonial.featured)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { 
      ...insertTestimonial, 
      id, 
      createdAt: new Date(),
      featured: insertTestimonial.featured ?? false,
      image: insertTestimonial.image ?? null,
      role: insertTestimonial.role ?? null,
      rating: insertTestimonial.rating ?? "5"
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }
}

export const storage = new MemStorage();
