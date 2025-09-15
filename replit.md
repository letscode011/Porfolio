# Portfolio Website

## Overview

This is a modern, full-stack portfolio website built with React, TypeScript, and Express.js. The application showcases a developer's work through projects, blog posts, work experience, and testimonials. It features a clean, responsive design with dark/light theme support and uses modern web technologies to create an engaging user experience.

The site serves as both a personal portfolio and a content management platform, allowing for dynamic content display and contact form submissions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Styling**: Tailwind CSS with custom CSS variables for theming, shadcn/ui component library for consistent UI elements
- **Routing**: Wouter for lightweight client-side routing without the complexity of React Router
- **State Management**: TanStack Query (React Query) for server state management, caching, and data fetching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Theme System**: Custom theme provider supporting light/dark modes with CSS variables

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API endpoints following conventional patterns (/api/resource structure)
- **Storage**: In-memory storage implementation with interface pattern for easy database migration
- **Middleware**: Custom logging, JSON parsing, and error handling middleware
- **Development**: Vite integration for hot module replacement and development server

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema**: Centralized schema definitions in shared directory for frontend/backend consistency
- **Validation**: Zod schemas for runtime validation and TypeScript type generation
- **Migration**: Drizzle Kit for database schema management and migrations

### Component Architecture
- **Design System**: shadcn/ui components with Radix UI primitives for accessibility
- **Layout**: Responsive design with mobile-first approach using Tailwind breakpoints
- **Navigation**: Fixed header with scroll effects and mobile hamburger menu
- **Content Sections**: Modular components for hero, projects, blog, testimonials, and work experience
- **Loading States**: Skeleton screens and loading indicators for better user experience

## External Dependencies

### UI Framework
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Icon library with consistent SVG icons
- **Embla Carousel**: Touch-friendly carousel component for testimonials

### Development Tools
- **Vite**: Modern build tool with fast development server and optimized production builds
- **ESBuild**: Fast bundler for production server builds
- **TypeScript**: Static type checking across the entire application
- **Replit Integration**: Development environment optimizations and error overlay

### Data Management
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Runtime type validation and schema generation
- **date-fns**: Date manipulation and formatting utilities

### Database & ORM
- **Drizzle ORM**: Type-safe ORM with excellent TypeScript integration
- **Neon Database**: Serverless PostgreSQL platform (configured but using in-memory storage for development)
- **Drizzle Kit**: Database toolkit for migrations and schema management

### Production Considerations
- **Email Service**: Abstracted email service layer ready for integration with providers like Resend, SendGrid, or Nodemailer
- **Environment Configuration**: Proper environment variable handling for database URLs and API keys
- **Error Handling**: Comprehensive error boundaries and API error responses
- **Performance**: Image optimization, lazy loading, and efficient re-rendering patterns